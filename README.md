# ChurnSIGHT – Customer Churn Prediction & Intelligence Platform

An end-to-end Machine Learning application that predicts customer churn, analyzes customer behavior, and provides actionable insights through an interactive analytics dashboard.

**ChurnSIGHT** combines Machine Learning, FastAPI, and Next.js to help businesses identify customers who are likely to discontinue their services and understand the factors influencing customer retention.

---

## Live Demo

- **Frontend:** [ChurnSIGHT Application](https://customer-churn-prediction-ml-model-1.onrender.com)
- **Backend API:** [FastAPI Backend](https://customer-churn-prediction-ml-model-9rdi.onrender.com)
- **GitHub Repository:** [Customer Churn Prediction ML Model](https://github.com/AasthaSingh28/Customer_Churn_Prediction_ML_Model)

---

## Key Features

### 1. Customer Churn Prediction
- Predict whether an individual customer is likely to churn.
- Generate churn probabilities for individual customers.
- Analyze customer information through an interactive prediction form.

### 2. Bulk Churn Prediction
- Upload CSV files containing multiple customer records.
- Generate predictions for multiple customers simultaneously.
- Identify high-risk customers efficiently.

### 3. Customer Analytics Dashboard
- Visualize overall customer distribution.
- Analyze historical churn patterns.
- Explore churn across different contract types.
- Understand relationships between customer tenure and churn.
- Identify important customer segments.

### 4. Model Performance Analysis
- Evaluate model performance using classification metrics.
- Visualize confusion matrices and performance indicators.
- Analyze ROC-AUC, precision, recall, and F1-score.
- Explore feature importance to understand the factors influencing churn predictions.

### 5. Prediction History
- Store prediction records using SQLAlchemy.
- Maintain customer prediction history.
- Support tracking and reviewing previous predictions.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Machine Learning | Scikit-learn |
| Data Processing | Pandas, NumPy |
| Backend | FastAPI, Uvicorn |
| Frontend | Next.js, React.js, TypeScript |
| Styling | Tailwind CSS |
| Database Integration | SQLAlchemy |
| Model Persistence | Joblib |
| Visualization | Matplotlib, Seaborn |
| Deployment | Render |

---

## Machine Learning Workflow

The application follows an end-to-end machine learning workflow:

1. **Data Collection:** Uses the Telco Customer Churn dataset.
2. **Exploratory Data Analysis:** Studies customer demographics, services, contract types, tenure, and churn distribution.
3. **Data Preprocessing:** Handles missing values, categorical variables, and numerical feature scaling.
4. **Feature Engineering:** Applies appropriate transformations through a preprocessing pipeline.
5. **Model Training:** Trains and evaluates classification models.
6. **Model Evaluation:** Compares classification performance using multiple evaluation metrics.
7. **Model Deployment:** Saves the trained model using Joblib and integrates it with FastAPI.
8. **Frontend Integration:** Connects the prediction API to an interactive Next.js dashboard.

---

## Model Performance

The reported test-set performance metrics are:

| Metric | Score |
|---|---:|
| Accuracy | 76.44% |
| Recall | 72.19% |
| ROC-AUC | 83.94% |

These metrics provide different perspectives on model performance.

- **Accuracy:** Measures the proportion of correctly classified customers.
- **Recall:** Measures how many actual churn customers are successfully identified.
- **ROC-AUC:** Measures the model's ability to distinguish between churn and non-churn customers.

Recall is particularly important in churn prediction because identifying customers who may leave helps businesses take preventive action.

---

## Project Structure

```text
Customer_Churn_Prediction_ML_Model/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   └── requirements.txt
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   └── package.json
│
├── data/
│   └── raw/
│       └── WA_Fn-UseC_-Telco-Customer-Churn.csv
│
├── models/
│   ├── customer_churn_model.pkl
│   └── churn_prediction_model.pkl
│
├── notebooks/
│
├── .gitignore
└── README.md
```

---

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Python 3.12
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/AasthaSingh28/Customer_Churn_Prediction_ML_Model.git

cd Customer_Churn_Prediction_ML_Model
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

Backend will run at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:3000
```

---

## API Endpoints

The FastAPI backend provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend health |
| POST | `/predict` | Predict churn for an individual customer |
| POST | `/predict-batch` | Perform bulk predictions using CSV |
| GET | `/analytics` | Retrieve customer analytics |
| GET | `/model-performance` | Retrieve model evaluation metrics |
| GET | `/feature-importance` | Retrieve feature importance |

Interactive API documentation is available through FastAPI Swagger UI at `/docs`.

---

## Dataset

This project uses the **Telco Customer Churn Dataset**, which contains customer information such as:

- Customer demographics
- Account information
- Internet and phone services
- Contract type
- Monthly and total charges
- Customer tenure
- Historical churn status

The dataset is used to train classification models that identify patterns associated with customer churn.

---

## Future Improvements

- Integrate advanced ensemble learning techniques.
- Implement explainable AI using SHAP.
- Add customer segmentation using clustering algorithms.
- Develop personalized customer retention recommendations.
- Introduce automated model retraining and monitoring.
- Enhance prediction history with advanced filtering and reporting.

---

## Learning Outcomes

Through this project, I explored:

- End-to-end Machine Learning development.
- Data preprocessing and classification pipelines.
- Model evaluation and performance optimization.
- Building REST APIs using FastAPI.
- Integrating Machine Learning models with Next.js.
- Database integration using SQLAlchemy.
- Deploying full-stack ML applications.

---

## Author

**Aastha Singh**

M.Tech – Computer Science and Engineering (AI & Data Science)  
National Institute of Technology Durgapur

- GitHub: [AasthaSingh28](https://github.com/AasthaSingh28)
- LinkedIn: [Aastha Singh](https://linkedin.com/in/aastha-singh-0167b3257)
- Portfolio: [Personal Portfolio](https://aastha-portfolio-three.vercel.app)

---

⭐ If you find this project interesting, consider giving the repository a star!
