# ai/ai_server.py
from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np

app = FastAPI(title="NeuroDrive AI Service")

# 🔹 Load trained model
model = joblib.load("vehicle_failure_model.pkl")
classes = list(model.classes_)  # e.g. ["battery","brake","clutch","driving","engine","healthy"]

# 🔹 Request schema matches your telemetry keys
class TelemetryPayload(BaseModel):
    brakeWear: float
    engineTemp: float
    batteryHealth: float = 80
    avgSpeed: float
    harshBrakingEvents: int
    mileage: float

@app.post("/predict")
def predict_failure(payload: TelemetryPayload):
    x = np.array([[
        payload.brakeWear,
        payload.engineTemp,
        payload.batteryHealth,
        payload.avgSpeed,
        payload.harshBrakingEvents,
        payload.mileage,
    ]])

    proba = model.predict_proba(x)[0]
    max_idx = int(np.argmax(proba))
    label = classes[max_idx]
    confidence = float(proba[max_idx])

    # 🔹 Map label → component + basic ETA (dummy formula for now)
    component_map = {
        "brake": "Brake System",
        "engine": "Engine Cooling",
        "battery": "High Voltage Battery",
        "clutch": "Clutch / Transmission",
        "driving": "Driving Behaviour",
        "healthy": "Overall Vehicle Health",
    }
    component = component_map.get(label, "Unknown")

    # Dummy ETA (km) just for explanation/demo
    if label == "healthy":
        eta_km = 20000
    else:
        # lower confidence = larger eta, higher confidence = closer failure
        eta_km = int(max(1000, 20000 * (1 - confidence)))

    # Coaching tips for UI
    coaching_tips = {
        "brake": "Avoid harsh / sudden braking where possible.",
        "engine": "Check coolant levels and avoid overheating your engine.",
        "battery": "Limit very deep discharges and fast charging continuously.",
        "clutch": "Avoid riding the clutch in city traffic.",
        "driving": "Maintain smoother acceleration and deceleration.",
        "healthy": "Keep following your current driving pattern.",
    }

    return {
        "label": label,
        "component": component,
        "probability": confidence,
        "etaKm": eta_km,
        "coachingTip": coaching_tips.get(label, ""),
    }