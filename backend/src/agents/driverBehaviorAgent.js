// src/agents/driverBehaviorAgent.js
// Generate context-aware coaching tips using analyzed features and diagnosis

function generateCoaching(features, diag = {}) {
  // defensive defaults
  const {
    brakingScore = 0,
    harshBrakingEvents = 0,
    avgSpeed = 0,
    mileage = 0,
    batteryHealth = null,
    clutchWear = null,
    engineTemp = 0,
    isHighMileage = false,
    isOverheated = false,
    isAggressiveDriver = false
  } = features || {};

  const comp = diag.component || null;
  const tips = [];

  // Component-specific tips (higher priority)
  if (comp === "brake_pads") {
    // Brakes: emphasize smooth braking, inspection intervals, pad replacement cadence
    if (brakingScore > 50 || harshBrakingEvents > 10 || brakingScore > 30) {
      tips.push(
        "High brake stress detected. Practice earlier braking and maintain a safe following distance — this can extend pad life significantly."
      );
    } else {
      tips.push("Brake health seems marginal — consider an inspection at the next service to avoid sudden wear.");
    }
    if (isHighMileage) {
      tips.push("Vehicle has high mileage — check rotor condition and brake fluid during the next service.");
    }
    return tips.join(" ");
  }

  if (comp === "engine_overheating") {
    // Engine: cooling system, coolant flush, fan and thermostat checks
    tips.push(
      "Engine temperature frequently high. Reduce aggressive acceleration, verify coolant level, and inspect radiator hoses, thermostat and fan operation."
    );
    if (isHighMileage) {
      tips.push("At high mileage, cooling system components wear faster — prioritize a cooling-system inspection.");
    }
    return tips.join(" ");
  }

  if (comp === "battery") {
    // Battery: charge cycles, replace battery if health low, check alternator
    if (batteryHealth !== null) {
      if (batteryHealth <= 20) {
        tips.push(
          "Battery health is low — replace the battery soon to avoid no-start conditions. Check alternator charging as well."
        );
      } else if (batteryHealth <= 40) {
        tips.push("Battery health is degraded. Consider battery replacement within the next service interval.");
      } else {
        tips.push("Battery shows moderate wear — monitor voltage and replace when below recommended thresholds.");
      }
    } else {
      tips.push("Battery health data missing — measure battery voltage and health at the next service.");
    }
    if (isHighMileage) {
      tips.push("Higher mileage vehicles benefit from a battery and charging-system check before long trips.");
    }
    return tips.join(" ");
  }

  if (comp === "clutch") {
    // Clutch: driving habits, slipping, heavy load driving
    if (clutchWear !== null && clutchWear >= 80) {
      tips.push(
        "High clutch wear detected. Avoid riding the clutch, use lower revs when starting in gear, and schedule a transmission/clutch inspection."
      );
    } else {
      tips.push(
        "Clutch wear approaching service limits — avoid excessive slipping and heavy-load launch maneuvers."
      );
    }
    if (mileage > 50000) {
      tips.push("Consider a transmission fluid check and clutch adjustment (if applicable).");
    }
    return tips.join(" ");
  }

  if (comp === "driving_behavior") {
    // Aggressive driving: advice about smooth acceleration, speed control
    const behaviorTips = [];
    if (harshBrakingEvents >= 20) {
      behaviorTips.push(
        "Frequent harsh braking detected — maintain greater following distance and anticipate stops to brake gently."
      );
    }
    if (avgSpeed >= 90) {
      behaviorTips.push("High average speed detected — reducing cruising speed can improve safety and component life.");
    }
    if (behaviorTips.length === 0) {
      behaviorTips.push("Your driving pattern is OK, but small changes to braking/acceleration can improve component longevity.");
    }
    return behaviorTips.join(" ");
  }

  // If no specific component predicted, give general driving tips
  // Tailor to feature signals if available
  if (isOverheated) {
    tips.push(
      "Engine runs hot occasionally — avoid heavy load in hot weather and check cooling system soon."
    );
  }
  if (isAggressiveDriver || brakingScore > 30) {
    tips.push(
      "Moderate aggressive driving patterns detected — smoother acceleration and braking will reduce wear across multiple components."
    );
  }
  if (isHighMileage) {
    tips.push(
      "High mileage vehicle—recommended a comprehensive health check every 10k–20k km to avoid surprise failures."
    );
  }

  if (tips.length === 0) {
    // default positive feedback
    tips.push("Driving behavior is healthy. Keep maintaining smooth acceleration and braking.");
  }

  return tips.join(" ");
}

module.exports = { generateCoaching };