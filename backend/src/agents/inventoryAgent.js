// src/agents/inventoryAgent.js

const store = require("../data/store");

function reserveParts(alert) {
  const partKey = alert.component;
  if (!partKey) {
    return { success: false, reason: "No component" };
  }

  if (store.inventory[partKey] && store.inventory[partKey] > 0) {
    store.inventory[partKey] -= 1;
    return { success: true, reservedFrom: "local", remainingStock: store.inventory[partKey] };
  } else {
    // simulate auto-order
    store.inventory[partKey] = 2;
    store.inventory[partKey] -= 1;
    return { success: true, reservedFrom: "auto-ordered", remainingStock: store.inventory[partKey] };
  }
}

function checkWarranty(vehicleId, alert) {
  // super simple rule for demo
  // if mileage < 50,000 km → under warranty
  const mileage = alert.telemetrySnapshot?.mileage || 0;
  const isUnderWarranty = mileage < 50000;

  return {
    isUnderWarranty,
    message: isUnderWarranty
      ? "This repair is covered under warranty."
      : "This repair is not under warranty."
  };
}

module.exports = { reserveParts, checkWarranty };