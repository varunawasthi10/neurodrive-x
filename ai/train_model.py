# ai/train_model.py
import numpy as np
from sklearn.ensemble import RandomForestClassifier
import joblib

# labels/classes used by UI logic
classes = ["battery", "brake", "clutch", "driving", "engine", "healthy"]

# synthetic data: [brakeWear, engineTemp, batteryHealth, avgSpeed, harshBrakingEvents, mileage]
X = []
y = []

rng = np.random.RandomState(42)
for _ in range(1000):
    brake = rng.uniform(0, 100)
    temp = rng.uniform(60, 130)
    batt = rng.uniform(20, 100)
    speed = rng.uniform(20, 120)
    harsh = rng.randint(0, 30)
    km = rng.uniform(10000, 120000)

    # simple rule-based labeling just to generate training data
    if brake > 75 and harsh > 10:
        label = "brake"
    elif temp > 110:
        label = "engine"
    elif batt < 35:
        label = "battery"
    elif speed > 100 and harsh > 15:
        label = "driving"
    elif km > 80000 and brake > 50:
        label = "clutch"
    else:
        label = "healthy"

    X.append([brake, temp, batt, speed, harsh, km])
    y.append(label)

X = np.array(X)
y = np.array(y)

clf = RandomForestClassifier(n_estimators=120, random_state=42)
clf.fit(X, y)

print("Training accuracy:", clf.score(X, y))

joblib.dump(clf, "vehicle_failure_model.pkl")
print("Saved model to vehicle_failure_model.pkl")