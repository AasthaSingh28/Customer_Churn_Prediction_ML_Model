
"use client";

import { useEffect, useState } from "react";
import {
  getModelPerformance,
  getFeatureImportance,
} from "@/lib/api";

export default function ModelPerformance() {
  const [metrics, setMetrics] = useState<any>(null);
  const [features, setFeatures] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      getModelPerformance(),
      getFeatureImportance(),
    ])
      .then(([performance, importance]) => {
        setMetrics(performance);
        setFeatures(importance.features);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-5 rounded-xl">
        {error}
      </div>
    );
  }

  if (!metrics) {
    return (
      <p className="text-slate-300 p-5">
        Loading model performance...
      </p>
    );
  }

  const metricCards = [
    {
      name: "Accuracy",
      value: metrics.accuracy,
      description: "Overall correct predictions",
      color: "text-blue-600",
    },
    {
      name: "Precision",
      value: metrics.precision,
      description: "Correct positive predictions",
      color: "text-violet-600",
    },
    {
      name: "Recall",
      value: metrics.recall,
      description: "Actual churners identified",
      color: "text-emerald-600",
    },
    {
      name: "F1 Score",
      value: metrics.f1_score,
      description: "Precision-recall balance",
      color: "text-orange-600",
    },
    {
      name: "ROC-AUC",
      value: metrics.roc_auc,
      description: "Classification ability",
      color: "text-indigo-600",
    },
  ];

  const confusionLabels = [
    {
      name: "True Negative",
      short: "TN",
      description: "Correctly predicted non-churn",
      color: "text-emerald-700",
      background: "bg-emerald-50",
      border: "border-emerald-200",
    },
    {
      name: "False Positive",
      short: "FP",
      description: "Predicted churn, but no churn",
      color: "text-orange-700",
      background: "bg-orange-50",
      border: "border-orange-200",
    },
    {
      name: "False Negative",
      short: "FN",
      description: "Missed actual churn",
      color: "text-red-700",
      background: "bg-red-50",
      border: "border-red-200",
    },
    {
      name: "True Positive",
      short: "TP",
      description: "Correctly predicted churn",
      color: "text-blue-700",
      background: "bg-blue-50",
      border: "border-blue-200",
    },
  ];

  return (
    <div className="space-y-7">

      {/* Heading */}
      <div>
        <h2 className="text-2xl font-bold text-white">
          Model Performance
        </h2>

        <p className="text-sm text-slate-400 mt-2">
          Evaluate model accuracy, classification performance
          and the features influencing predictions.
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-5">

        {metricCards.map((metric) => (
          <div
            key={metric.name}
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <p className="text-sm font-medium text-slate-500">
              {metric.name}
            </p>

            <h3 className={`text-3xl font-bold mt-3 ${metric.color}`}>
              {(metric.value * 100).toFixed(2)}%
            </h3>

            <p className="text-xs text-slate-400 mt-2">
              {metric.description}
            </p>
          </div>
        ))}

      </div>

      {/* Confusion Matrix */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">

        <div className="mb-6">
          <h3 className="text-lg font-bold text-slate-900">
            Confusion Matrix
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Understand how well the model classifies churn
            and non-churn customers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">

          {metrics.confusion_matrix.flat().map(
            (value: number, index: number) => {
              const item = confusionLabels[index];

              return (
                <div
                  key={item.short}
                  className={`${item.background} ${item.border} border rounded-xl p-6`}
                >
                  <div className="flex justify-between items-center">

                    <span className={`text-sm font-semibold ${item.color}`}>
                      {item.name}
                    </span>

                    <span className={`text-xs font-bold px-3 py-1 rounded-full bg-white ${item.color}`}>
                      {item.short}
                    </span>

                  </div>

                  <h4 className={`text-4xl font-bold mt-5 ${item.color}`}>
                    {value.toLocaleString()}
                  </h4>

                  <p className="text-xs text-slate-500 mt-2">
                    {item.description}
                  </p>

                </div>
              );
            }
          )}

        </div>

        <div className="mt-6 bg-slate-50 rounded-lg p-4">
          <p className="text-sm text-slate-600">
            <span className="font-semibold text-slate-900">
              Important:
            </span>{" "}
            False Negatives represent customers who actually churn
            but were missed by the model. Reducing these is important
            for customer retention.
          </p>
        </div>

      </div>

      {/* Feature Importance */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">

        <div className="mb-7">
          <h3 className="text-lg font-bold text-slate-900">
            Top 10 Feature Importance
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Features ranked according to their contribution
            to the model.
          </p>
        </div>

        <div className="space-y-6">

          {features.map((item: any, index: number) => (
            <div key={item.feature}>

              <div className="flex justify-between items-center gap-3 mb-2">

                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-semibold text-slate-400 w-6">
                    #{index + 1}
                  </span>

                  <span className="text-sm font-medium text-slate-700 truncate">
                    {item.feature}
                  </span>
                </div>

                <span className="text-sm font-bold text-slate-900 shrink-0">
                  {(item.importance * 100).toFixed(2)}%
                </span>

              </div>

              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">

                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(0, Math.min(100, item.importance * 100))}%`,
                  }}
                />

              </div>

            </div>
          ))}

          {features.length === 0 && (
            <p className="text-sm text-slate-500">
              No feature importance data available.
            </p>
          )}

        </div>

      </div>

      {/* Footer Note */}
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
        <h4 className="text-sm font-semibold text-white mb-2">
          Understanding Model Evaluation
        </h4>

        <p className="text-sm text-slate-400 leading-relaxed">
          Metrics are calculated on the held-out test dataset.
          Feature importance indicates model-based influence,
          not a causal relationship. A higher feature importance
          means the model relies more heavily on that feature.
        </p>
      </div>

    </div>
  );
}
