
"use client";

import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

import { getAnalytics } from "@/lib/api";

const COLORS = ["#ef4444", "#22c55e"];

const tooltipStyle = {
  backgroundColor: "#0f172a",
  border: "1px solid #334155",
  borderRadius: "10px",
  color: "#ffffff",
  padding: "10px 14px",
};

const axisStyle = {
  fill: "#475569",
  fontSize: 12,
};

export default function AnalyticsDashboard() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getAnalytics()
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-5 rounded-xl">
        {error}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-slate-300 p-5">
        Loading analytics...
      </div>
    );
  }

  const stats = [
    {
      title: "Total Customers",
      value: Number(data.total_customers).toLocaleString(),
      description: "Customers in the dataset",
      color: "text-slate-900",
    },
    {
      title: "Churned Customers",
      value: Number(data.churned_customers).toLocaleString(),
      description: "Customers who discontinued",
      color: "text-red-600",
    },
    {
      title: "Historical Churn Rate",
      value: `${data.churn_rate}%`,
      description: "Overall historical churn",
      color: "text-blue-600",
    },
  ];

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold text-white">
          Customer Analytics
        </h2>
        <p className="text-slate-400 text-sm mt-2">
          Understand customer behaviour and identify churn patterns.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <p className="text-sm font-medium text-slate-500">
              {stat.title}
            </p>

            <h3 className={`text-3xl font-bold mt-3 ${stat.color}`}>
              {stat.value}
            </h3>

            <p className="text-xs text-slate-400 mt-2">
              {stat.description}
            </p>
          </div>
        ))}

      </div>

      {/* First Row of Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Churn Distribution */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm min-w-0">

          <div className="mb-5">
            <h3 className="text-lg font-bold text-slate-900">
              Churn Distribution
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Comparison of churned and retained customers.
            </p>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.churn_distribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  outerRadius={105}
                  innerRadius={55}
                  paddingAngle={3}
                  label={({ name, percent }) =>
                    `${name}: ${((percent ?? 0) * 100).toFixed(1)}%`
                  }
                  labelLine
                >
                  {data.churn_distribution.map(
                    (_: any, index: number) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                        stroke="white"
                        strokeWidth={3}
                      />
                    )
                  )}
                </Pie>

                <Tooltip contentStyle={tooltipStyle} />

                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  wrapperStyle={{
                    color: "#475569",
                    fontSize: "13px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Contract Churn */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm min-w-0">

          <div className="mb-5">
            <h3 className="text-lg font-bold text-slate-900">
              Churn Rate by Contract
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              See how contract duration affects customer churn.
            </p>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data.contract_distribution}
                margin={{
                  top: 15,
                  right: 15,
                  left: 0,
                  bottom: 10,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e2e8f0"
                />

                <XAxis
                  dataKey="Contract"
                  tick={axisStyle}
                  axisLine={{ stroke: "#cbd5e1" }}
                  tickLine={false}
                  interval={0}
                />

                <YAxis
                  unit="%"
                  tick={axisStyle}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [`${value}%`, "Churn Rate"]}
                />

                <Bar
                  dataKey="churn_rate"
                  name="Churn Rate"
                  fill="#3b82f6"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={65}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Tenure Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm min-w-0">

        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-900">
            Churn Rate by Customer Tenure
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Identify how customer loyalty changes over time.
          </p>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data.tenure_distribution}
              margin={{
                top: 15,
                right: 20,
                left: 0,
                bottom: 10,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="tenure_group"
                tick={axisStyle}
                axisLine={{ stroke: "#cbd5e1" }}
                tickLine={false}
              />

              <YAxis
                unit="%"
                tick={axisStyle}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => [`${value}%`, "Churn Rate"]}
              />

              <Bar
                dataKey="churn_rate"
                name="Churn Rate"
                fill="#8b5cf6"
                radius={[7, 7, 0, 0]}
                maxBarSize={55}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}
