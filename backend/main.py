
from pathlib import Path

import joblib
import pandas as pd

from fastapi import FastAPI, HTTPException, UploadFile, File
from pydantic import BaseModel, Field
from typing import Literal

import io

from fastapi.middleware.cors import CORSMiddleware
from database import SessionLocal, PredictionHistory



DATA_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "raw"
    / "WA_Fn-UseC_-Telco-Customer-Churn.csv"
)

analytics_df = pd.read_csv(DATA_PATH)

analytics_df["TotalCharges"] = pd.to_numeric(
    analytics_df["TotalCharges"],
    errors="coerce"
)

# 1. Load trained ML model

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "customer_churn_model.pkl"

model = joblib.load(MODEL_PATH)


# 2. Create FastAPI app

app = FastAPI(
    title="Customer Intelligence API",
    description="Customer churn prediction backend",
    version="1.0.0"
)


# Add CORS middleware to allow requests from any origin

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://customer-churn-prediction-ml-model-1.onrender.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# 3. Define customer input schema

class CustomerData(BaseModel):

    gender: Literal["Female", "Male"]

    SeniorCitizen: int = Field(ge=0, le=1)

    Partner: Literal["Yes", "No"]
    Dependents: Literal["Yes", "No"]

    tenure: int = Field(ge=0, le=72)

    PhoneService: Literal["Yes", "No"]

    MultipleLines: Literal[
        "Yes",
        "No",
        "No phone service"
    ]

    InternetService: Literal[
        "DSL",
        "Fiber optic",
        "No"
    ]

    OnlineSecurity: Literal[
        "Yes",
        "No",
        "No internet service"
    ]

    OnlineBackup: Literal[
        "Yes",
        "No",
        "No internet service"
    ]

    DeviceProtection: Literal[
        "Yes",
        "No",
        "No internet service"
    ]

    TechSupport: Literal[
        "Yes",
        "No",
        "No internet service"
    ]

    StreamingTV: Literal[
        "Yes",
        "No",
        "No internet service"
    ]

    StreamingMovies: Literal[
        "Yes",
        "No",
        "No internet service"
    ]

    Contract: Literal[
        "Month-to-month",
        "One year",
        "Two year"
    ]

    PaperlessBilling: Literal["Yes", "No"]

    PaymentMethod: Literal[
        "Electronic check",
        "Mailed check",
        "Bank transfer (automatic)",
        "Credit card (automatic)"
    ]

    MonthlyCharges: float = Field(ge=0)

    TotalCharges: float = Field(ge=0)

# 4. Prediction threshold

THRESHOLD = 0.5


# 5. Home endpoint

@app.get("/")
def home():

    return {
        "message": "Welcome to Customer Intelligence API",
        "status": "Running"
    }


# 6. Health endpoint

@app.get("/health")
def health():

    return {
        "status": "healthy",
        "model_loaded": model is not None
    }


# 7. Churn prediction endpoint

@app.post("/predict")
def predict_churn(customer: CustomerData):

    try:
        customer_data = customer.model_dump()
        input_df = pd.DataFrame([customer_data])

        probability = float(
            model.predict_proba(input_df)[0][1]
        )

        prediction = int(probability >= THRESHOLD)

        message = (
            "Customer is predicted to churn"
            if prediction == 1
            else "Customer is predicted not to churn"
        )

        # Save prediction in database
        db = SessionLocal()

        try:
            record = PredictionHistory(
                prediction=prediction,
                churn_probability=probability
            )

            db.add(record)
            db.commit()

        finally:
            db.close()

        return {
            "prediction": prediction,
            "churn_probability": round(probability, 4),
            "threshold": THRESHOLD,
            "message": message
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    try:

        customer_data = customer.model_dump()

        input_df = pd.DataFrame([customer_data])

        probability = float(
            model.predict_proba(input_df)[0][1]
        )

        prediction = int(
            probability >= THRESHOLD
        )

        message = (
            "Customer is predicted to churn"
            if prediction == 1
            else "Customer is predicted not to churn"
        )

        return {
            "prediction": prediction,
            "churn_probability": round(probability, 4),
            "threshold": THRESHOLD,
            "message": message
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )



@app.post("/predict-batch")
async def predict_batch(file: UploadFile = File(...)):

    # 1. Check the uploaded file type
    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Only CSV files are allowed"
        )

    try:

        # 2. Read uploaded CSV
        contents = await file.read()

        df = pd.read_csv(io.BytesIO(contents))

        # 3. Check whether CSV is empty
        if df.empty:
            raise HTTPException(
                status_code=400,
                detail="Uploaded CSV is empty"
            )

        # 4. Expected features
        expected_columns = list(model.feature_names_in_)

        # 5. Check for missing columns
        missing_columns = [
            col for col in expected_columns
            if col not in df.columns
        ]

        if missing_columns:
            raise HTTPException(
                status_code=400,
                detail={
                    "message": "Missing required columns",
                    "missing_columns": missing_columns
                }
            )

        # 6. Select columns in the exact training order
        df = df[expected_columns].copy()

        # 7. Validate every row
        validated_rows = []

        for index, row in df.iterrows():

            try:

                customer = CustomerData.model_validate(
                    row.to_dict()
                )

                validated_rows.append(
                    customer.model_dump()
                )

            except Exception as error:

                raise HTTPException(
                    status_code=422,
                    detail={
                        "row": int(index),
                        "message": "Invalid customer data",
                        "error": str(error)
                    }
                )

        # 8. Convert validated rows into DataFrame
        input_df = pd.DataFrame(
            validated_rows,
            columns=expected_columns
        )

        # 9. Predict probabilities for all customers
        probabilities = model.predict_proba(
            input_df
        )[:, 1]

        # 10. Apply threshold
        threshold = THRESHOLD

        predictions = (
            probabilities >= threshold
        ).astype(int)

        # 11. Create result DataFrame
        results = input_df.copy()

        results["churn_probability"] = probabilities.round(4)

        results["prediction"] = predictions

        results["prediction_label"] = results[
            "prediction"
        ].map({
            0: "No Churn",
            1: "Churn"
        })

        # 12. Return response
        return {
            "filename": file.filename,
            "total_customers": len(results),
            "predicted_churn": int(
                (predictions == 1).sum()
            ),
            "predicted_no_churn": int(
                (predictions == 0).sum()
            ),
            "threshold": threshold,
            "results": results.to_dict(orient="records")
        }

    except HTTPException:
        raise

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )



@app.get("/analytics")
def get_analytics():

    df = analytics_df.copy()

    total_customers = len(df)

    churned = int(
        (df["Churn"] == "Yes").sum()
    )

    retained = int(
        (df["Churn"] == "No").sum()
    )

    churn_rate = round(
        (churned / total_customers) * 100, 2
    )

    # Churn distribution
    churn_distribution = [
        {
            "name": "Churn",
            "value": churned
        },
        {
            "name": "No Churn",
            "value": retained
        }
    ]

    # Contract-wise churn
    contract_data = (
        df.groupby("Contract")["Churn"]
        .apply(lambda x: round(
            (x == "Yes").mean() * 100, 2
        ))
        .reset_index(name="churn_rate")
    )

    contract_distribution = (
        contract_data.to_dict(orient="records")
    )

    # Tenure groups
    df["tenure_group"] = pd.cut(
        df["tenure"],
        bins=[-1, 12, 24, 48, 72],
        labels=[
            "0-12 months",
            "13-24 months",
            "25-48 months",
            "49-72 months"
        ]
    )

    tenure_data = (
        df.groupby(
            "tenure_group",
            observed=False
        )["Churn"]
        .apply(lambda x: round(
            (x == "Yes").mean() * 100, 2
        ))
        .reset_index(name="churn_rate")
    )

    return {
        "total_customers": total_customers,
        "churned_customers": churned,
        "retained_customers": retained,
        "churn_rate": churn_rate,
        "churn_distribution": churn_distribution,
        "contract_distribution":
            contract_distribution,
        "tenure_distribution":
            tenure_data.to_dict(orient="records")
    }

@app.get("/feature-importance")
def feature_importance():

    classifier = model.named_steps["classifier"]

    preprocessor = model.named_steps["preprocessing"]

    feature_names = (
        preprocessor.get_feature_names_out()
    )

    importances = classifier.feature_importances_

    importance_df = pd.DataFrame({
        "feature": feature_names,
        "importance": importances
    })

    importance_df = importance_df.sort_values(
        by="importance",
        ascending=False
    ).head(10)

    return {
        "features": importance_df.to_dict(
            orient="records"
        )
    }

@app.get("/model-performance")
def model_performance():

    return {
        "accuracy": 0.7644,
        "precision": 0.5422,
        "recall": 0.7219,
        "f1_score": 0.6193,
        "roc_auc": 0.8394,

        "confusion_matrix": [
            [807, 228],
            [104, 270]
        ],

        "threshold": 0.5
    }