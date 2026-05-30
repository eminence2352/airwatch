"""
Phase 3 — Flask API
Air Quality Prediction Project (Dhaka)

Run:  python app.py
Then open your browser at:  http://localhost:5000
"""

from flask import Flask, request, jsonify
import joblib, json, numpy as np
import requests
from datetime import datetime

app = Flask(__name__)

LAT, LON = 23.8103, 90.4125

# ── Load model + scaler once at startup ───────────────────────────────────────
print("Loading model...")
model  = joblib.load("model_files/model.pkl")
scaler = joblib.load("model_files/scaler.pkl")
with open("model_files/feature_names.json") as f:
    FEATURES = json.load(f)
print("Model ready!")

# ── AQI category helper ───────────────────────────────────────────────────────
def aqi_info(aqi):
    aqi = round(float(aqi))
    if aqi <= 50:
        return {"category": "Good",
                "color": "#00e400",
                "advice": "Air quality is great. Enjoy outdoor activities!"}
    elif aqi <= 100:
        return {"category": "Moderate",
                "color": "#ffff00",
                "advice": "Acceptable air quality. Unusually sensitive people should limit prolonged outdoor exertion."}
    elif aqi <= 150:
        return {"category": "Unhealthy for Sensitive Groups",
                "color": "#ff7e00",
                "advice": "Children, elderly and people with respiratory conditions should reduce outdoor activity."}
    elif aqi <= 200:
        return {"category": "Unhealthy",
                "color": "#ff0000",
                "advice": "Everyone should reduce prolonged outdoor exertion. Wear a mask if going outside."}
    elif aqi <= 300:
        return {"category": "Very Unhealthy",
                "color": "#8f3f97",
                "advice": "Avoid outdoor activities. Keep windows closed. Everyone should wear a mask outdoors."}
    else:
        return {"category": "Hazardous",
                "color": "#7e0023",
                "advice": "EMERGENCY: Stay indoors. Do not go outside. Air is dangerous for everyone."}

# ── US EPA AQI formula from PM2.5 ─────────────────────────────────────────────
def pm25_to_aqi(pm):
    breakpoints = [
        (0.0,   12.0,  0,   50),
        (12.1,  35.4,  51,  100),
        (35.5,  55.4,  101, 150),
        (55.5,  150.4, 151, 200),
        (150.5, 250.4, 201, 300),
        (250.5, 500.4, 301, 500),
    ]
    for c_lo, c_hi, i_lo, i_hi in breakpoints:
        if c_lo <= pm <= c_hi:
            return round((i_hi - i_lo) / (c_hi - c_lo) * (pm - c_lo) + i_lo)
    return 500

# ── Route 1: Fetch live Dhaka data from Open-Meteo ────────────────────────────
@app.route("/live-data")
def live_data():
    try:
        # Air quality data
        aq_resp = requests.get(
            "https://air-quality-api.open-meteo.com/v1/air-quality",
            params={
                "latitude": LAT, "longitude": LON,
                "current": "pm2_5,pm10,nitrogen_dioxide,ozone,sulphur_dioxide,carbon_monoxide",
            },
            timeout=8
        )
        aq = aq_resp.json()["current"]

        # Weather data
        wx_resp = requests.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": LAT, "longitude": LON,
                "current": "temperature_2m,relative_humidity_2m,wind_speed_10m,surface_pressure",
            },
            timeout=8
        )
        wx = wx_resp.json()["current"]

        pm25_val = round(aq.get("pm2_5", 0) or 0, 2)

        return jsonify({
            "pm25":        pm25_val,
            "pm10":        round(aq.get("pm10", 0) or 0, 2),
            "no2":         round(aq.get("nitrogen_dioxide", 0) or 0, 2),
            "o3":          round(aq.get("ozone", 0) or 0, 2),
            "so2":         round(aq.get("sulphur_dioxide", 0) or 0, 2),
            "co":          round((aq.get("carbon_monoxide", 0) or 0) / 1000, 4),
            "temperature": round(wx.get("temperature_2m", 0) or 0, 1),
            "humidity":    round(wx.get("relative_humidity_2m", 0) or 0, 1),
            "wind_speed":  round(wx.get("wind_speed_10m", 0) or 0, 2),
            "pressure":    round(wx.get("surface_pressure", 0) or 0, 1),
            "us_aqi":      pm25_to_aqi(pm25_val),
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ── Route 2: Predict AQI from input values ────────────────────────────────────
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        pm25        = float(data["pm25"])
        pm10        = float(data["pm10"])
        o3          = float(data["o3"])
        no2         = float(data["no2"])
        so2         = float(data["so2"])
        co          = float(data["co"])
        temperature = float(data["temperature"])
        humidity    = float(data["humidity"])
        wind_speed  = float(data["wind_speed"])
        pressure    = float(data["pressure"])

        now        = datetime.now()
        hour       = now.hour
        month      = now.month
        dayofweek  = now.weekday()
        is_weekend = 1 if dayofweek >= 5 else 0

        hour_sin  = np.sin(2 * np.pi * hour  / 24)
        hour_cos  = np.cos(2 * np.pi * hour  / 24)
        month_sin = np.sin(2 * np.pi * month / 12)
        month_cos = np.cos(2 * np.pi * month / 12)

        features = np.array([[
            pm25, pm10, o3, no2, so2, co,
            temperature, humidity, wind_speed, pressure,
            hour_sin, hour_cos, month_sin, month_cos, is_weekend
        ]])

        features_scaled = scaler.transform(features)
        aqi_pred        = model.predict(features_scaled)[0]
        info            = aqi_info(aqi_pred)

        return jsonify({
            "aqi":      round(float(aqi_pred)),
            "category": info["category"],
            "color":    info["color"],
            "advice":   info["advice"],
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400


# ── Route 3: Root ─────────────────────────────────────────────────────────────
@app.route("/")
def index():
    return "<h2>API is running!</h2><p><a href='/live-data'>/live-data</a></p>"


# ── Run ───────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    print("\n🌐 Server running at http://localhost:5000")
    print("   Press Ctrl+C to stop\n")
    app.run(debug=True, port=5000)
