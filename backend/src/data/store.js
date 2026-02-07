// src/data/store.js

const alerts = [];     // predicted failures awaiting customer approval
const bookings = [];   // confirmed service bookings
const vehicles = [];   // simple vehicle registry

// very simple inventory for demo
const inventory = {
  brake_pads: 10,
  battery: 5,
  clutch_kit: 3
};

const rcaPatterns = []; // stores failure patterns for RCA/CAPA

module.exports = {
  alerts,
  bookings,
  vehicles,
  inventory,
  rcaPatterns
};