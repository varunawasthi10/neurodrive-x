// src/agents/diagnosisAgent.js

function predictFailure(features) {
  /**
   * Priority-based checks
   * Higher severity issues checked first
   */

  // 🛑 1. Brake Failure
  if (features.brakeWear >= 75) {
    return {
      shouldAlert: true,
      component: "brake_pads",
      probability: 0.9,
      etaKm: 300
    };
  }

  // 🔥 2. Engine Overheating
  if (features.engineTemp >= 110) {
    return {
      shouldAlert: true,
      component: "engine_overheating",
      probability: 0.85,
      etaKm: 150
    };
  }

  // 🔋 3. Battery Degradation
  if (
    features.batteryHealth !== undefined &&
    features.batteryHealth !== null &&
    features.batteryHealth <= 30
  ) {
    return {
      shouldAlert: true,
      component: "battery",
      probability: 0.8,
      etaKm: 500
    };
  }

  // ⚙️ 4. Clutch / Transmission Wear
  if (
    features.clutchWear !== undefined &&
    features.clutchWear !== null &&
    features.clutchWear >= 80
  ) {
    return {
      shouldAlert: true,
      component: "clutch",
      probability: 0.75,
      etaKm: 400
    };
  }

  // 🚗 5. Aggressive Driving Pattern
  if (
    features.harshBrakingEvents >= 20 ||
    features.avgSpeed >= 90
  ) {
    return {
      shouldAlert: true,
      component: "driving_behavior",
      probability: 0.7,
      etaKm: 600
    };
  }

  // 👍 No failure detected
  return {
    shouldAlert: false,
    component: null,
    probability: 0,
    etaKm: null
  };
}

module.exports = { predictFailure };