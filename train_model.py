"""
Phase 2 — Train the ML Model
Air Quality Prediction Project (Dhaka)

Run:  python train_model.py
Output: model_files/model.pkl  (the trained model)
Time:   ~5–10 minutes on a Core i5
"""

import numpy as np
import joblib
import json
import time
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score, mean_squared_error

# ── 1. Load prepared data ─────────────────────────────────────────────────────
print("Loading prepared data...")
X_train = np.load("model_files/X_train.npy")
X_test  = np.load("model_files/X_test.npy")
y_train = np.load("model_files/y_train.npy")
y_test  = np.load("model_files/y_test.npy")

with open("model_files/feature_names.json") as f:
    features = json.load(f)

print(f"  Training samples : {X_train.shape[0]:,}")
print(f"  Test samples     : {X_test.shape[0]:,}")
print(f"  Features         : {X_train.shape[1]}")

# ── 2. Train Random Forest ────────────────────────────────────────────────────
# n_estimators=200  → 200 decision trees (more = more accurate, but slower)
# max_depth=20      → each tree can go 20 levels deep
# min_samples_leaf=4 → prevents overfitting on tiny groups
# n_jobs=-1         → uses ALL your CPU cores (much faster)
# random_state=42   → makes results reproducible

print("\nTraining Random Forest...")
print("(Your CPU fan may spin up — this is normal, just let it run)\n")

start = time.time()

model = RandomForestRegressor(
    n_estimators=200,
    max_depth=20,
    min_samples_leaf=4,
    n_jobs=-1,
    random_state=42,
    verbose=1        # prints progress as it builds trees
)

model.fit(X_train, y_train)
elapsed = time.time() - start
print(f"\nTraining complete in {elapsed/60:.1f} minutes.")

# ── 3. Evaluate on test set ───────────────────────────────────────────────────
print("\n" + "="*50)
print("MODEL PERFORMANCE (on unseen test data)")
print("="*50)

y_pred = model.predict(X_test)
mae    = mean_absolute_error(y_test, y_pred)
rmse   = np.sqrt(mean_squared_error(y_test, y_pred))
r2     = r2_score(y_test, y_pred)

print(f"  R²  (how much variance explained) : {r2:.4f}  → {r2*100:.1f}%")
print(f"  MAE (average prediction error)    : {mae:.2f} AQI points")
print(f"  RMSE                              : {rmse:.2f} AQI points")

# ── 4. Feature importance ─────────────────────────────────────────────────────
print("\n" + "="*50)
print("WHICH FEATURES MATTER MOST")
print("="*50)

importances = sorted(zip(features, model.feature_importances_), key=lambda x: -x[1])
for name, imp in importances:
    bar = "█" * int(imp * 50)
    print(f"  {name:<15}  {imp*100:5.1f}%  {bar}")

# ── 5. Save the model ─────────────────────────────────────────────────────────
joblib.dump(model, "model_files/model.pkl")
print("\n" + "="*50)
print("✅ Model saved to model_files/model.pkl")
print("   Next step: run  python app.py")
print("="*50)
