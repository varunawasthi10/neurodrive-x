// src/index.js

const express = require("express");
const cors = require("cors");
const masterAgent = require("./agents/masterAgent");
const store = require("./data/store");

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

// Simple health route
app.get("/", (req, res) => {
  res.send("NeuroDrive X API is running");
});

// Register vehicle (optional for demo)
app.post("/api/vehicles", (req, res) => {
  const { vehicleId, model, owner } = req.body;
  if (!vehicleId) {
    return res.status(400).json({ error: "vehicleId is required" });
  }
  store.vehicles.push({ vehicleId, model, owner });
  res.json({ success: true });
});

// Send telemetry data (this is where the magic happens)
app.post("/api/telemetry", (req, res) => {
  console.log("👉 Incoming telemetry request body:", req.body);

  try {
    const { vehicleId, telemetry } = req.body;

    if (!vehicleId || !telemetry) {
      console.log("❌ Missing vehicleId or telemetry");
      return res.status(400).json({ error: "vehicleId and telemetry are required" });
    }

    console.log("✅ vehicleId:", vehicleId);
    console.log("✅ telemetry:", telemetry);

    const result = masterAgent.processTelemetry(vehicleId, telemetry);

    console.log("✅ processed result:", result);
    res.json(result);
  } catch (err) {
    console.error("🔥 TELEMETRY API CRASH:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
});

// Get current alerts
app.get("/api/alerts", (req, res) => {
  res.json(store.alerts);
});

// Customer confirms repair based on alert id
app.post("/api/alerts/:id/confirm", (req, res) => {
  try {
    const alertId = req.params.id;
    const result = masterAgent.confirmRepair(alertId);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
});

// Mark an alert as resolved (e.g., after service is completed)
app.post("/api/alerts/:id/resolve", (req, res) => {
  try {
    const alertId = req.params.id;

    const alert = store.alerts.find((a) => a.id === alertId);
    if (!alert) {
      return res.status(404).json({ error: "Alert not found" });
    }

    // Only allow resolving if it's at least confirmed
    if (alert.status !== "CONFIRMED") {
      return res
        .status(400)
        .json({ error: "Only confirmed alerts can be resolved" });
    }

    alert.status = "RESOLVED";
    alert.resolvedAt = new Date().toISOString();

    return res.json({ alert });
  } catch (err) {
    console.error("Resolve alert error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get all bookings
app.get("/api/bookings", (req, res) => {
  res.json(store.bookings);
});

// Get RCA patterns (for manufacturing dashboard)
app.get("/api/rca", (req, res) => {
  res.json(store.rcaPatterns);
});

app.listen(PORT, () => {
  console.log(`NeuroDrive X backend running on http://localhost:${PORT}`);
});