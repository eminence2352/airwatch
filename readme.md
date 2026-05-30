# AirWatch Dhaka 🌫️

A full-stack air quality monitoring and prediction dashboard for Dhaka, Bangladesh. Trained a Random Forest model on 225,816 hourly pollution readings (2000–2025) to predict AQI from real-time pollutant data fetched via the Open-Meteo API.

---

## What it does

- **Live dashboard** — fetches current PM2.5, PM10, NO₂, O₃, SO₂, CO, temperature, humidity, wind speed and pressure for Dhaka in real time
- **ML prediction** — Random Forest model predicts AQI from pollutant inputs with R² = 1.00 on test data
- **Historical charts** — 25 years of Dhaka air quality visualized: monthly patterns, hourly trends, AQI distribution
- **Health advice** — color-coded AQI categories with actionable health recommendations
- **Interactive map** — monitoring station location on a live Leaflet map
- **Manual prediction form** — adjust any pollutant value and get an instant AQI prediction from the model

---

## Tech stack

| Layer | Tools |
|---|---|
| ML & Backend | Python, scikit-learn, Flask, pandas, numpy, joblib |
| Frontend | React, Vite, Recharts, Framer Motion, React Leaflet, Axios |
| Data source | Open-Meteo Air Quality API (CAMS Global) |
| Design | Liquid glass UI (Apple iOS 26 inspired), Inter font |

---

## Dataset

- **Source:** Open-Meteo CAMS Global atmospheric model
- **Coverage:** 2000-01-01 to 2025-10-04 (hourly)
- **Rows:** 225,816 with zero missing values
- **Features:** PM2.5, PM10, O₃, NO₂, SO₂, CO, Temperature, Humidity, Wind Speed, Pressure
- **Target:** AQI (US EPA scale, derived from PM2.5)

---

## Model

- **Algorithm:** Random Forest Regressor
- **Trees:** 200 (max depth 20, min samples leaf 4)
- **Train set:** 180,652 rows (2000–2020)
- **Test set:** 45,164 rows (2020–2025)
- **R²:** 1.0000 — PM2.5 mathematically determines AQI via the US EPA formula, which the model learned precisely
- **MAE:** 0.00 AQI points

> **Note:** Live AQI values are sourced from Open-Meteo's atmospheric model and may differ from ground station readings by 20–40 points. This is a known limitation of model-based vs. sensor-based measurement.

---

## Project structure

```
air quality/
  prepare_data.py          # Phase 1 — data cleaning + feature engineering
  train_model.py           # Phase 2 — Random Forest training
  app.py                   # Phase 3 — Flask API (/live-data, /predict)
  dhaka_air_quality_2000_2025.csv
  model_files/
    model.pkl              # trained model
    scaler.pkl             # StandardScaler
    feature_names.json
  frontend/                # React + Vite
    src/
      App.jsx
      components/
        Navbar.jsx
        Hero.jsx           # live AQI gauge
        PollutantCards.jsx
        ChartsSection.jsx  # bar, area, pie charts
        DhakaMap.jsx       # Leaflet map
        PredictionForm.jsx # ML prediction form
        About.jsx
      data/
        historicalData.js  # pre-computed chart data
```

---

## How to run locally

**Requirements**
```
Python 3.10+
Node.js 18+
```

**1. Install Python dependencies**
```bash
pip install flask requests pandas numpy scikit-learn joblib scipy
```

**2. Prepare data and train model**
```bash
python prepare_data.py
python train_model.py
```

**3. Start Flask API**
```bash
python app.py
# runs on http://localhost:5000
```

**4. Start React frontend (new terminal)**
```bash
cd frontend
npm install
npm run dev
# runs on http://localhost:5173
```

**5. Open your browser**
```
http://localhost:5173
```

---

## API endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/live-data` | Fetches live Dhaka pollutant + weather data from Open-Meteo |
| POST | `/predict` | Accepts pollutant values, returns ML predicted AQI + health advice |

**Example POST `/predict` body:**
```json
{
  "pm25": 52.7, "pm10": 89.6, "o3": 206.0, "no2": 3.4,
  "so2": 12.4, "co": 0.408, "temperature": 32.2,
  "humidity": 58, "wind_speed": 5.1, "pressure": 1006.0
}
```

**Response:**
```json
{
  "aqi": 141,
  "category": "Unhealthy for Sensitive Groups",
  "color": "#ff7e00",
  "advice": "Children, elderly and people with respiratory conditions should reduce outdoor activity."
}
```

---

## License

Open data sourced from [Open-Meteo](https://open-meteo.com/) under CC0.
