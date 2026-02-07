// src/agents/dataAnalysisAgent.js

function analyze(telemetry) {
  const {
    brakeWear = 0,
    harshBrakingEvents = 0,
    mileage = 0,
    engineTemp = 90,
    avgSpeed = 40,
    batteryHealth = null,
    clutchWear = null
  } = telemetry;

  const brakingScore = harshBrakingEvents * 2 + brakeWear * 0.5;

  return {
    // keep original raw values
    ...telemetry,

    brakeWear,
    harshBrakingEvents,
    mileage,
    engineTemp,
    avgSpeed,
    batteryHealth,
    clutchWear,

    brakingScore,
    isHighMileage: mileage >= 40000,
    isOverheated: engineTemp >= 110,
    isAggressiveDriver: harshBrakingEvents >= 20 || avgSpeed >= 90
  };
}

module.exports = { analyze };