"""
Phase 1 — Data Preparation
Air Quality Prediction Project (Dhaka)

Run:  python prepare_data.py
Output: scaler.pkl, X_train.npy, X_test.npy,
        y_train.npy, y_test.npy, feature_names.json
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import joblib
import json
import os

# ── 1. Load ──────────────────────────────────────────────────────────────────
DATA_PATH = "dhaka_air_quality_2000_2025.csv"   # put this CSV in the same folder

df = pd.read_csv(DATA_PATH)
df['datetime'] = pd.to_datetime(df['datetime'])
print(f"Loaded: {df.shape[0]:,} rows, {df.shape[1]} columns")

# ── 2. Sort chronologically ───────────────────────────────────────────────────
df = df.sort_values('datetime').reset_index(drop=True)

# ── 3. Clip extreme outliers (1st–99th percentile) ───────────────────────────
#    This prevents a handful of bad sensor readings from distorting the model.
clip_cols = ['PM2.5','PM10','O3','NO2','SO2','CO',
             'Temperature','Humidity','Wind_Speed','Pressure']
for col in clip_cols:
    lo = df[col].quantile(0.01)
    hi = df[col].quantile(0.99)
    df[col] = df[col].clip(lo, hi)
print("Outliers clipped.")

# ── 4. Feature engineering ───────────────────────────────────────────────────
#    We add time-based features because pollution varies by hour and season.

df['hour']       = df['datetime'].dt.hour
df['month']      = df['datetime'].dt.month
df['dayofweek']  = df['datetime'].dt.dayofweek   # 0 = Monday, 6 = Sunday
df['is_weekend'] = (df['dayofweek'] >= 5).astype(int)

# Cyclical encoding: treats hour 23 and hour 0 as neighbors (not far apart)
df['hour_sin']   = np.sin(2 * np.pi * df['hour']  / 24)
df['hour_cos']   = np.cos(2 * np.pi * df['hour']  / 24)
df['month_sin']  = np.sin(2 * np.pi * df['month'] / 12)
df['month_cos']  = np.cos(2 * np.pi * df['month'] / 12)

# Human-readable AQI category label (US EPA scale)
def aqi_category(v):
    if   v <= 50:  return 'Good'
    elif v <= 100: return 'Moderate'
    elif v <= 150: return 'Unhealthy for Sensitive Groups'
    elif v <= 200: return 'Unhealthy'
    elif v <= 300: return 'Very Unhealthy'
    else:          return 'Hazardous'

df['AQI_category'] = df['AQI'].apply(aqi_category)
print("AQI category distribution:")
print(df['AQI_category'].value_counts().to_string())

# ── 5. Define features (X) and target (y) ────────────────────────────────────
FEATURES = [
    'PM2.5', 'PM10', 'O3', 'NO2', 'SO2', 'CO',
    'Temperature', 'Humidity', 'Wind_Speed', 'Pressure',
    'hour_sin', 'hour_cos', 'month_sin', 'month_cos', 'is_weekend'
]
TARGET = 'AQI'

X = df[FEATURES]
y = df[TARGET]

# ── 6. Train / test split (80 / 20, time-ordered, no shuffle) ────────────────
#    For time-series we never shuffle — test data must come AFTER training data.
split_idx    = int(len(df) * 0.8)
X_train      = X.iloc[:split_idx]
X_test       = X.iloc[split_idx:]
y_train      = y.iloc[:split_idx]
y_test       = y.iloc[split_idx:]

print(f"\nTrain: {len(X_train):,} rows  ({df['datetime'].iloc[0].date()} → {df['datetime'].iloc[split_idx-1].date()})")
print(f"Test:  {len(X_test):,} rows  ({df['datetime'].iloc[split_idx].date()} → {df['datetime'].iloc[-1].date()})")

# ── 7. Scale features ─────────────────────────────────────────────────────────
#    Fit scaler on TRAINING data only, then apply to both sets.
#    This prevents "data leakage" — the model must not see test stats during training.
scaler          = StandardScaler()
X_train_scaled  = scaler.fit_transform(X_train)
X_test_scaled   = scaler.transform(X_test)
print("Features scaled.")

# ── 8. Save everything ────────────────────────────────────────────────────────
os.makedirs("model_files", exist_ok=True)

joblib.dump(scaler, "model_files/scaler.pkl")
np.save("model_files/X_train.npy", X_train_scaled)
np.save("model_files/X_test.npy",  X_test_scaled)
np.save("model_files/y_train.npy", y_train.values)
np.save("model_files/y_test.npy",  y_test.values)

with open("model_files/feature_names.json", "w") as f:
    json.dump(FEATURES, f, indent=2)

print("\n✅ Done! Files saved to model_files/")
print("   Next step: run  python train_model.py")
