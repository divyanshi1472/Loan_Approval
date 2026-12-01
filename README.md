# Loan Approval Prediction System

A full-stack demo that estimates loan approval probability from an applicant profile. It combines a React interface with a FastAPI service, a Random Forest classifier, and SHAP explanations to show which inputs influenced each prediction.

> **Demo only:** The model is trained on synthetic data and is not suitable for real lending, credit, or financial decisions.

## Features

- Applicant form for age, annual income, credit score, requested loan amount, employment status, and prior defaults
- Approval or rejection prediction with a probability score
- Per-feature SHAP contribution explanations
- Results dashboard with risk and confidence visualizations
- What-if comparisons, loan guidance, and a downloadable report
- Browser-based demo profile and recent prediction history stored in local storage
- Light and dark themes

## Technology

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Recharts, Framer Motion
- **Backend:** FastAPI, pandas, NumPy, scikit-learn, SHAP, joblib
- **Model:** Random Forest classifier

## Project structure

```text
Loan_Approval/
├── backend/
│   ├── main.py              # FastAPI endpoints and model inference
│   ├── train_model.py       # Generates demo data and trains the classifier
│   └── model.pkl            # Saved classifier used by the API
└── frontend/
    ├── src/                 # React application and UI components
    ├── package.json
    └── vite.config.ts
```

## Getting started

You need Python 3.9 or newer and Node.js with npm.

### 1. Start the backend

From the repository root:

```bash
cd backend
python -m venv .venv
```

Activate the environment:

```powershell
# Windows PowerShell
.venv\Scripts\Activate.ps1
```

```bash
# macOS or Linux
source .venv/bin/activate
```

Install the Python packages and start the API:

```bash
python -m pip install fastapi "uvicorn[standard]" pandas numpy scikit-learn joblib shap
uvicorn main:app --reload --port 8000
```

The API status endpoint is available at [http://localhost:8000/](http://localhost:8000/). The prediction endpoint is `POST /api/predict`.

To regenerate the model, run `python train_model.py` from the `backend` directory. This creates a synthetic training set in memory and saves a new `model.pkl` file.

### 2. Start the frontend

In a second terminal, from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. The frontend currently sends prediction requests to `http://localhost:8000`, so keep the backend running at that address.

## Prediction API

Send all six model inputs as JSON:

```http
POST http://localhost:8000/api/predict
Content-Type: application/json
```

```json
{
  "Age": 35,
  "Income": 65000,
  "Credit_Score": 720,
  "Loan_Amount": 20000,
  "Employment_Status": 2,
  "Previous_Defaults": 0
}
```

Employment status values are:

| Value | Status |
| ---: | --- |
| 0 | Unemployed |
| 1 | Part-time |
| 2 | Full-time |
| 3 | Self-employed |

`Previous_Defaults` is `0` for no prior defaults and `1` for one or more. The response includes the predicted label, probability, expected value, and contribution values for each feature.

## Model notes and limitations

The training script creates 2,000 synthetic applicant records with randomized inputs and a rule-based target, then trains a Random Forest classifier. The data is illustrative and does not represent real applicants or lending outcomes. A probability from this model should not be interpreted as a calibrated or fair credit assessment.

The sign and magnitude of SHAP contributions describe how features affect this model's output; they are not causal explanations. Do not use this demo to make or recommend real financial decisions.

## License

No license is currently specified for this project.
