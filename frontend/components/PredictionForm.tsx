
"use client";

import { useState } from "react";
import { predictCustomer } from "@/lib/api";

const initialCustomer = {
  gender: "Female",
  SeniorCitizen: 0,
  Partner: "No",
  Dependents: "No",
  tenure: 5,
  PhoneService: "Yes",
  MultipleLines: "No",
  InternetService: "Fiber optic",
  OnlineSecurity: "No",
  OnlineBackup: "No",
  DeviceProtection: "No",
  TechSupport: "No",
  StreamingTV: "No",
  StreamingMovies: "No",
  Contract: "Month-to-month",
  PaperlessBilling: "Yes",
  PaymentMethod: "Electronic check",
  MonthlyCharges: 80.5,
  TotalCharges: 402.5,
};

const choices: Record<string, string[]> = {
  gender: ["Female", "Male"],
  Partner: ["Yes", "No"],
  Dependents: ["Yes", "No"],
  PhoneService: ["Yes", "No"],
  MultipleLines: ["Yes", "No", "No phone service"],
  InternetService: ["DSL", "Fiber optic", "No"],
  OnlineSecurity: ["Yes", "No", "No internet service"],
  OnlineBackup: ["Yes", "No", "No internet service"],
  DeviceProtection: ["Yes", "No", "No internet service"],
  TechSupport: ["Yes", "No", "No internet service"],
  StreamingTV: ["Yes", "No", "No internet service"],
  StreamingMovies: ["Yes", "No", "No internet service"],
  Contract: ["Month-to-month", "One year", "Two year"],
  PaperlessBilling: ["Yes", "No"],
  PaymentMethod: [
    "Electronic check",
    "Mailed check",
    "Bank transfer (automatic)",
    "Credit card (automatic)",
  ],
};

type PredictionResult = {
  prediction: number;
  churn_probability: number;
  threshold: number;
  message: string;
};

export default function PredictionForm() {
  const [customer, setCustomer] = useState(initialCustomer);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(name: string, value: string) {
    setCustomer((previous) => ({
      ...previous,
      [name]:
        name === "SeniorCitizen" ||
        name === "tenure" ||
        name === "MonthlyCharges" ||
        name === "TotalCharges"
          ? Number(value)
          : value,
    }));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await predictCustomer(customer);
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-xl border p-6">
      <h2 className="text-xl font-bold text-slate-900">
        Customer Churn Prediction
      </h2>

      <p className="text-sm text-slate-500 mt-1 mb-6">
        Enter customer information to estimate churn risk.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {Object.entries(customer).map(([name, value]) => (
            <div key={name}>
              <label className="block text-sm font-medium mb-2 text-slate-700">
                {name}
              </label>

              {choices[name] ? (
                <select
  value={String(value)}
  onChange={(e) =>
    updateField(name, e.target.value)
  }
  className="w-full border border-slate-300 rounded-lg p-3 bg-white text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  {choices[name].map((option) => (
    <option
      key={option}
      value={option}
      className="bg-slate-800 text-white"
    >
      {option}
    </option>
  ))}
</select>
              ) : (
               <input
  type="number"
  value={String(value)}
  min={0}
  max={name === "SeniorCitizen" ? 1 : undefined}
  step={
    name === "MonthlyCharges" ||
    name === "TotalCharges"
      ? "0.01"
      : "1"
  }
  onChange={(e) =>
    updateField(name, e.target.value)
  }
  required
  className="w-full border border-slate-600 rounded-lg p-3 text-slate-600 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
              )}
            </div>
          ))}

        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Predicting..." : "Predict Churn"}
        </button>
      </form>

      {error && (
        <p className="mt-5 text-red-600">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-6 rounded-xl bg-slate-100 border-slate-700 border-2 p-5">
          <h3 className="font-semibold text-lg text-slate-900">
            Prediction Result
          </h3>

          <p className="mt-3 text-3xl font-bold text-slate-900">
            {(result.churn_probability * 100).toFixed(2)}%
          </p>

          <p className="text-sm text-slate-500">
            Estimated churn probability
          </p>

          <p className={`mt-4 font-semibold ${
            result.prediction === 1
              ? "text-red-600"
              : "text-green-600"
          }`}>
            {result.message}
          </p>

          <p className="text-xs text-slate-500 mt-2">
            Classification threshold: {result.threshold}
          </p>
        </div>
      )}
    </div>
  );
}
