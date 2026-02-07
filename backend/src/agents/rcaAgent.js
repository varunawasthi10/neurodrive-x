// src/agents/rcaAgent.js

const store = require("../data/store");

function recordFailurePattern(vehicleId, diag) {
  if (!diag.component) return;

  store.rcaPatterns.push({
    vehicleId,
    component: diag.component,
    probability: diag.probability,
    timestamp: new Date().toISOString()
  });
}

module.exports = { recordFailurePattern };