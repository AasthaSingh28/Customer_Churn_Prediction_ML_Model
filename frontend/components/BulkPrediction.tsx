
"use client";

import { useState } from "react";
import { predictBatch } from "@/lib/api";

type BatchResult = {
  filename: string;
  total_customers: number;
  predicted_churn: number;
  predicted_no_churn: number;
  threshold: number;
  results: {
    churn_probability: number;
    prediction: number;
    prediction_label: string;
  }[];
};

export default function BulkPrediction() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<BatchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleUpload() {
    if (!file) {
      setError("Please select a CSV file first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await predictBatch(file);
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Bulk prediction failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white border rounded-xl p-6">
      <h2 className="text-xl text-black font-bold">
        Bulk Customer Prediction
      </h2>

      <p className="text-sm text-slate-500 mt-1 mb-6">
        Upload your customer CSV to predict churn in bulk.
      </p>

      <input
        type="file"
        accept=".csv,text/csv"
        onChange={(e) => {
          setFile(e.target.files?.[0] || null);
          setResult(null);
          setError("");
        }}
        className="block w-full border rounded-lg p-3 text-slate-900"
      />

      {file && (
        <p className="text-sm text-slate-500 mt-3">
          Selected file: {file.name}
        </p>
      )}

      <button
        onClick={handleUpload}
        disabled={loading || !file}
        className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
      >
        {loading ? "Processing..." : "Upload and Predict"}
      </button>

      {error && (
        <p className="mt-4 text-red-600">{error}</p>
      )}

      {result && (
        <div className="mt-6">
          <h3 className="font-semibold text-lg text-slate-900">
            Prediction Summary
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">

            <div className="bg-slate-100 rounded-lg p-4">
              <p className="text-sm text-slate-700">
                Total Customers
              </p>
              <p className="text-2xl font-bold text-slate-500">
                {result.total_customers}
              </p>
            </div>

            <div className="bg-red-50 rounded-lg p-4">
              <p className="text-sm text-red-600">
                Predicted Churn
              </p>
              <p className="text-2xl font-bold text-red-700">
                {result.predicted_churn}
              </p>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-green-600">
                Predicted No Churn
              </p>
              <p className="text-2xl font-bold text-green-700">
                {result.predicted_no_churn}
              </p>
            </div>

          </div>

          <div className="overflow-x-auto mt-6">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-800">
                <tr>
                  <th className="p-3">Customer Row</th>
                  <th className="p-3">Probability</th>
                  <th className="p-3">Prediction</th>
                </tr>
              </thead>

              <tbody>
                {result.results.map((customer, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-3 text-slate-900">{index + 1}</td>

                    <td className="p-3 text-slate-900">
                      {(customer.churn_probability * 100).toFixed(2)}%
                    </td>

                    <td className="p-3">
                      <span className={
                        customer.prediction === 1
                          ? "text-red-600 font-semibold"
                          : "text-green-600 font-semibold"
                      }>
                        {customer.prediction_label}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
