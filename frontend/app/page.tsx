
"use client";

import { useState } from "react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import PredictionForm from "@/components/PredictionForm";
import BulkPrediction from "@/components/BulkPrediction";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import ModelPerformance from "@/components/ModelPerformance";

export type Tab =
  | "dashboard"
  | "single"
  | "bulk"
  | "analytics"
  | "performance";

export default function Dashboard() {
  const [activeTab, setActiveTab] =
    useState<Tab>("dashboard");


return (
  <main className="flex h-screen w-full overflow-hidden bg-slate-800">

    {/* Sidebar */}
    <div className="w-64 shrink-0 h-screen">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </div>

    {/* Main content */}
    <section className="flex-1 min-w-0 h-screen flex flex-col">

      {/* Header */}
      <div className="shrink-0">
        <Header />
      </div>

      {/* Scrollable area */}
      <div className="flex-1 min-h-0 overflow-y-auto p-6">

        {activeTab === "dashboard" && (
          <>
            <h1 className="text-2xl font-bold mb-2 text-white">
              Overview
            </h1>

            <p className="text-slate-300 mb-8">
              Monitor customer behaviour and churn risk.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              <StatCard title="Total Customers" value="7,043" description="Customers in the Telco dataset" />
              <StatCard title="Historical Churn Rate" value="26.54%" description="Actual churn in the training dataset" />
              <StatCard title="Model Recall" value="72.19%" description="Reported test-set recall" />
              <StatCard title="ROC-AUC" value="83.94%" description="Reported test-set ROC-AUC" />
            </div>
          </>
        )}

        {activeTab === "single" && <PredictionForm />}
        {activeTab === "bulk" && <BulkPrediction />}
        {activeTab === "analytics" && <AnalyticsDashboard />}
        {activeTab === "performance" && <ModelPerformance />}

      </div>
    </section>
  </main>
);

}
