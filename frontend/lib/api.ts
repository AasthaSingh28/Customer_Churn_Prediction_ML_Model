const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export async function checkBackend() {
  const response = await fetch(`${API_URL}/health`);

  if (!response.ok) {
    throw new Error("Backend is unavailable");
  }

  return response.json();
}

export async function predictCustomer(data: object) {
  const response = await fetch(`${API_URL}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Prediction failed");
  }

  return response.json();
}

export async function predictBatch(file: File) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await fetch(
    `${API_URL}/predict-batch`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Bulk prediction failed");
  }

  return response.json();
}


export async function getAnalytics() {
  const response = await fetch(
    `${API_URL}/analytics`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to load analytics");
  }

  return response.json();
}

export async function getModelPerformance() {
  const response = await fetch(
    `${API_URL}/model-performance`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to load model performance");
  }

  return response.json();
}

export async function getFeatureImportance() {
  const response = await fetch(
    `${API_URL}/feature-importance`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to load feature importance");
  }

  return response.json();
}