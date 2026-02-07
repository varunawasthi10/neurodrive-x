// src/agents/customerAgent.js

const { v4: uuidv4 } = require("uuid");

function createAlert(vehicleId, diag, costing, telemetry, coachingTip) {
  const id = uuidv4();

  return {
    id,
    vehicleId,
    component: diag.component,
    probability: diag.probability,
    etaKm: diag.etaKm,
    costing,
    telemetrySnapshot: telemetry,
    coachingTip: coachingTip || null,
    status: "PENDING_CUSTOMER_CONFIRMATION",
    createdAt: new Date().toISOString(),
    message: `Potential ${diag.component.replace('_', ' ')} failure predicted. Estimated cost: ₹${costing.total}.`
  };
}

module.exports = { createAlert };