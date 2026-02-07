// src/agents/securityAgent.js

function checkAgentAction(action) {
  // For now just log; you could add rules here
  console.log("[UEBA] Checking action:", action.type, "payload:", action);
  // could add anomaly detection, role-based checks, etc.
}

module.exports = { checkAgentAction };