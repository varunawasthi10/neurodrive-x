// src/agents/costingAgent.js

const PART_COST = {
  brake_pads: 1800,
  battery: 4500,
  cooling_system: 3500
};

const LABOUR_COST = {
  brake_pads: 1000,
  battery: 800,
  cooling_system: 1500
};

function estimate(diag) {
  const partCost = PART_COST[diag.component] || 2000;
  const labourCost = LABOUR_COST[diag.component] || 1000;

  return {
    currency: "INR",
    partCost,
    labourCost,
    total: partCost + labourCost,
    message: `Estimated cost for ${diag.component.replace('_', ' ')}: ₹${partCost + labourCost}`
  };
}

module.exports = { estimate };