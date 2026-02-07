// src/agents/masterAgent.js

const driverBehaviorAgent = require("./driverBehaviorAgent");
const store = require("../data/store");
const dataAnalysisAgent = require("./dataAnalysisAgent");
const diagnosisAgent = require("./diagnosisAgent");
const costingAgent = require("./costingAgent");
const customerAgent = require("./customerAgent");
const inventoryAgent = require("./inventoryAgent");
const schedulingAgent = require("./schedulingAgent");
const rcaAgent = require("./rcaAgent");
const securityAgent = require("./securityAgent");

function processTelemetry(vehicleId, telemetry) {
  console.log("👉 processTelemetry for", vehicleId, "raw telemetry:", telemetry);

  // 1. analyze raw data
  const analyzed = dataAnalysisAgent.analyze(telemetry);
  console.log("✅ analyzed features:", analyzed);

  // 2. predict failure
  const diag = diagnosisAgent.predictFailure(analyzed);
  console.log("✅ diagnosis:", diag);

  // driving coaching (generate after diagnosis so we can tailor by component)
  const coachingTip = driverBehaviorAgent.generateCoaching(analyzed, diag);

  if (!diag.shouldAlert) {
    return {
      shouldAlert: false,
      message: "No critical issue detected.",
      diagnosis: diag,
      coachingTip
    };
  }

  // 3. cost estimation
  const costing = costingAgent.estimate(diag);

  // 4. DEDUP: check if an active alert already exists for this vehicle + component
  const existingAlert = store.alerts.find(
    (a) =>
      a.vehicleId === vehicleId &&
      a.component === diag.component &&
      a.status !== "RESOLVED" // treat PENDING + CONFIRMED as active
  );

  if (existingAlert) {
    console.log(
      "ℹ️ Existing active alert found for component",
      diag.component,
      "reusing alert id",
      existingAlert.id
    );
    // Optionally update coachingTip on the existing alert
    existingAlert.coachingTip = existingAlert.coachingTip || coachingTip;
    return {
      shouldAlert: true,
      message: "Existing alert already present for this issue.",
      alert: existingAlert,
      diagnosis: diag,
      costing,
      coachingTip
    };
  }

  // 5. create new customer alert (passing coachingTip)
  const alert = customerAgent.createAlert(
    vehicleId,
    diag,
    costing,
    telemetry,
    coachingTip
  );
  store.alerts.push(alert);
  console.log("🆕 New alert created:", alert.id, "component:", alert.component);

  // 6. RCA/CAPA logging
  rcaAgent.recordFailurePattern(vehicleId, diag);

  return {
    shouldAlert: true,
    alert,
    diagnosis: diag,
    costing,
    coachingTip
  };
}

function confirmRepair(alertId) {
  const alert = store.alerts.find((a) => a.id === alertId);
  if (!alert) {
    throw new Error("Alert not found");
  }

  securityAgent.checkAgentAction({ type: "CONFIRM_REPAIR", alertId });

  // 1. warranty check
  const warrantyInfo = inventoryAgent.checkWarranty(alert.vehicleId, alert);

  // 2. reserve parts
  const inventoryResult = inventoryAgent.reserveParts(alert);

  // 3. schedule service
  const booking = schedulingAgent.bookSlot(alert);
  store.bookings.push(booking);

  // update alert status
  alert.status = "CONFIRMED";
  alert.confirmedAt = new Date().toISOString();

  return {
    alert,
    booking,
    warrantyInfo,
    inventoryResult
  };
}

module.exports = {
  processTelemetry,
  confirmRepair
};