// src/agents/schedulingAgent.js

const { v4: uuidv4 } = require("uuid");

function bookSlot(alert) {
  // in real life: check service center load + user preferences
  const bookingId = uuidv4();

  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  tomorrow.setHours(10, 30, 0, 0); // 10:30 AM tomorrow

  return {
    id: bookingId,
    alertId: alert.id,
    vehicleId: alert.vehicleId,
    serviceCenter: "Falcons Service Hub - Sector 21",
    scheduledAt: tomorrow.toISOString(),
    status: "BOOKED"
  };
}

module.exports = { bookSlot };