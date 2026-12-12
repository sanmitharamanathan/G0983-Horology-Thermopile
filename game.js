(() => {
  "use strict";

  const canvas = document.querySelector("#gameCanvas");
  const ctx = canvas.getContext("2d");
  const wrap = document.querySelector(".canvas-wrap");
  const overlay = document.querySelector("#gameOverlay");
  const screens = [...document.querySelectorAll(".view-screen")];
  const homeScreen = document.querySelector("#homeScreen");
  const restartScreen = document.querySelector("#restartScreen");
  const tutorialBanner = document.querySelector("#tutorialBanner");
  const tutorialStepLabel = document.querySelector("#tutorialStepLabel");
  const tutorialText = document.querySelector("#tutorialText");
  const overlayEyebrow = document.querySelector("#overlayEyebrow");
  const overlayTitle = document.querySelector("#overlayTitle");
  const overlayCopy = document.querySelector("#overlayCopy");
  const overlayStateMark = document.querySelector("#overlayStateMark");
  const primaryAction = document.querySelector("#primaryAction");
  const returnMenuButton = document.querySelector("#returnMenuButton");
  const pauseRestartButton = document.querySelector("#pauseRestartButton");
  const cancelRestartButton = document.querySelector("#cancelRestartButton");
  const confirmRestartButton = document.querySelector("#confirmRestartButton");
  const pauseButton = document.querySelector("#pauseButton");
  const touchInteractButton = document.querySelector("#touchInteractButton");
  const gravityIndicator = document.querySelector("#gravityIndicator");
  const gravityArrow = document.querySelector("#gravityArrow");
  const gravityDirectionLabel = document.querySelector("#gravityDirectionLabel");
  const gravityActionCountLabel = document.querySelector("#gravityActionCount");
  const gravityWarning = document.querySelector("#gravityWarning");
  const emergencyIndicator = document.querySelector("#emergencyIndicator");
  const emergencyTimeLabel = document.querySelector("#emergencyTime");
  const emergencyEnergyLabel = document.querySelector("#emergencyEnergy");
  const emergencyEnergyFill = document.querySelector("#emergencyEnergyFill");
  const statusText = document.querySelector("#statusText");
  const announcements = document.querySelector("#announcements");
  const reducedMotionToggle = document.querySelector("#reducedMotionToggle");
  const highContrastToggle = document.querySelector("#highContrastToggle");
  const ambienceToggle = document.querySelector("#ambienceToggle");
  const soundEffectsToggle = document.querySelector("#soundEffectsToggle");
  const soundVolumeSlider = document.querySelector("#soundVolume");
  const soundVolumeValue = document.querySelector("#soundVolumeValue");
  const progressStatus = document.querySelector("#progressStatus");

  const PROGRESS_STORAGE_KEY = "g0983-horology-thermopile-progress-v1";
  const AUDIO_SETTINGS_STORAGE_KEY = "g0983-horology-thermopile-audio-v1";
  const LEVELS = [
    { roman: "I", name: "The First Spark", nodeEnergy: 1, duration: 120, hazardInterval: Infinity, maxHazardSpeed: 0, maxHazards: 0, tutorial: true, fixedEmbers: true, rotateGears: false, gravityRotation: false },
    { roman: "II", name: "Gravity Shift", nodeCount: 3, nodeLayout: [{ x: 0.18, y: 0.52 }, { x: 0.50, y: 0.66 }, { x: 0.82, y: 0.52 }], nodeEnergy: 2, duration: 105, hazardInterval: 4.2, maxHazardSpeed: 68, maxHazards: 2, initialEmbers: 4, maxEmbers: 6, tutorial: false, fixedEmbers: false, rotateGears: true, gravityRotation: true, expandedLayout: true, slippingCoils: true },
    { roman: "III", name: "The Thermal Circuit", nodeCount: 3, nodeLayout: [{ x: 0.19, y: 0.33 }, { x: 0.81, y: 0.33 }, { x: 0.50, y: 0.70 }], nodeEnergy: 2, duration: 95, hazardInterval: 3.2, maxHazardSpeed: 80, maxHazards: 3, initialEmbers: 4, maxEmbers: 6, tutorial: false, fixedEmbers: false, rotateGears: true, gravityRotation: false, thermalCircuit: true },
    { roman: "IV", name: "The Slipping Mainspring", nodeCount: 3, nodeLayout: [{ x: 0.18, y: 0.52 }, { x: 0.50, y: 0.66 }, { x: 0.82, y: 0.52 }], nodeEnergy: 2, duration: 80, hazardInterval: 2.6, maxHazardSpeed: 90, maxHazards: 4, initialEmbers: 4, maxEmbers: 5, emberBudget: 7, emergencyEnergyStart: 60, emergencyEnergyMax: 100, emergencyEnergyDrain: 1, emergencyEnergyPerEmber: 18, tutorial: false, fixedEmbers: false, rotateGears: true, gravityRotation: true, slippingCoils: true, advancedMainspring: true, expandedLayout: true, coilTrackRatios: [0.29, 0.50, 0.71], coilRadius: 17, coilInitialDelay: 5, coilWarningDuration: 2.6, coilSlipDuration: 2.5, coilRestDuration: 2, doorLayout: [{ id: "I", xRatio: 0.2, requirements: { A: 2, B: 1 }, energyCost: 8 }, { id: "II", xRatio: 0.5, requirements: { A: 2, B: 2, C: 1 }, energyCost: 12 }, { id: "III", xRatio: 0.8, requirements: { A: 2, B: 2, C: 2 }, energyCost: 16 }] },
    { roman: "V", name: "The Final Escapement", nodeCount: 4, nodeLayout: [{ x: 0.18, y: 0.31 }, { x: 0.82, y: 0.31 }, { x: 0.18, y: 0.72 }, { x: 0.82, y: 0.72 }], nodeEnergy: 4, duration: 70, hazardInterval: 2.1, maxHazardSpeed: 98, maxHazards: 5, initialEmbers: 6, maxEmbers: 8, emberBudget: 24, emergencyEnergyStart: 60, emergencyEnergyMax: 100, emergencyEnergyDrain: 0.9, emergencyEnergyPerEmber: 10, tutorial: false, fixedEmbers: false, rotateGears: true, gravityRotation: true, slippingCoils: true, advancedMainspring: true, thermalCircuit: true, finalEscapement: true, masterEscapementEnergyCost: 12, coilTrackRatios: [0.21, 0.40, 0.60, 0.79], coilRadius: 16, coilInitialDelay: 3.8, coilWarningDuration: 2.2, coilSlipDuration: 2.2, coilRestDuration: 1.5, doorLayout: [{ id: "I", xRatio: 0.17, requirements: { A: 4, B: 2 }, energyCost: 6 }, { id: "II", xRatio: 0.50, requirements: { A: 4, B: 4, C: 3 }, energyCost: 10 }, { id: "III", xRatio: 0.83, requirements: { A: 4, B: 4, C: 4, D: 4 }, energyCost: 14 }] },
  ];
  const HEAT_CAPACITY = 4;
  const GRAVITY_ACTIONS_PER_TURN = 5;
  const GRAVITY_ROTATION_DURATION = 0.45;
  const GRAVITY_ACCELERATION = 520;
  const OBJECT_GRAVITY_ACCELERATION = 340;
  const COIL_INITIAL_DELAY = 6.5;
  const COIL_WARNING_DURATION = 2.2;
  const COIL_SLIP_DURATION = 2.7;
  const COIL_REST_DURATION = 3.1;
  const CIRCUIT_FLOW_RATE = 0.72;
  const CIRCUIT_LEAK_FRACTION = 0.28;
  const DOOR_OPEN_ANIMATION_DURATION = 1.1;
  const DOOR_OPEN_RESERVE_BUFFER = 0.1;
  const THERMAL_NODE_SEQUENCE = ["A", "B", "C"];
  const FINAL_ESCAPEMENT_NODE_SEQUENCE = ["A", "B", "C", "D"];
  const MASTER_ESCAPEMENT_ACTIVATION_DURATION = 1.6;
  const MASTER_ESCAPEMENT_RESERVE_BUFFER = 0.1;
  const GRAVITY_DIRECTIONS = [
    { name: "DOWN", x: 0, y: 1 },
    { name: "LEFT", x: -1, y: 0 },
    { name: "UP", x: 0, y: -1 },
    { name: "RIGHT", x: 1, y: 0 },
  ];
  const keys = new Set();
  const heldPointers = new Map();
  const gears = Array.from({ length: 7 }, (_, index) => ({
    angle: index * 0.9,
    radius: 8 + (index % 3) * 2,
    speed: (index % 2 ? -1 : 1) * (0.25 + (index % 3) * 0.07),
    orbit: 22 + (index % 3) * 11,
  }));
  const particles = Array.from({ length: 48 }, (_, index) => ({
    x: (index * 137.5) % 1000,
    y: (index * 79.3) % 700,
    size: 0.5 + (index % 3) * 0.45,
    phase: index * 1.7,
  }));
  const ambientEmbers = Array.from({ length: 12 }, (_, index) => ({
    x: (index * 173 + 37) % 1000,
    y: (index * 229 + 53) % 1000,
    phase: index * 2.23,
    size: 1.2 + (index % 3) * 0.55,
  }));
  const obstacleLayout = Array.from({ length: 5 }, (_, index) => ({
    angle: -Math.PI / 2 + index * Math.PI * 2 / 5,
    radius: [16, 15, 18, 16, 17][index],
    teeth: [10, 8, 10, 8, 10][index],
    rotation: index * 0.31,
    speed: (index % 2 ? -1 : 1) * (0.18 + index * 0.025),
  }));
  const expandedObstacleLayout = [
    { x: 0.50, y: 0.20, radius: 20, teeth: 12, rotation: 0.1, speed: 0.16 },
    { x: 0.25, y: 0.27, radius: 16, teeth: 9, rotation: 0.3, speed: -0.21 },
    { x: 0.75, y: 0.27, radius: 16, teeth: 9, rotation: 0.6, speed: 0.21 },
    { x: 0.34, y: 0.39, radius: 18, teeth: 10, rotation: 0.9, speed: -0.24 },
    { x: 0.66, y: 0.39, radius: 18, teeth: 10, rotation: 1.2, speed: 0.24 },
    { x: 0.25, y: 0.78, radius: 16, teeth: 9, rotation: 1.5, speed: -0.2 },
    { x: 0.75, y: 0.78, radius: 16, teeth: 9, rotation: 1.8, speed: 0.2 },
    { x: 0.50, y: 0.82, radius: 20, teeth: 12, rotation: 2.1, speed: -0.16 },
  ];
  const finalEscapementObstacleLayout = [
    { x: 0.50, y: 0.18, radius: 18, teeth: 12, rotation: 0.1, speed: 0.19 },
    { x: 0.31, y: 0.42, radius: 16, teeth: 10, rotation: 0.4, speed: -0.23 },
    { x: 0.69, y: 0.42, radius: 16, teeth: 10, rotation: 0.8, speed: 0.23 },
    { x: 0.31, y: 0.63, radius: 17, teeth: 11, rotation: 1.2, speed: -0.2 },
    { x: 0.69, y: 0.63, radius: 17, teeth: 11, rotation: 1.6, speed: 0.2 },
    { x: 0.50, y: 0.83, radius: 18, teeth: 12, rotation: 2.0, speed: -0.18 },
  ];
  const thermalCircuitObstacleLayout = [
    { x: 0.50, y: 0.52, radius: 23, teeth: 12, rotation: 0.1, speed: 0.16 },
    { x: 0.36, y: 0.45, radius: 15, teeth: 9, rotation: 0.3, speed: -0.21 },
    { x: 0.64, y: 0.45, radius: 15, teeth: 9, rotation: 0.6, speed: 0.21 },
    { x: 0.19, y: 0.53, radius: 14, teeth: 8, rotation: 0.9, speed: -0.24 },
    { x: 0.81, y: 0.53, radius: 14, teeth: 8, rotation: 1.2, speed: 0.24 },
    { x: 0.38, y: 0.84, radius: 14, teeth: 10, rotation: 1.5, speed: -0.2 },
  ];
  const thermalCircuitRoutes = [
    {
      from: "A",
      to: "B",
      points: [{ x: 0.19, y: 0.33 }, { x: 0.35, y: 0.33 }, { x: 0.50, y: 0.33 }, { x: 0.65, y: 0.33 }, { x: 0.81, y: 0.33 }],
      junctions: [{ x: 0.35, y: 0.33 }, { x: 0.50, y: 0.33 }, { x: 0.65, y: 0.33 }],
      blockedAt: { x: 0.50, y: 0.33 },
      switchId: "A-B",
    },
    {
      from: "B",
      to: "C",
      points: [{ x: 0.81, y: 0.33 }, { x: 0.81, y: 0.48 }, { x: 0.74, y: 0.48 }, { x: 0.68, y: 0.48 }, { x: 0.59, y: 0.59 }, { x: 0.50, y: 0.70 }],
      junctions: [{ x: 0.81, y: 0.48 }, { x: 0.74, y: 0.48 }, { x: 0.68, y: 0.48 }],
      blockedAt: { x: 0.74, y: 0.48 },
      switchId: "B-C",
    },
    {
      from: "C",
      to: "A",
      points: [{ x: 0.50, y: 0.70 }, { x: 0.35, y: 0.70 }, { x: 0.19, y: 0.56 }, { x: 0.19, y: 0.33 }],
      junctions: [{ x: 0.35, y: 0.70 }, { x: 0.19, y: 0.56 }],
      damaged: true,
      breakSegment: 1,
    },
  ];
  const finalThermalCircuitRoutes = [
    {
      from: "A",
      to: "B",
      points: [{ x: 0.18, y: 0.31 }, { x: 0.34, y: 0.31 }, { x: 0.50, y: 0.31 }, { x: 0.66, y: 0.31 }, { x: 0.82, y: 0.31 }],
      junctions: [{ x: 0.34, y: 0.31 }, { x: 0.50, y: 0.31 }, { x: 0.66, y: 0.31 }],
      blockedAt: { x: 0.50, y: 0.31 },
      switchId: "A-B",
    },
    {
      from: "B",
      to: "C",
      points: [{ x: 0.82, y: 0.31 }, { x: 0.90, y: 0.37 }, { x: 0.90, y: 0.55 }, { x: 0.78, y: 0.66 }, { x: 0.50, y: 0.66 }, { x: 0.30, y: 0.66 }, { x: 0.18, y: 0.72 }],
      junctions: [{ x: 0.90, y: 0.37 }, { x: 0.90, y: 0.55 }, { x: 0.78, y: 0.66 }, { x: 0.50, y: 0.66 }, { x: 0.30, y: 0.66 }],
      blockedAt: { x: 0.90, y: 0.47 },
      switchId: "B-C",
      damaged: true,
      breakSegment: 4,
    },
    {
      from: "C",
      to: "D",
      points: [{ x: 0.18, y: 0.72 }, { x: 0.34, y: 0.72 }, { x: 0.50, y: 0.72 }, { x: 0.66, y: 0.72 }, { x: 0.82, y: 0.72 }],
      junctions: [{ x: 0.34, y: 0.72 }, { x: 0.50, y: 0.72 }, { x: 0.66, y: 0.72 }],
      blockedAt: { x: 0.50, y: 0.72 },
      switchId: "C-D",
    },
  ];
  const thermalCircuitSwitchLayout = [
    { id: "A-B", xRatio: 0.50, yRatio: 0.33, radius: 12, initialDirection: 1, requiredDirection: 1 },
    { id: "B-C", xRatio: 0.74, yRatio: 0.48, radius: 12, initialDirection: -1, requiredDirection: 1 },
  ];
  const finalThermalCircuitSwitchLayout = [
    { id: "A-B", xRatio: 0.50, yRatio: 0.31, radius: 12, initialDirection: 1, requiredDirection: 1 },
    { id: "B-C", xRatio: 0.90, yRatio: 0.47, radius: 12, initialDirection: -1, requiredDirection: 1 },
    { id: "C-D", xRatio: 0.50, yRatio: 0.72, radius: 12, initialDirection: -1, requiredDirection: 1 },
  ];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let state = "menu";
  let activeLevelIndex = 0;
  let completedLevels = new Set();
  let gravityDirectionIndex = 0;
  let gravityActions = 0;
  let gravityQuarterTurns = 0;
  let gravityTransitionFrom = 0;
  let gravityTransitionTo = 0;
  let gravityTransitionElapsed = GRAVITY_ROTATION_DURATION;
  let player = {
    x: 0,
    y: 0,
    radius: 18,
    speed: 220,
    velocityX: 0,
    velocityY: 0,
    facingX: 0,
    facingY: -1,
    animationTime: 0,
    movementBlend: 0,
    moving: false,
    invulnerable: 0,
  };
  let obstacles = [];
  let coolingEmbers = [];
  let nodes = [];
  let circuitSwitches = [];
  let storedHeat = 0;
  let totalHeatCollected = 0;
  let emergencyEnergy = 0;
  let emberSpawnCount = 0;
  let lossReason = null;
  let thermalHeatLeaked = 0;
  let circuitSequenceProgress = 0;
  let circuitSequenceError = 0;
  let circuitRequirementReminderShown = false;
  let auxiliaryDoorOpen = false;
  let doorOpeningElapsed = 0;
  let mechanicalDoors = [];
  let activeMechanicalDoorIndex = 0;
  let masterEscapementActivated = false;
  let masterEscapementActivationElapsed = 0;
  let hazards = [];
  let mainspringCoils = [];
  let coilState = "inactive";
  let coilTimer = 0;
  let activeCoilIndex = 0;
  let coilDirection = 1;
  let coilSlipElapsed = 0;
  let coilStartX = 0;
  let coilEndX = 0;
  let coilPasses = 0;
  let health = 3;
  let elapsed = 0;
  let emberParticles = [];
  let emberClock = 0;
  let hazardClock = 0;
  let nextGearSoundAt = Infinity;
  let lastFrame = 0;
  let gameTime = 0;
  let ambientTime = 0;
  let nextAmbienceTickAt = 0;
  let overlayAction = "resume";
  let overlayNextLevelIndex = null;
  let reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  let highContrast = false;
  let soundEffectsEnabled = true;
  let mechanicalAmbienceEnabled = true;
  let soundVolume = 0.35;
  let audioPaused = false;
  let mechanicalAudioContext = null;
  let masterAudioGain = null;
  let ambienceAudioGain = null;
  let gravityWarningSoundActive = false;

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const rand = (min, max) => min + Math.random() * (max - min);
  const currentLevel = () => LEVELS[activeLevelIndex];
  const activeThermalNodeSequence = () => currentLevel().finalEscapement
    ? FINAL_ESCAPEMENT_NODE_SEQUENCE
    : THERMAL_NODE_SEQUENCE;
  const activeThermalCircuitRoutes = () => currentLevel().finalEscapement
    ? finalThermalCircuitRoutes
    : thermalCircuitRoutes;
  const activeThermalCircuitSwitchLayout = () => currentLevel().finalEscapement
    ? finalThermalCircuitSwitchLayout
    : thermalCircuitSwitchLayout;

  function updateEmergencyIndicator() {
    const level = currentLevel();
    const active = Boolean(level.emergencyEnergyDrain) && state !== "menu";
    emergencyIndicator.hidden = !active;
    if (!active) return;

    const remainingTime = Math.max(0, Math.ceil(level.duration - elapsed));
    const remainingEnergy = Math.max(0, Math.ceil(emergencyEnergy));
    const timeText = `${remainingTime}s`;
    const energyText = `${remainingEnergy}%`;
    if (emergencyTimeLabel.textContent !== timeText) emergencyTimeLabel.textContent = timeText;
    if (emergencyEnergyLabel.textContent !== energyText) emergencyEnergyLabel.textContent = energyText;
    const energyWidth = `${clamp(emergencyEnergy / level.emergencyEnergyMax * 100, 0, 100)}%`;
    if (emergencyEnergyFill.style.width !== energyWidth) emergencyEnergyFill.style.width = energyWidth;
    emergencyIndicator.classList.toggle("is-critical", remainingTime <= 10 || remainingEnergy <= 15);
    const label = `Emergency status: ${remainingTime} seconds and ${remainingEnergy}% thermal energy remaining.`;
    if (emergencyIndicator.getAttribute("aria-label") !== label) {
      emergencyIndicator.setAttribute("aria-label", label);
    }
  }

  function getMechanicalAudioContext() {
    if (!soundEffectsEnabled && !mechanicalAmbienceEnabled) return null;
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return null;
    if (!mechanicalAudioContext) {
      try {
        mechanicalAudioContext = new AudioContextConstructor();
      } catch (error) {
        console.warn("Mechanical audio could not be initialized.", error);
        return null;
      }
    }
    if (!masterAudioGain) {
      masterAudioGain = mechanicalAudioContext.createGain();
      masterAudioGain.gain.value = soundVolume;
      masterAudioGain.connect(mechanicalAudioContext.destination);

      ambienceAudioGain = mechanicalAudioContext.createGain();
      ambienceAudioGain.gain.value = mechanicalAmbienceEnabled ? 0.16 : 0;
      ambienceAudioGain.connect(masterAudioGain);

      const lowDrone = mechanicalAudioContext.createOscillator();
      const highDrone = mechanicalAudioContext.createOscillator();
      const lowDroneGain = mechanicalAudioContext.createGain();
      const highDroneGain = mechanicalAudioContext.createGain();
      const droneBus = mechanicalAudioContext.createGain();
      lowDrone.type = "sine";
      lowDrone.frequency.value = 54.5;
      highDrone.type = "triangle";
      highDrone.frequency.value = 81.7;
      lowDroneGain.gain.value = 0.42;
      highDroneGain.gain.value = 0.12;
      droneBus.gain.value = 0.8;
      lowDrone.connect(lowDroneGain);
      highDrone.connect(highDroneGain);
      lowDroneGain.connect(droneBus);
      highDroneGain.connect(droneBus);
      droneBus.connect(ambienceAudioGain);
      lowDrone.start();
      highDrone.start();

      const slowPulse = mechanicalAudioContext.createOscillator();
      const slowPulseDepth = mechanicalAudioContext.createGain();
      slowPulse.frequency.value = 0.13;
      slowPulseDepth.gain.value = 0.08;
      slowPulse.connect(slowPulseDepth);
      slowPulseDepth.connect(droneBus.gain);
      slowPulse.start();
      nextAmbienceTickAt = mechanicalAudioContext.currentTime + 0.6;
    }
    updateAudioMix();
    if (mechanicalAudioContext.state === "suspended") {
      mechanicalAudioContext.resume().catch((error) => {
        console.warn("Mechanical audio could not be resumed.", error);
      });
    }
    return mechanicalAudioContext;
  }

  function updateAudioMix() {
    if (!mechanicalAudioContext || !masterAudioGain || !ambienceAudioGain) return;
    const now = mechanicalAudioContext.currentTime;
    masterAudioGain.gain.setTargetAtTime(soundVolume, now, 0.04);
    ambienceAudioGain.gain.setTargetAtTime(
      mechanicalAmbienceEnabled ? (audioPaused ? 0.06 : 0.16) : 0,
      now,
      0.12,
    );
  }

  function setAudioPaused(paused) {
    audioPaused = paused;
    updateAudioMix();
  }

  function updateAmbienceTick() {
    if (
      !mechanicalAmbienceEnabled
      || !mechanicalAudioContext
      || mechanicalAudioContext.state !== "running"
      || !ambienceAudioGain
      || mechanicalAudioContext.currentTime < nextAmbienceTickAt
    ) return;
    const now = mechanicalAudioContext.currentTime;
    const oscillator = mechanicalAudioContext.createOscillator();
    const gain = mechanicalAudioContext.createGain();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(1580, now);
    oscillator.frequency.exponentialRampToValueAtTime(680, now + 0.055);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.025, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    oscillator.connect(gain);
    gain.connect(ambienceAudioGain);
    oscillator.start(now);
    oscillator.stop(now + 0.06);
    nextAmbienceTickAt = now + 1.15;
  }

  function playGameSound(kind) {
    if (!soundEffectsEnabled) return;
    const sounds = {
      collect: [
        { type: "sine", start: 670, end: 930, duration: 0.14, volume: 0.055 },
        { type: "triangle", start: 980, end: 1260, duration: 0.2, volume: 0.035, delay: 0.045 },
      ],
      gear: [
        { type: "square", start: 146, end: 102, duration: 0.09, volume: 0.018 },
        { type: "triangle", start: 78, end: 64, duration: 0.12, volume: 0.014, delay: 0.035 },
      ],
      door: [
        { type: "sawtooth", start: 92, end: 176, duration: 0.52, volume: 0.042 },
        { type: "square", start: 228, end: 138, duration: 0.22, volume: 0.022, delay: 0.16 },
        { type: "triangle", start: 420, end: 560, duration: 0.3, volume: 0.018, delay: 0.38 },
      ],
      "gravity-warning": [
        { type: "square", start: 880, end: 720, duration: 0.09, volume: 0.028 },
        { type: "square", start: 740, end: 580, duration: 0.12, volume: 0.033, delay: 0.13 },
      ],
      shift: [{ type: "triangle", start: 220, end: 440, duration: 0.24, volume: 0.045 }],
      pause: [{ type: "triangle", start: 390, end: 260, duration: 0.16, volume: 0.03 }],
      resume: [{ type: "triangle", start: 260, end: 390, duration: 0.18, volume: 0.03 }],
      win: [
        { type: "sine", start: 523, end: 523, duration: 0.3, volume: 0.045 },
        { type: "sine", start: 659, end: 659, duration: 0.3, volume: 0.045, delay: 0.12 },
        { type: "sine", start: 784, end: 1046, duration: 0.65, volume: 0.055, delay: 0.24 },
      ],
      lose: [
        { type: "triangle", start: 330, end: 220, duration: 0.35, volume: 0.04 },
        { type: "sine", start: 220, end: 110, duration: 0.62, volume: 0.045, delay: 0.22 },
      ],
    };
    const notes = sounds[kind];
    if (!notes) return;
    const audio = getMechanicalAudioContext();
    if (!audio || !masterAudioGain) return;
    const now = audio.currentTime;
    notes.forEach((note) => {
      const startAt = now + (note.delay || 0);
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = note.type;
      oscillator.frequency.setValueAtTime(note.start, startAt);
      if (note.end !== note.start) {
        oscillator.frequency.exponentialRampToValueAtTime(note.end, startAt + note.duration);
      }
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(note.volume, startAt + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + note.duration);
      oscillator.connect(gain);
      gain.connect(masterAudioGain);
      oscillator.start(startAt);
      oscillator.stop(startAt + note.duration);
    });
  }

  function playMainspringSound(kind) {
    if (!currentLevel().advancedMainspring || !soundEffectsEnabled) return;
    const sounds = {
      warning: { type: "square", start: 780, end: 560, duration: 0.16, volume: 0.025 },
      slip: { type: "sawtooth", start: 190, end: 72, duration: 0.34, volume: 0.04 },
      impact: { type: "triangle", start: 120, end: 48, duration: 0.2, volume: 0.055 },
    };
    const sound = sounds[kind];
    if (!sound) return;
    const audio = getMechanicalAudioContext();
    if (!audio) return;
    const now = audio.currentTime;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = sound.type;
    oscillator.frequency.setValueAtTime(sound.start, now);
    oscillator.frequency.exponentialRampToValueAtTime(sound.end, now + sound.duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(sound.volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + sound.duration);
    oscillator.connect(gain);
    gain.connect(masterAudioGain);
    oscillator.start(now);
    oscillator.stop(now + sound.duration);
  }

  function currentGravityAngle() {
    const progress = Math.min(1, gravityTransitionElapsed / GRAVITY_ROTATION_DURATION);
    const easedProgress = progress * progress * (3 - 2 * progress);
    return gravityTransitionFrom + (gravityTransitionTo - gravityTransitionFrom) * easedProgress;
  }

  function currentGravityVector() {
    if (gravityTransitionElapsed >= GRAVITY_ROTATION_DURATION) {
      const direction = GRAVITY_DIRECTIONS[gravityDirectionIndex];
      return { x: direction.x, y: direction.y };
    }
    const angle = currentGravityAngle();
    return { x: -Math.sin(angle), y: Math.cos(angle) };
  }

  function updateGravityIndicator() {
    const visible = currentLevel().gravityRotation && state !== "menu" && state !== "won" && state !== "lost";
    const warning = visible && gravityActions === GRAVITY_ACTIONS_PER_TURN - 1;
    if (warning && !gravityWarningSoundActive && state === "running") playGameSound("gravity-warning");
    gravityWarningSoundActive = warning;
    gravityIndicator.hidden = !visible;
    gravityIndicator.classList.toggle("is-warning", warning);
    gravityWarning.hidden = !warning;
    gravityDirectionLabel.textContent = GRAVITY_DIRECTIONS[gravityDirectionIndex].name;
    gravityActionCountLabel.textContent = String(gravityActions);
    gravityArrow.style.setProperty("--gravity-angle", `${gravityQuarterTurns * 90}deg`);
    gravityIndicator.setAttribute(
      "aria-label",
      `Gravity points ${GRAVITY_DIRECTIONS[gravityDirectionIndex].name.toLowerCase()}. ${warning ? "Gravity shifts after the next action." : `${GRAVITY_ACTIONS_PER_TURN - gravityActions} player actions until the next turn.`}`,
    );
  }

  function advanceGravity() {
    gravityTransitionFrom = currentGravityAngle();
    gravityDirectionIndex = (gravityDirectionIndex + 1) % GRAVITY_DIRECTIONS.length;
    gravityQuarterTurns++;
    gravityTransitionTo = gravityQuarterTurns * Math.PI / 2;
    gravityTransitionElapsed = 0;
    gravityActions = 0;
    gravityWarningSoundActive = false;
    playGameSound("shift");
    announcements.textContent = `Gravity turned ${GRAVITY_DIRECTIONS[gravityDirectionIndex].name.toLowerCase()}.`;
    updateGravityIndicator();
  }

  function registerPlayerAction() {
    if (state !== "running" || !currentLevel().gravityRotation) return;
    gravityActions++;
    if (gravityActions >= GRAVITY_ACTIONS_PER_TURN) advanceGravity();
    else updateGravityIndicator();
  }

  function highestUnlockedLevel() {
    let index = 0;
    while (index < LEVELS.length - 1 && completedLevels.has(index)) index++;
    return index;
  }

  function loadProgress() {
    try {
      const saved = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (!saved) return new Set();

      const parsed = JSON.parse(saved);
      if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.completedLevels)) {
        progressStatus.textContent = "Saved progress was unreadable; Level I is unlocked.";
        return new Set();
      }

      const storedLevels = new Set(parsed.completedLevels.filter((index) =>
        Number.isInteger(index) && index >= 0 && index < LEVELS.length,
      ));
      let highestValidLevel = 0;
      while (highestValidLevel < LEVELS.length - 1 && storedLevels.has(highestValidLevel)) {
        highestValidLevel++;
      }
      const validLevels = new Set([...storedLevels].filter((index) => index <= highestValidLevel));
      if (validLevels.size !== storedLevels.size) {
        progressStatus.textContent = "Saved progress had an incomplete level sequence; later levels remain locked.";
      }
      return validLevels;
    } catch (error) {
      console.error("Unable to load saved level progress.", error);
      progressStatus.textContent = "Saved progress is unavailable; Level I is unlocked.";
      return new Set();
    }
  }

  function saveProgress() {
    try {
      const saved = {
        version: 1,
        completedLevels: [...completedLevels].sort((a, b) => a - b),
      };
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(saved));
      progressStatus.textContent = `${currentLevel().name} complete. Progress saved in this browser.`;
      return true;
    } catch (error) {
      console.error("Unable to save level progress.", error);
      progressStatus.textContent = "Progress could not be saved in this browser.";
      return false;
    }
  }

  function renderLevelCards() {
    const unlockedThrough = highestUnlockedLevel();
    document.querySelectorAll("[data-level]").forEach((card) => {
      const index = Number(card.dataset.level);
      const unlocked = index <= unlockedThrough;
      const completed = completedLevels.has(index);
      const status = card.querySelector("[data-level-status]");
      const actionLabel = card.querySelector(".level-enter-label");
      const actionIcon = card.querySelector(".level-enter [aria-hidden='true']");
      const statusText = completed ? "COMPLETED" : unlocked ? "UNLOCKED" : "LOCKED";

      card.classList.toggle("is-locked", !unlocked);
      card.classList.toggle("is-completed", completed);
      card.setAttribute("aria-disabled", String(!unlocked));
      card.setAttribute("aria-label", `Level ${LEVELS[index].roman}: ${LEVELS[index].name}, ${statusText.toLowerCase()}.`);
      status.textContent = statusText;
      actionLabel.textContent = !unlocked ? "LOCKED" : completed ? "REPLAY LEVEL" : "BEGIN EXPEDITION";
      actionIcon.textContent = !unlocked ? "⌑" : completed ? "↻" : "↗";
    });
  }

  function calculateLevelScore() {
    const timeBonus = Math.ceil(Math.max(0, currentLevel().duration - elapsed)) * 100;
    const healthBonus = health * 500;
    const heatLeakPenalty = currentLevel().thermalCircuit
      ? Math.ceil(thermalHeatLeaked * 250)
      : 0;
    return {
      timeBonus,
      healthBonus,
      heatLeakPenalty,
      total: Math.max(0, timeBonus + healthBonus - heatLeakPenalty),
    };
  }

  function recordLevelCompletion(score) {
    const previousUnlockedLevel = highestUnlockedLevel();
    completedLevels.add(activeLevelIndex);
    const unlockedThrough = highestUnlockedLevel();
    const nextLevelIndex = activeLevelIndex < LEVELS.length - 1
      && unlockedThrough > activeLevelIndex
      ? activeLevelIndex + 1
      : null;
    const nextLevel = nextLevelIndex === null ? null : LEVELS[nextLevelIndex];
    const saved = saveProgress();
    renderLevelCards();
    return {
      nextLevel,
      nextLevelIndex,
      nextLevelUnlocked: nextLevelIndex !== null && unlockedThrough > previousUnlockedLevel,
      saved,
      score,
    };
  }

  completedLevels = loadProgress();
  renderLevelCards();

  function arenaBounds() {
    return { left: 12, right: width - 12, top: 60, bottom: height - 10 };
  }

  function layoutNodes() {
    if (!nodes.length) return;
    if (currentLevel().tutorial) {
      nodes[0].x = width / 2 - 100;
      nodes[1].x = width / 2 + 100;
      nodes[0].y = height * 0.52;
      nodes[1].y = height * 0.52;
    } else if (currentLevel().nodeLayout) {
      nodes.forEach((node, index) => {
        node.x = width * currentLevel().nodeLayout[index].x;
        node.y = height * currentLevel().nodeLayout[index].y;
      });
    } else {
      nodes[0].x = width * 0.16;
      nodes[1].x = width * 0.84;
      nodes[0].y = height * 0.52;
      nodes[1].y = height * 0.52;
    }
  }

  function layoutMechanicalDoors() {
    mechanicalDoors.forEach((door) => {
      door.x = width * door.xRatio;
      door.y = arenaBounds().bottom - 18;
    });
  }

  function initializeMechanicalDoors() {
    mechanicalDoors = currentLevel().doorLayout
      ? currentLevel().doorLayout.map((door) => ({
          ...door,
          requirements: { ...door.requirements },
          x: 0,
          y: 0,
          radius: 32,
          openElapsed: 0,
          opening: false,
          open: false,
          complete: false,
        }))
      : [];
    activeMechanicalDoorIndex = 0;
    layoutMechanicalDoors();
  }

  function layoutThermalCircuitSwitches() {
    circuitSwitches.forEach((circuitSwitch) => {
      circuitSwitch.x = width * circuitSwitch.xRatio;
      circuitSwitch.y = height * circuitSwitch.yRatio;
    });
  }

  function initializeThermalCircuit() {
    thermalHeatLeaked = 0;
    circuitSequenceProgress = 0;
    circuitSequenceError = 0;
    circuitRequirementReminderShown = false;
    circuitSwitches = currentLevel().thermalCircuit
      ? activeThermalCircuitSwitchLayout().map((circuitSwitch) => ({
          ...circuitSwitch,
          x: width * circuitSwitch.xRatio,
          y: height * circuitSwitch.yRatio,
          direction: circuitSwitch.initialDirection,
          active: false,
        }))
      : [];
  }

  function layoutObstacles() {
    if (currentLevel().finalEscapement) {
      const master = masterEscapementPosition();
      obstacles = [
        {
          x: master.x,
          y: master.y,
          radius: master.radius * 0.68,
          teeth: 24,
          rotation: 0.1,
          speed: -0.12,
        },
        ...finalEscapementObstacleLayout.map((obstacle) => ({
          ...obstacle,
          x: width * obstacle.x,
          y: height * obstacle.y,
        })),
      ];
      return;
    }

    if (currentLevel().thermalCircuit) {
      obstacles = thermalCircuitObstacleLayout.map((obstacle) => ({
        ...obstacle,
        x: width * obstacle.x,
        y: height * obstacle.y,
      }));
      return;
    }

    if (currentLevel().expandedLayout) {
      obstacles = expandedObstacleLayout.map((obstacle) => ({
        ...obstacle,
        x: width * obstacle.x,
        y: height * obstacle.y,
      }));
      return;
    }

    const orbit = Math.min(width, height) * 0.25;
    const centerX = width / 2;
    const centerY = height * 0.52;
    obstacles = obstacleLayout.map((obstacle) => ({
      ...obstacle,
      radius: currentLevel().tutorial ? obstacle.radius - 5 : obstacle.radius,
      x: centerX + Math.cos(obstacle.angle) * orbit,
      y: centerY + Math.sin(obstacle.angle) * orbit,
    }));
  }

  function layoutMainspringCoils() {
    if (!mainspringCoils.length) return;
    mainspringCoils.forEach((coil) => {
      coil.y = height * coil.trackRatio;
    });
    const coil = mainspringCoils[activeCoilIndex];
    if (!coil || (coilState !== "warning" && coilState !== "slipping")) return;
    const bounds = arenaBounds();
    coilStartX = coilDirection > 0 ? bounds.left + coil.radius : bounds.right - coil.radius;
    coilEndX = coilDirection > 0 ? bounds.right - coil.radius : bounds.left + coil.radius;
    const slipDuration = currentLevel().coilSlipDuration || COIL_SLIP_DURATION;
    const progress = coilState === "slipping" ? Math.min(1, coilSlipElapsed / slipDuration) : 0;
    coil.x = coilStartX + (coilEndX - coilStartX) * progress;
  }

  function initializeMainspringCoils() {
    if (!currentLevel().slippingCoils) {
      mainspringCoils = [];
      coilState = "inactive";
      coilTimer = 0;
      return;
    }

    const trackRatios = currentLevel().coilTrackRatios || [0.39, 0.80];
    const coilRadius = currentLevel().coilRadius || 15;
    mainspringCoils = trackRatios.map((trackRatio, index) => ({
      id: String.fromCharCode(65 + index),
      trackRatio,
      x: 0,
      y: 0,
      radius: coilRadius,
    }));
    coilState = "waiting";
    coilTimer = currentLevel().coilInitialDelay || COIL_INITIAL_DELAY;
    activeCoilIndex = 0;
    coilDirection = 1;
    coilSlipElapsed = 0;
    coilPasses = 0;
    layoutMainspringCoils();
  }

  function beginMainspringWarning() {
    const coil = mainspringCoils[activeCoilIndex];
    const bounds = arenaBounds();
    coilDirection = coilPasses % 2 === 0 ? 1 : -1;
    coilStartX = coilDirection > 0 ? bounds.left + coil.radius : bounds.right - coil.radius;
    coilEndX = coilDirection > 0 ? bounds.right - coil.radius : bounds.left + coil.radius;
    coil.x = coilStartX;
    coilState = "warning";
    coilTimer = currentLevel().coilWarningDuration || COIL_WARNING_DURATION;
    announcements.textContent = `Mainspring coil ${coil.id} warning. Move clear of the flashing track.`;
    playMainspringSound("warning");
  }

  function updateMainspringCoils(dt) {
    if (!currentLevel().slippingCoils || !mainspringCoils.length) return;
    if (coilState === "waiting") {
      coilTimer -= dt;
      if (coilTimer <= 0) beginMainspringWarning();
      return;
    }
    if (coilState === "warning") {
      coilTimer -= dt;
      if (coilTimer <= 0) {
        coilState = "slipping";
        coilSlipElapsed = 0;
        announcements.textContent = `Mainspring coil ${mainspringCoils[activeCoilIndex].id} is slipping. Clear its track.`;
        playMainspringSound("slip");
      }
      return;
    }
    if (coilState !== "slipping") return;

    const slipDuration = currentLevel().coilSlipDuration || COIL_SLIP_DURATION;
    coilSlipElapsed = Math.min(slipDuration, coilSlipElapsed + dt);
    const progress = coilSlipElapsed / slipDuration;
    const easedProgress = progress * progress * (3 - 2 * progress);
    mainspringCoils[activeCoilIndex].x = coilStartX + (coilEndX - coilStartX) * easedProgress;
    if (coilSlipElapsed >= slipDuration) {
      coilState = "waiting";
      coilTimer = currentLevel().coilRestDuration || COIL_REST_DURATION;
      coilPasses++;
      activeCoilIndex = (activeCoilIndex + 1) % mainspringCoils.length;
      announcements.textContent = "The slipping coil has passed. Watch the second rail.";
    }
  }

  function overlapsObstacle(x, y, clearance = 0) {
    return obstacles.some((obstacle) =>
      Math.hypot(x - obstacle.x, y - obstacle.y) < obstacle.radius + clearance,
    ) || nodes.some((node) =>
      Math.hypot(x - node.x, y - node.y) < node.radius + clearance,
    );
  }

  function separatePlayerFromObstacles() {
    const bounds = arenaBounds();
    const solidObjects = obstacles.concat(nodes);
    for (let pass = 0; pass < 3; pass++) {
      solidObjects.forEach((obstacle) => {
        let dx = player.x - obstacle.x;
        let dy = player.y - obstacle.y;
        let distance = Math.hypot(dx, dy);
        const minimumDistance = player.radius + obstacle.radius + 0.5;
        if (distance >= minimumDistance) return;
        if (distance === 0) {
          dx = 0;
          dy = -1;
          distance = 1;
        }
        player.x = obstacle.x + dx / distance * minimumDistance;
        player.y = obstacle.y + dy / distance * minimumDistance;
      });
      player.x = clamp(player.x, bounds.left + player.radius, bounds.right - player.radius);
      player.y = clamp(player.y, bounds.top + player.radius, bounds.bottom - player.radius);
    }
  }

  function movePlayer(dx, dy) {
    const bounds = arenaBounds();
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / (player.radius * 0.35)));
    const stepX = dx / steps;
    const stepY = dy / steps;
    for (let step = 0; step < steps; step++) {
      if (stepX !== 0) {
        const nextX = clamp(player.x + stepX, bounds.left + player.radius, bounds.right - player.radius);
        if (nextX === player.x || overlapsObstacle(nextX, player.y, player.radius)) player.velocityX = 0;
        else player.x = nextX;
      }
      if (stepY !== 0) {
        const nextY = clamp(player.y + stepY, bounds.top + player.radius, bounds.bottom - player.radius);
        if (nextY === player.y || overlapsObstacle(player.x, nextY, player.radius)) player.velocityY = 0;
        else player.y = nextY;
      }
    }
  }

  function knockPlayerAwayFromCoil(coil) {
    if (!currentLevel().advancedMainspring) {
      const pushX = player.x - coil.x || -coilDirection;
      const pushY = player.y - coil.y || -0.5;
      const pushLength = Math.hypot(pushX, pushY);
      player.velocityX = pushX / pushLength * 260;
      player.velocityY = pushY / pushLength * 260;
      return;
    }

    const bounds = arenaBounds();
    const clearance = player.radius + coil.radius + 6;
    const candidates = [
      { x: player.x, y: clamp(coil.y - clearance, bounds.top + player.radius, bounds.bottom - player.radius) },
      { x: player.x, y: clamp(coil.y + clearance, bounds.top + player.radius, bounds.bottom - player.radius) },
      { x: clamp(coil.x - clearance, bounds.left + player.radius, bounds.right - player.radius), y: player.y },
      { x: clamp(coil.x + clearance, bounds.left + player.radius, bounds.right - player.radius), y: player.y },
    ].filter((candidate) =>
      Math.hypot(candidate.x - player.x, candidate.y - player.y) > 1
      && Math.hypot(candidate.x - coil.x, candidate.y - coil.y) >= clearance
      && !overlapsObstacle(candidate.x, candidate.y, player.radius),
    );
    candidates.sort((a, b) =>
      Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y),
    );
    if (!candidates.length) {
      const pushX = player.x - coil.x || -coilDirection;
      const pushY = player.y <= coil.y ? -1 : 1;
      const pushLength = Math.hypot(pushX, pushY);
      player.velocityX = pushX / pushLength * 260;
      player.velocityY = pushY / pushLength * 260;
      return;
    }

    const previousPosition = { x: player.x, y: player.y };
    player.x = candidates[0].x;
    player.y = candidates[0].y;
    player.velocityX = Math.sign(player.x - previousPosition.x) * 120;
    player.velocityY = Math.sign(player.y - previousPosition.y) * 150;
  }

  function moveLooseObject(object, dt, maxSpeed, bounce = 0.62) {
    const gravity = currentGravityVector();
    object.vx += gravity.x * OBJECT_GRAVITY_ACCELERATION * dt;
    object.vy += gravity.y * OBJECT_GRAVITY_ACCELERATION * dt;

    const speed = Math.hypot(object.vx, object.vy);
    if (speed > maxSpeed) {
      object.vx *= maxSpeed / speed;
      object.vy *= maxSpeed / speed;
    }

    const bounds = arenaBounds();
    const radius = object.radius;
    const minX = bounds.left + radius;
    const maxX = bounds.right - radius;
    const minY = bounds.top + radius;
    const maxY = bounds.bottom - radius;
    const distanceX = object.vx * dt;
    const distanceY = object.vy * dt;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(distanceX), Math.abs(distanceY)) / Math.max(3, radius * 0.4)));

    for (let step = 0; step < steps; step++) {
      const nextX = object.x + object.vx * dt / steps;
      if (nextX < minX || nextX > maxX) {
        object.x = clamp(nextX, minX, maxX);
        object.vx *= -bounce;
      } else if (overlapsObstacle(nextX, object.y, radius)) {
        object.vx *= -bounce;
      } else {
        object.x = nextX;
      }

      const nextY = object.y + object.vy * dt / steps;
      if (nextY < minY || nextY > maxY) {
        object.y = clamp(nextY, minY, maxY);
        object.vy *= -bounce;
      } else if (overlapsObstacle(object.x, nextY, radius)) {
        object.vy *= -bounce;
      } else {
        object.y = nextY;
      }
    }
  }

  function findEmberPosition() {
    const margin = 30;
    let x = width / 2;
    let y = height / 2;
    for (let attempt = 0; attempt < 100; attempt++) {
      x = rand(margin, Math.max(margin + 1, width - margin));
      y = rand(80, Math.max(81, height - margin));
      const separateEmbers = coolingEmbers.every((ember) => Math.hypot(x - ember.x, y - ember.y) >= 58);
      const separateNodes = nodes.every((node) => Math.hypot(x - node.x, y - node.y) >= 54);
      if (Math.hypot(x - player.x, y - player.y) >= 90
        && separateEmbers
        && separateNodes
        && !overlapsObstacle(x, y, player.radius + 12)) {
        return { x, y };
      }
    }
    return { x, y };
  }

  function showScreen(screenId) {
    screens.forEach((screen) => { screen.hidden = screen.id !== screenId; });
  }

  function returnToMenu() {
    state = "menu";
    overlay.hidden = false;
    overlay.dataset.state = "menu";
    pauseButton.hidden = true;
    pauseRestartButton.hidden = true;
    keys.clear();
    heldPointers.clear();
    setAudioPaused(false);
    showScreen("homeScreen");
    document.querySelector(".game-panel").className = "game-panel";
    statusText.textContent = "STANDBY";
    announcements.textContent = "Main menu.";
    updateTutorial();
    updateGravityIndicator();
    updateEmergencyIndicator();
    draw();
  }

  function applySetting(toggle, enabled, className) {
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.querySelector("strong").textContent = enabled ? "ON" : "OFF";
    document.body.classList.toggle(className, enabled);
  }

  function loadAudioSettings() {
    try {
      const saved = window.localStorage.getItem(AUDIO_SETTINGS_STORAGE_KEY);
      if (!saved) return;
      const settings = JSON.parse(saved);
      if (!settings || typeof settings !== "object") return;
      if (typeof settings.ambience === "boolean") mechanicalAmbienceEnabled = settings.ambience;
      if (typeof settings.effects === "boolean") soundEffectsEnabled = settings.effects;
      if (Number.isFinite(settings.volume)) soundVolume = clamp(settings.volume, 0, 1);
    } catch (error) {
      console.warn("Unable to load saved audio settings.", error);
    }
  }

  function saveAudioSettings() {
    try {
      window.localStorage.setItem(AUDIO_SETTINGS_STORAGE_KEY, JSON.stringify({
        ambience: mechanicalAmbienceEnabled,
        effects: soundEffectsEnabled,
        volume: soundVolume,
      }));
    } catch (error) {
      console.warn("Unable to save audio settings.", error);
    }
  }

  function synchronizeAudioSettings() {
    if (soundEffectsEnabled || mechanicalAmbienceEnabled) {
      getMechanicalAudioContext();
      return;
    }
    updateAudioMix();
    if (mechanicalAudioContext?.state === "running") {
      mechanicalAudioContext.suspend().catch((error) => {
        console.warn("Mechanical audio could not be suspended.", error);
      });
    }
  }

  function updateTutorial() {
    if (!currentLevel().tutorial || state !== "running") {
      tutorialBanner.hidden = true;
      return;
    }

    tutorialBanner.hidden = false;
    const charged = nodes.reduce((sum, node) => sum + node.energy, 0);
    let step;
    let message;
    if (auxiliaryDoorOpen) {
      step = "03 / 03";
      message = "Both pallets are charged. The auxiliary door is open — the First Spark is complete.";
    } else if (charged === 0 && storedHeat === 0 && totalHeatCollected === 0) {
      step = "01 / 03";
      message = "Find a cooling ember. Move close and press E to collect its heat.";
    } else if (charged === 0 && storedHeat > 0) {
      step = "02 / 03";
      message = "Carry the stored heat to either pallet and press E to transfer one unit.";
    } else if (charged > 0 && storedHeat > 0) {
      step = "03 / 03";
      message = "Feed the other pallet with your remaining heat. The auxiliary door will open.";
    } else if (charged > 0) {
      step = "03 / 03";
      message = "Find the second cooling ember with E, then deliver its heat to the other pallet.";
    } else {
      step = "01 / 03";
      message = "Find a cooling ember. Move close and press E to collect its heat.";
    }
    tutorialStepLabel.textContent = `STEP ${step}`;
    tutorialText.textContent = message;
  }

  function emitEmberBurst(x, y) {
    const count = reducedMotion ? 7 : 15;
    for (let index = 0; index < count; index++) {
      const angle = Math.PI * 2 * index / count + rand(-0.2, 0.2);
      const speed = rand(34, 105) * (reducedMotion ? 0.55 : 1);
      emberParticles.push({
        x,
        y,
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed,
        radius: rand(1.2, 3),
        life: 0,
        duration: rand(0.35, 0.7),
        color: index % 3 === 0 ? "#8de2d1" : index % 3 === 1 ? "#ffcc7c" : "#f28a45",
      });
    }
    if (emberParticles.length > 180) emberParticles.splice(0, emberParticles.length - 180);
  }

  function updateEmberParticles(dt) {
    for (let index = emberParticles.length - 1; index >= 0; index--) {
      const particle = emberParticles[index];
      particle.life += dt;
      if (particle.life >= particle.duration) {
        emberParticles.splice(index, 1);
        continue;
      }
      particle.x += particle.velocityX * dt;
      particle.y += particle.velocityY * dt;
      particle.velocityX *= Math.max(0, 1 - dt * 2.8);
      particle.velocityY = particle.velocityY * Math.max(0, 1 - dt * 2.2) - 16 * dt;
    }
  }

  function drawEmberParticles() {
    emberParticles.forEach((particle) => {
      const alpha = 1 - particle.life / particle.duration;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = particle.color;
      ctx.shadowColor = particle.color;
      ctx.shadowBlur = particle.radius * 4;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius * alpha, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }

  function resize() {
    const rect = wrap.getBoundingClientRect();
    const oldWidth = width;
    const oldHeight = height;
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    layoutObstacles();
    layoutNodes();
    layoutMechanicalDoors();
    layoutMainspringCoils();
    layoutThermalCircuitSwitches();
    const bounds = arenaBounds();
    if (oldWidth && oldHeight) {
      player.x = clamp(player.x / oldWidth * width, bounds.left + player.radius, bounds.right - player.radius);
      player.y = clamp(player.y / oldHeight * height, bounds.top + player.radius, bounds.bottom - player.radius);
      coolingEmbers.forEach((ember) => {
        ember.x = clamp(ember.x / oldWidth * width, 30, width - 30);
        ember.y = clamp(ember.y / oldHeight * height, 74, height - 30);
        if (overlapsObstacle(ember.x, ember.y, player.radius + 12)) {
          const position = findEmberPosition();
          ember.x = position.x;
          ember.y = position.y;
        }
      });
      hazards.forEach((hazard) => {
        hazard.x = clamp(hazard.x / oldWidth * width, 25, width - 25);
        hazard.y = clamp(hazard.y / oldHeight * height, 65, height - 25);
      });
    } else {
      player.x = width / 2;
      player.y = height / 2;
    }
    separatePlayerFromObstacles();
    player.velocityX = 0;
    player.velocityY = 0;
    player.moving = false;
    player.movementBlend = 0;
    draw();
  }

  function beginGame() {
    const level = currentLevel();
    state = "running";
    getMechanicalAudioContext();
    setAudioPaused(false);
    lossReason = null;
    emergencyEnergy = level.emergencyEnergyStart || 0;
    emberSpawnCount = 0;
    gravityDirectionIndex = 0;
    gravityActions = 0;
    gravityQuarterTurns = 0;
    gravityTransitionFrom = 0;
    gravityTransitionTo = 0;
    gravityTransitionElapsed = GRAVITY_ROTATION_DURATION;
    player = {
      x: width / 2,
      y: height / 2,
      radius: 18,
      speed: 220,
      velocityX: 0,
      velocityY: 0,
      facingX: 0,
      facingY: -1,
      animationTime: 0,
      movementBlend: 0,
      moving: false,
      invulnerable: 0,
    };
    layoutObstacles();
    coolingEmbers = [];
    emberParticles = [];
    storedHeat = 0;
    totalHeatCollected = 0;
    auxiliaryDoorOpen = false;
    doorOpeningElapsed = 0;
    nodes = Array.from({ length: level.nodeCount || 2 }, (_, index) => ({
      id: String.fromCharCode(65 + index),
      x: 0,
      y: 0,
      radius: 19,
      energy: 0,
      flash: 0,
      pulse: 0,
      activated: false,
      sequenceError: 0,
    }));
    layoutNodes();
    initializeThermalCircuit();
    initializeMechanicalDoors();
    masterEscapementActivated = false;
    masterEscapementActivationElapsed = 0;
    separatePlayerFromObstacles();
    hazards = [];
    initializeMainspringCoils();
    health = 3;
    elapsed = 0;
    gravityWarningSoundActive = false;
    nextGearSoundAt = level.rotateGears ? 2.2 : Infinity;
    if (level.fixedEmbers) spawnTrainingEmbers();
    else if (level.initialEmbers) {
      for (let index = 0; index < level.initialEmbers; index++) spawnEmber();
      emberClock = 2.2;
    }
    else {
      spawnStarterEmber();
      emberClock = 2.2;
    }
    hazardClock = level.maxHazards === 0 ? Infinity : Math.max(1.5, level.hazardInterval - 0.5);
    gameTime = 0;
    keys.clear();
    heldPointers.clear();
    overlay.hidden = true;
    overlay.dataset.state = "running";
    pauseButton.hidden = false;
    pauseRestartButton.hidden = true;
    document.querySelector(".game-panel").className = "game-panel is-running";
    statusText.textContent = `LEVEL ${level.roman}`;
    if (level.tutorial) {
      announcements.textContent = "The First Spark tutorial started. Collect heat, charge both pallets, and open the auxiliary door.";
    } else if (level.finalEscapement) {
      announcements.textContent = "The 70-second timer and 60% reserve both drain. Collect cooling embers, route heat A→B→C→D, set all three switches to forward flow before activating the pallets in order, then clear the three costly gates and engage the master.";
    } else if (level.doorLayout) {
      announcements.textContent = "Charge the three pallets, then open the brass doors in order. Every fifth move or E interaction turns gravity; follow the indicator and mind the slipping coils.";
    } else if (level.gravityRotation) {
      announcements.textContent = `${level.name} started with three pallets. Gravity turns every fifth move or E interaction; avoid the warning-lit mainspring track.`;
    } else if (level.thermalCircuit) {
      announcements.textContent = "Feed pallet A, then follow the faintly marked activation order. Open and aim both pipes; changing a switch restarts the sequence.";
    } else {
      announcements.textContent = `${level.name} expedition started. Collect heat and charge all ${nodes.length} thermopile pallets.`;
    }
    updateTutorial();
    updateGravityIndicator();
    updateEmergencyIndicator();
    draw();
  }

  function showOverlay(nextState) {
    state = nextState;
    overlay.hidden = false;
    showScreen("gameScreen");
    pauseButton.hidden = nextState !== "paused";
    pauseRestartButton.hidden = nextState !== "paused";
    overlay.dataset.state = nextState;
    overlayStateMark.textContent = nextState === "paused" ? "Ⅱ" : nextState === "won" ? "✦" : "×";
    setAudioPaused(nextState !== "running");
    if (nextState === "won") playGameSound("win");
    else if (nextState === "lost") playGameSound("lose");
    else if (nextState === "paused") playGameSound("pause");
    keys.clear();
    heldPointers.clear();
    document.querySelector(".game-panel").className = `game-panel ${nextState === "paused" ? "is-paused" : ""}`;
    updateTutorial();
    updateGravityIndicator();
    updateEmergencyIndicator();
    const completionScore = nextState === "won" ? calculateLevelScore() : null;
    const completion = nextState === "won" ? recordLevelCompletion(completionScore) : null;
    overlayNextLevelIndex = completion ? completion.nextLevelIndex : null;
    overlay.classList.toggle(
      "is-level-complete",
      nextState === "won" && (currentLevel().thermalCircuit || currentLevel().doorLayout || currentLevel().finalEscapement),
    );
    if (nextState === "paused") {
      overlayEyebrow.textContent = "MECHANISM ON HOLD";
      overlayTitle.innerHTML = "Time stands<br><span>still.</span>";
      overlayCopy.textContent = "The chamber is paused. Take a breath, then return to the winding mechanism.";
      primaryAction.innerHTML = 'Resume expedition <span aria-hidden="true">↗</span>';
      overlayAction = "resume";
      statusText.textContent = "PAUSED";
      announcements.textContent = "Game paused.";
    } else if (nextState === "won") {
      if (currentLevel().tutorial) {
        overlayEyebrow.textContent = "LEVEL I COMPLETE";
        overlayTitle.innerHTML = "First Spark<br><span>rekindled.</span>";
        overlayCopy.textContent = `Both thermal pallets are charged and the auxiliary door is open. ${completion.nextLevel ? `${completion.nextLevel.name} is now unlocked.` : "Your expedition progress is preserved."}${completion.saved ? "" : " Progress could not be saved in this browser."}`;
        primaryAction.innerHTML = 'Replay The First Spark <span aria-hidden="true">↻</span>';
      } else if (currentLevel().thermalCircuit && !currentLevel().finalEscapement) {
        const score = completion.score;
        const progressMessage = completion.nextLevel
          ? completion.nextLevelUnlocked
            ? `${completion.nextLevel.name} is now unlocked.`
            : `Continue your expedition to ${completion.nextLevel.name}.`
          : "Your expedition progress is preserved.";
        overlayEyebrow.textContent = "LEVEL III COMPLETE";
        overlayTitle.innerHTML = "Thermal Circuit<br><span>restored.</span>";
        overlayCopy.textContent = `All three pallets were activated in sequence and the auxiliary door is open. Score ${score.total.toLocaleString()}: ${score.timeBonus.toLocaleString()} time + ${score.healthBonus.toLocaleString()} integrity - ${score.heatLeakPenalty.toLocaleString()} heat leakage. ${progressMessage}${completion.saved ? "" : " Progress could not be saved in this browser."}`;
        primaryAction.innerHTML = completion.nextLevel
          ? "Continue to Level IV <span aria-hidden=\"true\">↗</span>"
          : "Replay The Thermal Circuit <span aria-hidden=\"true\">↻</span>";
        overlayAction = completion.nextLevel ? "next-level" : "restart";
      } else if (currentLevel().finalEscapement) {
        const score = completion.score;
        overlayEyebrow.textContent = "LEVEL V COMPLETE";
        overlayTitle.innerHTML = "Final Escapement<br><span>in motion.</span>";
        const heatLeakText = score.heatLeakPenalty
          ? ` - ${score.heatLeakPenalty.toLocaleString()} heat leakage`
          : "";
        overlayCopy.textContent = `All four thermopiles are charged, the circuit is balanced, the three auxiliary gates are clear, and the master escapement is synchronized. Score ${score.total.toLocaleString()}: ${score.timeBonus.toLocaleString()} remaining-time bonus + ${score.healthBonus.toLocaleString()} integrity${heatLeakText}. All five levels are complete.${completion.saved ? "" : " Progress could not be saved in this browser."}`;
        primaryAction.innerHTML = 'Replay The Final Escapement <span aria-hidden="true">↻</span>';
        overlayAction = "restart";
      } else if (currentLevel().doorLayout) {
        const score = completion.score;
        const progressMessage = completion.nextLevel
          ? completion.nextLevelUnlocked
            ? `${completion.nextLevel.name} is now unlocked.`
            : `Continue your expedition to ${completion.nextLevel.name}.`
          : "Your expedition progress is preserved.";
        overlayEyebrow.textContent = "LEVEL IV COMPLETE";
        overlayTitle.innerHTML = "Slipping Mainspring<br><span>rewound.</span>";
        overlayCopy.textContent = `All three brass gates are clear. Score ${score.total.toLocaleString()}: ${score.timeBonus.toLocaleString()} remaining-time bonus + ${score.healthBonus.toLocaleString()} integrity. ${progressMessage}${completion.saved ? "" : " Progress could not be saved in this browser."}`;
        primaryAction.innerHTML = completion.nextLevel
          ? "Continue to Level V <span aria-hidden=\"true\">↗</span>"
          : "Replay The Slipping Mainspring <span aria-hidden=\"true\">↻</span>";
        overlayAction = completion.nextLevel ? "next-level" : "restart";
      } else {
        overlayEyebrow.textContent = "THERMAL BALANCE RESTORED";
        overlayTitle.innerHTML = "Flame<br><span>secured.</span>";
        const progressMessage = completion.nextLevel
          ? `${completion.nextLevel.name} is now unlocked.`
          : activeLevelIndex === LEVELS.length - 1
            ? "All five levels are complete."
            : "Your expedition progress is preserved.";
        overlayCopy.textContent = `All ${nodes.length} thermopile pallets are charged and the auxiliary door is open. You escaped with ${health} ${health === 1 ? "heart" : "hearts"} remaining. ${progressMessage}${completion.saved ? "" : " Progress could not be saved in this browser."}`;
        primaryAction.innerHTML = 'Play again <span aria-hidden="true">↻</span>';
      }
      if (!currentLevel().thermalCircuit && !currentLevel().doorLayout) overlayAction = "restart";
      statusText.textContent = "CYCLE COMPLETE";
      announcements.textContent = currentLevel().thermalCircuit && !currentLevel().finalEscapement
        ? completion.nextLevel
          ? `${currentLevel().name} complete. Score ${completion.score.total}. ${completion.nextLevel.name} is available.`
          : `${currentLevel().name} complete. Score ${completion.score.total}.`
        : currentLevel().finalEscapement
          ? `The Final Escapement is complete. Score ${completion.score.total}, including ${completion.score.timeBonus} remaining-time bonus. All five levels are complete.`
        : currentLevel().doorLayout
          ? `Level IV complete. Score ${completion.score.total}, including ${completion.score.timeBonus} remaining-time bonus. ${completion.nextLevel ? `${completion.nextLevel.name} is unlocked.` : "Progress is preserved."}`
        : completion.nextLevel
          ? `${currentLevel().name} complete. ${completion.nextLevel.name} unlocked.`
          : "You win. The thermopile is restored.";
    } else {
      overlayEyebrow.textContent = "THE CHAMBER HAS FROZEN";
      overlayTitle.innerHTML = "Flame<br><span>extinguished.</span>";
      const charged = nodes.reduce((sum, node) => sum + node.energy, 0);
      const chargedText = currentLevel().thermalCircuit ? charged.toFixed(1) : charged;
      const failureReason = currentLevel().emergencyEnergyDrain && lossReason === "energy"
        ? "The emergency thermal reserve is exhausted."
        : currentLevel().emergencyEnergyDrain && lossReason === "time"
          ? "The emergency countdown has expired."
          : "";
      overlayCopy.textContent = `${failureReason ? `${failureReason} ` : ""}You restored ${chargedText} of ${currentLevel().nodeEnergy * nodes.length} node units. Wind the mechanism and try again.`;
      primaryAction.innerHTML = 'Try again <span aria-hidden="true">↻</span>';
      overlayAction = "restart";
      statusText.textContent = "CYCLE ENDED";
      announcements.textContent = failureReason || "Game over. The thermopile has stopped.";
    }
    primaryAction.focus();
    draw();
  }

  function togglePause() {
    if (state === "running") showOverlay("paused");
    else if (state === "paused") {
      state = "running";
      overlay.hidden = true;
      pauseButton.hidden = false;
      pauseRestartButton.hidden = true;
      document.querySelector(".game-panel").className = "game-panel is-running";
      statusText.textContent = `LEVEL ${currentLevel().roman}`;
      setAudioPaused(false);
      playGameSound("resume");
      announcements.textContent = "Game resumed.";
      updateTutorial();
      updateGravityIndicator();
    }
  }

  function requestRestart() {
    if (state !== "paused") return;
    showScreen("restartScreen");
    overlay.dataset.state = "restart";
    statusText.textContent = "REWIND?";
    announcements.textContent = "Confirm to restart this level, or keep playing.";
    confirmRestartButton.focus();
  }

  function collectHeat(ember) {
    if (!coolingEmbers.includes(ember)) return false;
    if (storedHeat + 1 > HEAT_CAPACITY + 0.000001) {
      announcements.textContent = currentLevel().thermalCircuit
        ? "Heat store needs room for a full ember. Feed pallet A first."
        : "Heat store full. Transfer energy to a pallet first.";
      return false;
    }
    coolingEmbers.splice(coolingEmbers.indexOf(ember), 1);
    emitEmberBurst(ember.x, ember.y);
    playGameSound("collect");
    storedHeat++;
    totalHeatCollected++;
    const reserveGain = currentLevel().emergencyEnergyPerEmber || 0;
    emergencyEnergy = Math.min(
      currentLevel().emergencyEnergyMax || emergencyEnergy,
      emergencyEnergy + reserveGain,
    );
    updateEmergencyIndicator();
    const heatDisplay = currentLevel().thermalCircuit ? Number(storedHeat.toFixed(1)) : storedHeat;
    announcements.textContent = reserveGain
      ? `Cooling ember collected. Heat stored: ${heatDisplay} of ${HEAT_CAPACITY}; thermal reserve restored.`
      : `Cooling ember collected. Heat stored: ${heatDisplay} of ${HEAT_CAPACITY}.`;
    updateTutorial();
    return true;
  }

  function consumeHeat(amount = 1) {
    if (!Number.isInteger(amount) || amount < 1 || storedHeat < amount) return false;
    storedHeat -= amount;
    return true;
  }

  function injectCircuitHeat(node) {
    if (storedHeat <= 0) {
      announcements.textContent = "No stored heat. Collect a cooling ember before feeding pallet A.";
      return false;
    }
    const remainingCapacity = currentLevel().nodeEnergy - node.energy;
    if (remainingCapacity <= 0.0001) {
      announcements.textContent = "Pallet A is full. Let the circuit carry its energy first.";
      return false;
    }
    const injectedHeat = Math.min(1, storedHeat, remainingCapacity);
    storedHeat = Math.max(0, storedHeat - injectedHeat);
    node.energy += injectedHeat;
    node.flash = 0.9;
    node.pulse = 1;
    return true;
  }

  function resetCircuitNodeSequence(wrongNode) {
    const lostHeat = storedHeat > 0;
    if (lostHeat) storedHeat = Math.max(0, storedHeat - Math.min(1, storedHeat));
    circuitSequenceProgress = 0;
    circuitSequenceError = 1.2;
    nodes.forEach((node) => {
      node.activated = false;
      node.sequenceError = node === wrongNode ? 1 : 0;
    });
    announcements.textContent = lostHeat
      ? `Wrong pallet ${wrongNode.id}. Up to one stored heat unit was lost; restart the sequence at pallet A.`
      : `Wrong pallet ${wrongNode.id}. The sequence reset to pallet A; no stored heat was available to lose.`;
    return false;
  }

  function activateCircuitNode(node) {
    const sequence = activeThermalNodeSequence();
    const expectedId = sequence[circuitSequenceProgress];
    if (node.id === "A" && (node.activated || circuitSequenceProgress === 0)) {
      const canInject = storedHeat > 0
        && node.energy < currentLevel().nodeEnergy - 0.0001;
      if (canInject) injectCircuitHeat(node);
      else if (node.energy <= 0) {
        announcements.textContent = "Pallet A needs stored heat before it can start the activation sequence.";
        return false;
      }

      if (!node.activated && expectedId === "A") {
        node.activated = true;
        circuitSequenceProgress++;
        announcements.textContent = `Pallet A accepted as sequence step 1 of ${sequence.length}. Follow the warm junctions.`;
      } else {
        announcements.textContent = canInject
          ? "Heat injected at pallet A. It is routing through the connected pathways."
          : "Pallet A is already active. Heat must enter here to feed the circuit.";
      }
      updateAuxiliaryDoor();
      return true;
    }

    if (circuitSequenceProgress >= sequence.length) {
      announcements.textContent = "The node sequence is complete. Feed additional heat through pallet A.";
      return false;
    }
    if (node.id !== expectedId) return resetCircuitNodeSequence(node);
    if (node.energy <= 0) {
      announcements.textContent = `Pallet ${node.id} has no incoming heat yet. Open and aim the pipe toward it first.`;
      return false;
    }

    node.activated = true;
    node.flash = 0.9;
    node.pulse = 1;
    circuitSequenceProgress++;
    announcements.textContent = `Pallet ${node.id} accepted as sequence step ${circuitSequenceProgress} of ${sequence.length}.`;
    updateAuxiliaryDoor();
    return true;
  }

  function resetCircuitSequenceForRouting() {
    if (circuitSequenceProgress === 0) return false;
    circuitSequenceProgress = 0;
    nodes.forEach((node) => { node.activated = false; });
    circuitSequenceError = 0.45;
    return true;
  }

  function circuitSequenceComplete() {
    const sequence = activeThermalNodeSequence();
    return circuitSequenceProgress === sequence.length
      && nodes.length === sequence.length
      && nodes.every((node) => node.activated);
  }

  function circuitSwitchFlowLabel(circuitSwitch) {
    const route = activeThermalCircuitRoutes().find((candidate) => candidate.switchId === circuitSwitch.id);
    if (!route) return "DISCONNECTED";
    const source = circuitSwitch.direction > 0 ? route.from : route.to;
    const destination = circuitSwitch.direction > 0 ? route.to : route.from;
    return `${source}→${destination}`;
  }

  function circuitOutstandingRequirements() {
    const requirements = [];
    if (!circuitSequenceComplete()) {
      requirements.push(`activate all ${activeThermalNodeSequence().length} pallets in the correct order`);
    }
    const closedSwitches = circuitSwitches.filter((circuitSwitch) => !circuitSwitch.active);
    if (closedSwitches.length) {
      requirements.push(`open ${closedSwitches.map((circuitSwitch) => circuitSwitch.id).join(" and ")}`);
    }
    const misalignedSwitches = circuitSwitches.filter((circuitSwitch) =>
      circuitSwitch.active && circuitSwitch.direction !== circuitSwitch.requiredDirection,
    );
    if (misalignedSwitches.length) {
      const desiredFlow = misalignedSwitches.map((circuitSwitch) =>
        circuitSwitchFlowLabel({ ...circuitSwitch, direction: circuitSwitch.requiredDirection }),
      );
      requirements.push(`aim ${misalignedSwitches.map((circuitSwitch, index) => `${circuitSwitch.id} toward ${desiredFlow[index]}`).join(" and ")}`);
    }
    return requirements;
  }

  function finalEscapementRequirementsMet() {
    return currentLevel().finalEscapement
      && activeMechanicalDoorIndex >= mechanicalDoors.length
      && areNodesCharged()
      && circuitOutstandingRequirements().length === 0
      && emergencyEnergy >= (currentLevel().masterEscapementEnergyCost || 0) + MASTER_ESCAPEMENT_RESERVE_BUFFER;
  }

  function masterEscapementReserveRequirement() {
    return (currentLevel().masterEscapementEnergyCost || 0) + MASTER_ESCAPEMENT_RESERVE_BUFFER;
  }

  function areNodesCharged() {
    const chargeThreshold = currentLevel().nodeEnergy
      - (currentLevel().thermalCircuit ? 0.001 : 0);
    return nodes.length === (currentLevel().nodeCount || 2)
      && nodes.every((node) => node.energy >= chargeThreshold);
  }

  function transferHeatToNode(node) {
    if (!nodes.includes(node)) return false;
    if (currentLevel().thermalCircuit) return activateCircuitNode(node);
    if (node.energy >= currentLevel().nodeEnergy) return false;
    if (!consumeHeat()) {
      announcements.textContent = "No stored heat. Collect a cooling ember first.";
      return false;
    }
    node.energy = Math.min(currentLevel().nodeEnergy, node.energy + 1);
    node.flash = 0.9;
    node.pulse = 1;
    announcements.textContent = `Pallet ${node.id} received heat: ${node.energy} of ${currentLevel().nodeEnergy}.`;
    updateAuxiliaryDoor();
    updateTutorial();
    return true;
  }

  function operateCircuitSwitch(circuitSwitch) {
    if (!currentLevel().thermalCircuit || !circuitSwitches.includes(circuitSwitch)) return false;
    const sequenceReset = resetCircuitSequenceForRouting();
    const wasOpen = circuitSwitch.active;
    if (wasOpen) circuitSwitch.direction *= -1;
    else circuitSwitch.active = true;
    circuitRequirementReminderShown = false;
    announcements.textContent = `${circuitSwitch.id} pipe ${wasOpen ? "reversed" : "opened"}: flow is now ${circuitSwitchFlowLabel(circuitSwitch)}.${sequenceReset ? " The node sequence restarted at A." : ""}`;
    updateAuxiliaryDoor();
    return true;
  }

  function updateThermalCircuit(dt) {
    if (!currentLevel().thermalCircuit) return;
    activeThermalCircuitRoutes().forEach((route) => {
      const circuitSwitch = route.switchId
        ? circuitSwitches.find((candidate) => candidate.id === route.switchId)
        : null;
      if (route.blockedAt && !circuitSwitch?.active) return;

      const from = nodes.find((node) => node.id === route.from);
      const to = nodes.find((node) => node.id === route.to);
      if (!from || !to) return;
      let source;
      let destination;
      if (circuitSwitch) {
        source = circuitSwitch.direction > 0 ? from : to;
        destination = circuitSwitch.direction > 0 ? to : from;
      } else {
        const difference = from.energy - to.energy;
        if (Math.abs(difference) < 0.0001) return;
        source = difference > 0 ? from : to;
        destination = difference > 0 ? to : from;
      }
      const difference = source.energy - destination.energy;
      if (difference < 0.0001) return;
      const transfer = Math.min(
        CIRCUIT_FLOW_RATE * dt,
        difference * 0.5,
        source.energy,
        currentLevel().nodeEnergy - destination.energy,
      );
      if (transfer <= 0) return;

      const leak = route.damaged ? transfer * CIRCUIT_LEAK_FRACTION : 0;
      source.energy -= transfer;
      destination.energy += transfer - leak;
      if (leak > 0) {
        thermalHeatLeaked += leak;
        source.flash = Math.max(source.flash, 0.12);
      }
      destination.flash = Math.max(destination.flash, 0.18);
      destination.pulse = Math.max(destination.pulse, 0.16);
    });
    updateAuxiliaryDoor();
  }

  function updateAuxiliaryDoor() {
    if (mechanicalDoors.length) return;
    const nodesCharged = areNodesCharged();
    const requirements = currentLevel().thermalCircuit ? circuitOutstandingRequirements() : [];
    const switchesReady = !currentLevel().thermalCircuit
      || (circuitSwitches.length > 0 && !requirements.some((requirement) =>
        requirement.startsWith("open ") || requirement.startsWith("aim "),
      ));
    const sequenceReady = !currentLevel().thermalCircuit || circuitSequenceComplete();
    if (nodesCharged && (!switchesReady || !sequenceReady) && !circuitRequirementReminderShown) {
      announcements.textContent = `All pallets are charged. ${requirements.join("; ")} to complete the circuit.`;
      circuitRequirementReminderShown = true;
    }
    const nowOpen = nodesCharged && switchesReady && sequenceReady;
    if (nowOpen && !auxiliaryDoorOpen) {
      auxiliaryDoorOpen = true;
      playGameSound("door");
      announcements.textContent = currentLevel().thermalCircuit
        ? "The circuit is balanced and all pallets are charged. The auxiliary door is open."
        : "All thermal pallets are charged. The auxiliary emergency door is open; reach it and press E.";
      if (currentLevel().tutorial) showOverlay("won");
    }
  }

  function nodeMeetsEnergyRequirement(node, requiredEnergy) {
    const tolerance = currentLevel().thermalCircuit ? 0.001 : 0;
    return Boolean(node) && node.energy >= requiredEnergy - tolerance;
  }

  function mechanicalDoorRequirementsMet(door) {
    return Object.entries(door.requirements).every(([nodeId, requiredEnergy]) => {
      const node = nodes.find((candidate) => candidate.id === nodeId);
      return nodeMeetsEnergyRequirement(node, requiredEnergy);
    });
  }

  function mechanicalDoorReserveRequirement(door) {
    if (!currentLevel().emergencyEnergyDrain) return door.energyCost;
    return door.energyCost + DOOR_OPEN_ANIMATION_DURATION + DOOR_OPEN_RESERVE_BUFFER;
  }

  function interactWithMechanicalDoor(door) {
    const doorIndex = mechanicalDoors.indexOf(door);
    if (doorIndex < activeMechanicalDoorIndex) {
      const activeDoor = mechanicalDoors[activeMechanicalDoorIndex];
      announcements.textContent = activeDoor
        ? `Gate ${door.id} is already cleared. Proceed to Gate ${activeDoor.id}.`
        : currentLevel().finalEscapement
          ? "All auxiliary gates are clear. Return to the central master escapement."
          : `Gate ${door.id} is already cleared. ${currentLevel().name} is complete.`;
      return;
    }
    if (doorIndex > activeMechanicalDoorIndex) {
      announcements.textContent = `The sequence lock holds Gate ${door.id}. Clear Gate ${mechanicalDoors[activeMechanicalDoorIndex].id} first.`;
      return;
    }
    if (door.opening) {
      announcements.textContent = `Gate ${door.id} is opening. Let its brass gears finish turning.`;
      return;
    }
    if (door.open) {
      door.complete = true;
      activeMechanicalDoorIndex++;
      if (activeMechanicalDoorIndex >= mechanicalDoors.length) {
        auxiliaryDoorOpen = true;
        if (currentLevel().finalEscapement) {
          announcements.textContent = "All three auxiliary gates are clear. Return to the center and engage the master escapement.";
        } else {
          announcements.textContent = `All ${mechanicalDoors.length} brass gates are clear. ${currentLevel().name} is complete.`;
          showOverlay("won");
        }
      } else {
        const nextDoor = mechanicalDoors[activeMechanicalDoorIndex];
        announcements.textContent = currentLevel().emergencyEnergyDrain
          ? `Gate ${door.id} cleared. Gate ${nextDoor.id} is now active; check its node combination and reserve cost.`
          : `Gate ${door.id} cleared. Gate ${nextDoor.id} is now active; check its node combination.`;
      }
      return;
    }
    if (!mechanicalDoorRequirementsMet(door)) {
      const missing = Object.entries(door.requirements)
        .filter(([nodeId, requiredEnergy]) => {
          const node = nodes.find((candidate) => candidate.id === nodeId);
          return !nodeMeetsEnergyRequirement(node, requiredEnergy);
        })
        .map(([nodeId, requiredEnergy]) => {
          const node = nodes.find((candidate) => candidate.id === nodeId);
          const currentEnergy = node ? node.energy.toFixed(1).replace(/\.0$/, "") : "0";
          return `${nodeId} ${currentEnergy}/${requiredEnergy}`;
        });
      announcements.textContent = `Gate ${door.id} needs more node energy: ${missing.join(", ")}.`;
      return;
    }
    const reserveRequired = mechanicalDoorReserveRequirement(door);
    if (emergencyEnergy < reserveRequired) {
      announcements.textContent = `Gate ${door.id} needs ${reserveRequired.toFixed(1)}% reserve for its charge and wind-up; only ${Math.floor(emergencyEnergy)}% remains. Collect a cooling ember.`;
      return;
    }
    if (currentLevel().emergencyEnergyDrain) {
      emergencyEnergy -= door.energyCost;
      updateEmergencyIndicator();
    }
    door.opening = true;
    door.openElapsed = 0;
    playGameSound("door");
    announcements.textContent = currentLevel().emergencyEnergyDrain
      ? `Gate ${door.id} engaged. Its gears are winding open; reserve cost ${door.energyCost}%.`
      : `Gate ${door.id} engaged. Its brass gears are winding open.`;
  }

  function interactWithMasterEscapement() {
    if (masterEscapementActivated) return;
    const activeDoor = mechanicalDoors[activeMechanicalDoorIndex];
    if (activeDoor) {
      announcements.textContent = `The master escapement is locked. Clear Gate ${activeDoor.id} first.`;
      return;
    }
    if (!areNodesCharged()) {
      announcements.textContent = "The master escapement needs all four thermopiles fully charged.";
      return;
    }
    const circuitRequirements = circuitOutstandingRequirements();
    if (circuitRequirements.length) {
      announcements.textContent = `The thermal circuit is not balanced: ${circuitRequirements.join("; ")}.`;
      return;
    }
    const reserveRequired = masterEscapementReserveRequirement();
    if (emergencyEnergy < reserveRequired) {
      announcements.textContent = `The master escapement needs ${reserveRequired.toFixed(1)}% reserve; only ${Math.floor(emergencyEnergy)}% remains. Collect a cooling ember.`;
      return;
    }
    emergencyEnergy -= currentLevel().masterEscapementEnergyCost;
    updateEmergencyIndicator();
    masterEscapementActivated = true;
    masterEscapementActivationElapsed = 0;
    announcements.textContent = "The master escapement is engaging. Hold position as its final gear train synchronizes.";
  }

  function getInteractionTarget() {
    if (state !== "running") return null;
    const targets = [];
    coolingEmbers.forEach((ember) => {
      const distance = Math.hypot(player.x - ember.x, player.y - ember.y);
      if (distance <= player.radius + ember.radius + 16) targets.push({ type: "ember", target: ember, distance });
    });
    nodes.forEach((node) => {
      if (!currentLevel().thermalCircuit && node.energy >= currentLevel().nodeEnergy) return;
      const distance = Math.hypot(player.x - node.x, player.y - node.y);
      if (distance <= player.radius + node.radius + 30) targets.push({ type: "node", target: node, distance });
    });
    circuitSwitches.forEach((circuitSwitch) => {
      const distance = Math.hypot(player.x - circuitSwitch.x, player.y - circuitSwitch.y);
      if (distance <= player.radius + circuitSwitch.radius + 32) {
        targets.push({ type: "switch", target: circuitSwitch, distance });
      }
    });
    if (mechanicalDoors.length) {
      mechanicalDoors.forEach((door) => {
        const distance = Math.hypot(player.x - door.x, player.y - door.y);
        if (distance <= player.radius + door.radius + 18) {
          targets.push({ type: "mechanical-door", target: door, distance });
        }
      });
    } else {
      const door = auxiliaryDoorPosition();
      const doorDistance = Math.hypot(player.x - door.x, player.y - door.y);
      if (doorDistance <= player.radius + door.radius + 18) targets.push({ type: "door", target: door, distance: doorDistance });
    }
    if (currentLevel().finalEscapement) {
      const master = masterEscapementPosition();
      const distance = Math.hypot(player.x - master.x, player.y - master.y);
      if (distance <= player.radius + master.radius + 36) {
        targets.push({ type: "master-escapement", target: master, distance });
      }
    }
    if (auxiliaryDoorOpen && currentLevel().thermalCircuit) {
      const doorTarget = targets.find((target) => target.type === "door");
      if (doorTarget) return doorTarget;
    }
    targets.sort((a, b) => a.distance - b.distance);
    return targets[0] || null;
  }

  function interact() {
    registerPlayerAction();
    const interaction = getInteractionTarget();
    if (!interaction) {
      announcements.textContent = "Move closer to an ember, thermopile pallet, switch, mechanical door, or master escapement.";
      return;
    }
    if (interaction.type === "ember") collectHeat(interaction.target);
    else if (interaction.type === "node") transferHeatToNode(interaction.target);
    else if (interaction.type === "switch") operateCircuitSwitch(interaction.target);
    else if (interaction.type === "mechanical-door") interactWithMechanicalDoor(interaction.target);
    else if (interaction.type === "master-escapement") interactWithMasterEscapement();
    else if (!auxiliaryDoorOpen) {
      const needsCircuit = currentLevel().thermalCircuit;
      const nodesCharged = areNodesCharged();
      if (needsCircuit && nodesCharged) {
        const remaining = circuitOutstandingRequirements();
        announcements.textContent = remaining.length
          ? `The circuit is not ready: ${remaining.join("; ")}.`
          : "The circuit is complete; the auxiliary door is opening.";
        updateAuxiliaryDoor();
      } else {
        announcements.textContent = `The auxiliary door is sealed. Charge all ${nodes.length} pallets first.`;
      }
    } else if (currentLevel().thermalCircuit && doorOpeningElapsed < DOOR_OPEN_ANIMATION_DURATION) {
      announcements.textContent = "The auxiliary door is unlatching. Give the mechanism a moment to finish opening.";
    } else showOverlay("won");
  }

  function spawnEmber() {
    if (currentLevel().emberBudget !== undefined && emberSpawnCount >= currentLevel().emberBudget) {
      return false;
    }
    const { x, y } = findEmberPosition();
    coolingEmbers.push({ x, y, vx: 0, vy: 0, radius: 7, phase: rand(0, Math.PI * 2), life: 0 });
    emberSpawnCount++;
    return true;
  }

  function spawnStarterEmber() {
    let position = { x: width / 2, y: height * 0.72 };
    if (overlapsObstacle(position.x, position.y, player.radius + 12)) position = findEmberPosition();
    coolingEmbers.push({ ...position, vx: 0, vy: 0, radius: 7, phase: rand(0, Math.PI * 2), life: 0 });
  }

  function spawnTrainingEmbers() {
    const centerX = width / 2;
    const centerY = height * 0.52;
    const radius = 44;
    [Math.PI / 10, Math.PI * 9 / 10].forEach((angle) => {
      coolingEmbers.push({
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
        radius: 7,
        phase: rand(0, Math.PI * 2),
        life: 0,
      });
    });
  }

  function spawnHazard() {
    const side = Math.floor(Math.random() * 4);
    const inset = 24;
    let x = side < 2 ? rand(inset, width - inset) : (side === 2 ? inset : width - inset);
    let y = side >= 2 ? rand(70, height - inset) : (side === 0 ? 70 : height - inset);
    if (Math.hypot(x - player.x, y - player.y) < 130) {
      x = x < width / 2 ? width - inset : inset;
      y = y < height / 2 ? height - inset : 70;
    }
    const angle = Math.atan2(player.y - y, player.x - x);
    const speed = rand(48, currentLevel().maxHazardSpeed);
    hazards.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, radius: rand(13, 17), phase: rand(0, 6) });
  }

  function update(dt) {
    if (state !== "running") return;
    if (masterEscapementActivated) {
      gameTime += dt;
      masterEscapementActivationElapsed += dt;
      if (masterEscapementActivationElapsed >= MASTER_ESCAPEMENT_ACTIVATION_DURATION) showOverlay("won");
      return;
    }
    elapsed += dt;
    gameTime += dt;
    if (elapsed >= currentLevel().duration) {
      elapsed = currentLevel().duration;
      lossReason = "time";
      updateEmergencyIndicator();
      showOverlay("lost");
      return;
    }
    if (currentLevel().emergencyEnergyDrain) {
      emergencyEnergy = Math.max(0, emergencyEnergy - dt * currentLevel().emergencyEnergyDrain);
      updateEmergencyIndicator();
      if (emergencyEnergy <= 0) {
        lossReason = "energy";
        showOverlay("lost");
        return;
      }
    }
    if (currentLevel().rotateGears && gameTime >= nextGearSoundAt) {
      playGameSound("gear");
      nextGearSoundAt = gameTime + 2.4;
    }

    let dx = 0;
    let dy = 0;
    if (keys.has("arrowleft") || keys.has("a") || keys.has("left")) dx -= 1;
    if (keys.has("arrowright") || keys.has("d") || keys.has("right")) dx += 1;
    if (keys.has("arrowup") || keys.has("w") || keys.has("up")) dy -= 1;
    if (keys.has("arrowdown") || keys.has("s") || keys.has("down")) dy += 1;
    if (dx && dy) { dx *= Math.SQRT1_2; dy *= Math.SQRT1_2; }

    const acceleration = 1500 * dt;
    const friction = (currentLevel().gravityRotation ? 260 : 1700) * dt;
    if (dx) player.velocityX += dx * acceleration;
    else player.velocityX = player.velocityX > 0
      ? Math.max(0, player.velocityX - friction)
      : Math.min(0, player.velocityX + friction);
    if (dy) player.velocityY += dy * acceleration;
    else player.velocityY = player.velocityY > 0
      ? Math.max(0, player.velocityY - friction)
      : Math.min(0, player.velocityY + friction);
    if (currentLevel().gravityRotation) {
      const gravity = currentGravityVector();
      player.velocityX += gravity.x * GRAVITY_ACCELERATION * dt;
      player.velocityY += gravity.y * GRAVITY_ACCELERATION * dt;
    }
    const speed = Math.hypot(player.velocityX, player.velocityY);
    if (speed > player.speed) {
      player.velocityX *= player.speed / speed;
      player.velocityY *= player.speed / speed;
    }

    const oldX = player.x;
    const oldY = player.y;
    movePlayer(player.velocityX * dt, player.velocityY * dt);
    const movedX = player.x - oldX;
    const movedY = player.y - oldY;
    player.moving = Math.hypot(movedX, movedY) > 0.2;
    player.animationTime += dt;
    const movementTarget = player.moving ? 1 : 0;
    player.movementBlend += (movementTarget - player.movementBlend) * Math.min(1, dt * 9);
    if (player.moving) {
      const distance = Math.hypot(movedX, movedY);
      player.facingX = movedX / distance;
      player.facingY = movedY / distance;
    }
    player.invulnerable = Math.max(0, player.invulnerable - dt);

    nodes.forEach((node) => {
      node.flash = Math.max(0, node.flash - dt);
      node.pulse = Math.max(0, node.pulse - dt * 1.8);
      node.sequenceError = Math.max(0, node.sequenceError - dt);
    });
    circuitSequenceError = Math.max(0, circuitSequenceError - dt);
    emberClock -= dt;
    hazardClock -= dt;
    const hasEmberBudget = currentLevel().emberBudget === undefined
      || emberSpawnCount < currentLevel().emberBudget;
    if (!currentLevel().fixedEmbers && hasEmberBudget && emberClock <= 0 && coolingEmbers.length < (currentLevel().maxEmbers || 6)) {
      spawnEmber();
      emberClock = rand(1.05, 1.55);
    }
    if (hazardClock <= 0 && hazards.length < currentLevel().maxHazards) {
      spawnHazard();
      hazardClock = Math.max(1.3, rand(currentLevel().hazardInterval - 0.45, currentLevel().hazardInterval + 0.45) - totalHeatCollected * 0.025);
    }
    updateMainspringCoils(dt);
    updateThermalCircuit(dt);
    const activeDoor = mechanicalDoors[activeMechanicalDoorIndex];
    if (activeDoor?.opening) {
      activeDoor.openElapsed = reducedMotion
        ? DOOR_OPEN_ANIMATION_DURATION
        : Math.min(DOOR_OPEN_ANIMATION_DURATION, activeDoor.openElapsed + dt);
      if (activeDoor.openElapsed >= DOOR_OPEN_ANIMATION_DURATION) {
        activeDoor.opening = false;
        activeDoor.open = true;
        announcements.textContent = `Gate ${activeDoor.id} is open. Press E at its entrance to clear it.`;
      }
    }
    if (auxiliaryDoorOpen) {
      doorOpeningElapsed = reducedMotion
        ? DOOR_OPEN_ANIMATION_DURATION
        : Math.min(DOOR_OPEN_ANIMATION_DURATION, doorOpeningElapsed + dt);
    }

    coolingEmbers.forEach((ember) => {
      ember.life += dt;
      if (currentLevel().gravityRotation) moveLooseObject(ember, dt, 80);
    });
    updateEmberParticles(dt);
    hazards.forEach((hazard) => {
      hazard.phase += dt * 3;
      const angle = Math.atan2(player.y - hazard.y, player.x - hazard.x);
      hazard.vx += Math.cos(angle) * 10 * dt;
      hazard.vy += Math.sin(angle) * 10 * dt;
      if (currentLevel().gravityRotation) {
        moveLooseObject(hazard, dt, currentLevel().maxHazardSpeed + 18, 0.72);
      } else {
        hazard.x += hazard.vx * dt;
        hazard.y += hazard.vy * dt;
      }
      const speed = Math.hypot(hazard.vx, hazard.vy);
      if (speed > currentLevel().maxHazardSpeed + 8) {
        const speedLimit = currentLevel().maxHazardSpeed + 8;
        hazard.vx *= speedLimit / speed;
        hazard.vy *= speedLimit / speed;
      }
    });

    if (player.invulnerable <= 0) {
      for (let index = hazards.length - 1; index >= 0; index--) {
        const hazard = hazards[index];
        if (Math.hypot(player.x - hazard.x, player.y - hazard.y) < player.radius + hazard.radius) {
          hazards.splice(index, 1);
          health--;
          player.invulnerable = 1.35;
          announcements.textContent = `${health} ${health === 1 ? "life" : "lives"} remaining.`;
          if (health <= 0) { lossReason = "health"; showOverlay("lost"); return; }
          break;
        }
      }
    }
    if (state === "running" && coilState === "slipping" && player.invulnerable <= 0) {
      const coil = mainspringCoils[activeCoilIndex];
      if (Math.hypot(player.x - coil.x, player.y - coil.y) < player.radius + coil.radius) {
        knockPlayerAwayFromCoil(coil);
        health--;
        player.invulnerable = 1.5;
        playMainspringSound("impact");
        announcements.textContent = `The slipping coil knocked you clear of its track. Reposition away from the next rail. ${health} ${health === 1 ? "life" : "lives"} remaining.`;
        if (health <= 0) { lossReason = "health"; showOverlay("lost"); return; }
      }
    }
  }

  function roundedRect(x, y, w, h, radius) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
  }

  function drawGear(x, y, radius, rotation, teeth = 10) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    for (let index = 0; index < teeth * 2; index++) {
      const angle = index * Math.PI / teeth;
      const r = index % 2 === 0 ? radius : radius * 0.82;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (index === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = "#292216";
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = "#725b35";
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.54, 0, Math.PI * 2);
    ctx.fillStyle = "#15130f";
    ctx.fill();
    ctx.strokeStyle = "#604d2e";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = "#9c7944";
    ctx.fill();
    ctx.restore();
  }

  function drawMasterEscapement() {
    if (!currentLevel().finalEscapement) return;
    const master = masterEscapementPosition();
    const { x, y, radius } = master;
    const rotation = reducedMotion ? 0 : gameTime;
    const activated = masterEscapementActivated;
    const pulse = reducedMotion ? 0.78 : 0.7 + Math.sin(gameTime * 2.4) * 0.08;
    const glow = ctx.createRadialGradient(x, y, radius * 0.1, x, y, radius * 2.2);
    glow.addColorStop(0, `rgba(255, 137, 52, ${activated ? 0.42 : pulse * 0.27})`);
    glow.addColorStop(0.38, `rgba(190, 83, 31, ${activated ? 0.2 : pulse * 0.12})`);
    glow.addColorStop(1, "rgba(181, 75, 29, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, radius * 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.08, 0, Math.PI * 2);
    const casing = ctx.createRadialGradient(-radius * 0.3, -radius * 0.42, 2, 0, 0, radius * 1.1);
    casing.addColorStop(0, "#654b2a");
    casing.addColorStop(0.58, "#30271b");
    casing.addColorStop(1, "#17140f");
    ctx.fillStyle = casing;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = activated ? "#ffbd69" : "#b68a4d";
    ctx.shadowColor = activated ? "#ff8e3d" : "#c17e39";
    ctx.shadowBlur = activated ? 24 : 9;
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.01, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(245, 196, 115, .8)";
    ctx.lineWidth = 1;
    ctx.stroke();
    for (let index = 0; index < 32; index++) {
      const angle = index * Math.PI / 16 + rotation * 0.12;
      const outer = radius * 1.02;
      const inner = radius * (index % 4 === 0 ? 0.91 : 0.96);
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
      ctx.strokeStyle = index % 4 === 0 ? "#e5b66d" : "#9b7542";
      ctx.lineWidth = index % 4 === 0 ? 1.4 : 0.7;
      ctx.stroke();
    }

    drawGear(0, 0, radius * 0.88, rotation * 0.32, 28);
    drawGear(-radius * 0.43, -radius * 0.18, radius * 0.23, -rotation * 0.9, 12);
    drawGear(radius * 0.43, -radius * 0.18, radius * 0.23, rotation * 0.9, 12);
    drawGear(0, 0, radius * 0.42, -rotation * 0.72, 18);

    const swing = reducedMotion ? 0 : Math.sin(gameTime * (activated ? 6 : 2.6)) * radius * (activated ? 0.28 : 0.16);
    const pivotY = radius * 0.13;
    const pendulumY = radius * 0.78;
    ctx.beginPath();
    ctx.moveTo(0, pivotY);
    ctx.lineTo(swing, pendulumY);
    ctx.strokeStyle = "#e9c27b";
    ctx.lineWidth = Math.max(2, radius * 0.045);
    ctx.lineCap = "round";
    ctx.shadowColor = "#fa9c45";
    ctx.shadowBlur = activated ? 12 : 4;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(swing, pendulumY, radius * 0.12, 0, Math.PI * 2);
    ctx.fillStyle = activated ? "#ffc77a" : "#c08a49";
    ctx.fill();
    ctx.strokeStyle = "#f4d493";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, pivotY, radius * 0.09, 0, Math.PI * 2);
    ctx.fillStyle = "#ffd48a";
    ctx.fill();
    ctx.restore();

    const ready = finalEscapementRequirementsMet();
    ctx.save();
    ctx.font = "7px 'DM Mono', Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = activated ? "#ffe0a6" : ready ? "#ffc36f" : "#b4925e";
    ctx.fillText(
      activated ? "ESCAPEMENT SYNCHRONIZED" : ready ? "MASTER READY · PRESS E" : "MASTER ESCAPEMENT",
      x,
      y - radius * 1.21,
    );
    ctx.restore();
  }

  function drawArenaBoundary() {
    const bounds = arenaBounds();
    const right = bounds.right;
    const bottom = bounds.bottom;
    const corner = 18;
    ctx.save();
    ctx.strokeStyle = highContrast ? "rgba(216, 179, 112, .62)" : "rgba(151, 113, 56, .32)";
    ctx.lineWidth = 1;
    ctx.strokeRect(bounds.left + 0.5, bounds.top + 0.5, right - bounds.left - 1, bottom - bounds.top - 1);
    ctx.strokeStyle = "rgba(203, 151, 80, .62)";
    ctx.lineWidth = 1.4;
    [
      [bounds.left, bounds.top, 1, 1],
      [right, bounds.top, -1, 1],
      [bounds.left, bottom, 1, -1],
      [right, bottom, -1, -1],
    ].forEach(([x, y, horizontal, vertical]) => {
      ctx.beginPath();
      ctx.moveTo(x + horizontal * corner, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + vertical * corner);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + horizontal * 4, y + vertical * 4, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = "#b98b4e";
      ctx.fill();
    });
    ctx.restore();
  }

  function circuitRouteStatus(route) {
    if (route.damaged) return "damaged";
    const circuitSwitch = route.switchId
      ? circuitSwitches.find((candidate) => candidate.id === route.switchId)
      : null;
    if (route.blockedAt && !circuitSwitch?.active) return "inactive";
    const from = nodes.find((node) => node.id === route.from);
    const to = nodes.find((node) => node.id === route.to);
    if (circuitSwitch) {
      const source = circuitSwitch.direction > 0 ? from : to;
      return source?.energy > 0 ? "active" : "inactive";
    }
    return from?.energy > 0 || to?.energy > 0 ? "active" : "inactive";
  }

  function traceThermalRoute(route) {
    const points = route.points.map((point) => ({ x: width * point.x, y: height * point.y }));
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let index = 0; index < points.length - 1; index++) {
      const start = points[index];
      const end = points[index + 1];
      if (route.damaged && index === route.breakSegment) {
        const gapStart = 0.39;
        const gapEnd = 0.61;
        ctx.lineTo(start.x + (end.x - start.x) * gapStart, start.y + (end.y - start.y) * gapStart);
        ctx.moveTo(start.x + (end.x - start.x) * gapEnd, start.y + (end.y - start.y) * gapEnd);
      }
      ctx.lineTo(end.x, end.y);
    }
    ctx.stroke();
  }

  function drawThermalJunction(point, color, size = 6) {
    const x = width * point.x;
    const y = height * point.y;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, size + 3, 0, Math.PI * 2);
    ctx.fillStyle = "#21180f";
    ctx.fill();
    ctx.strokeStyle = "#8b693e";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 7;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fillStyle = "#f4d294";
    ctx.fill();
    ctx.restore();
  }

  function drawCircuitBlockage(circuitSwitch) {
    const { x, y, active } = circuitSwitch;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.fillStyle = "#1a130d";
    ctx.fill();
    ctx.strokeStyle = active ? "#e7a458" : "#c29450";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    if (active) {
      ctx.moveTo(x - 6, y);
      ctx.lineTo(x + 6, y);
      ctx.moveTo(x, y - 6);
      ctx.lineTo(x, y + 6);
    } else {
      ctx.moveTo(x - 6, y - 6);
      ctx.lineTo(x + 6, y + 6);
      ctx.moveTo(x + 6, y - 6);
      ctx.lineTo(x - 6, y + 6);
    }
    ctx.strokeStyle = active ? "#f5b761" : "#d05e48";
    ctx.lineWidth = active ? 2 : 2.4;
    ctx.stroke();
    ctx.font = "6px 'DM Mono', Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = active ? "#e7a458" : "#d18b63";
    ctx.fillText(active ? `${circuitSwitchFlowLabel(circuitSwitch)} / E` : `${circuitSwitch.id} / E`, x, y + 13);
    ctx.restore();
  }

  function drawCircuitSequenceIndicator() {
    ctx.save();
    const x = width / 2 - 43;
    const y = width < 560 ? 43 : 30;
    ctx.font = "6px 'DM Mono', Consolas, monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#bda176";
    ctx.fillText("SEQ", x, y);
    const slotsStart = x + 19;
    const slotWidth = 10;
    const sequence = activeThermalNodeSequence();
    sequence.forEach((_, index) => {
      const slotX = slotsStart + index * 13;
      const isComplete = index < circuitSequenceProgress;
      const isNext = index === circuitSequenceProgress && circuitSequenceError <= 0;
      roundedRect(slotX, y - 5, slotWidth, 10, 2);
      ctx.fillStyle = isComplete
        ? "rgba(232, 153, 72, .7)"
        : isNext
          ? `rgba(233, 160, 83, ${0.2 + Math.sin(ambientTime * 4) * 0.08})`
          : "rgba(56, 44, 29, .55)";
      ctx.fill();
      ctx.strokeStyle = isComplete ? "#dfa052" : isNext ? "#b98449" : "#685638";
      ctx.stroke();
    });
    const statusText = circuitSequenceError > 0
      ? "RESET"
      : `${circuitSequenceProgress}/${sequence.length}`;
    ctx.font = "6px 'DM Mono', Consolas, monospace";
    ctx.textAlign = "left";
    ctx.fillStyle = circuitSequenceError > 0 ? "#e17b5d" : "#c5a16b";
    ctx.fillText(statusText, slotsStart + sequence.length * 13 + 3, y);
    ctx.restore();
  }

  function drawThermalCircuit() {
    if (!currentLevel().thermalCircuit) return;
    const colors = {
      active: "#ff9d4c",
      inactive: "#76603e",
      damaged: "#c94f48",
    };

    activeThermalCircuitRoutes().forEach((route) => {
      const routeColor = colors[circuitRouteStatus(route)];
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 13;
      ctx.strokeStyle = "#17120d";
      traceThermalRoute(route);
      ctx.lineWidth = 9;
      ctx.strokeStyle = "#70512e";
      traceThermalRoute(route);
      ctx.lineWidth = 4;
      ctx.strokeStyle = route.damaged ? "#c94f48" : routeColor;
      ctx.setLineDash(route.damaged ? [6, 5] : []);
      ctx.shadowColor = routeColor;
      ctx.shadowBlur = routeColor === colors.active ? 9 : 0;
      traceThermalRoute(route);
      ctx.setLineDash([]);
      ctx.shadowBlur = 0;

      if (route.damaged) {
        const start = route.points[route.breakSegment];
        const end = route.points[route.breakSegment + 1];
        const x = width * (start.x + (end.x - start.x) * 0.5);
        const y = height * (start.y + (end.y - start.y) * 0.5);
        const spark = 0.65 + Math.sin(ambientTime * 9) * 0.25;
        ctx.globalAlpha = spark;
        ctx.fillStyle = "#ffb05d";
        ctx.shadowColor = "#e55343";
        ctx.shadowBlur = 8;
        for (let index = 0; index < 3; index++) {
          const angle = ambientTime * 2 + index * Math.PI * 2 / 3;
          ctx.beginPath();
          ctx.arc(x + Math.cos(angle) * (4 + index), y + Math.sin(angle) * (4 + index), 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
        ctx.font = "6px 'DM Mono', Consolas, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillStyle = "#e99467";
        ctx.fillText(`LEAK ${thermalHeatLeaked.toFixed(1)}`, x, y - 9);
      }
      ctx.restore();
    });

    activeThermalCircuitRoutes().forEach((route) => {
      const color = colors[circuitRouteStatus(route)];
      route.junctions.forEach((junction) => drawThermalJunction(junction, color, 4));
      if (route.switchId) {
        const circuitSwitch = circuitSwitches.find((candidate) => candidate.id === route.switchId);
        if (circuitSwitch) drawCircuitBlockage(circuitSwitch);
      }
    });

    const damagedRoute = activeThermalCircuitRoutes().find((route) => route.damaged);
    if (damagedRoute) {
      const start = damagedRoute.points[damagedRoute.breakSegment];
      const end = damagedRoute.points[damagedRoute.breakSegment + 1];
      drawThermalJunction({
        x: (start.x + end.x) / 2,
        y: (start.y + end.y) / 2,
      }, colors.damaged, 3);
    }

    ctx.save();
    roundedRect(16, 64, 177, 19, 3);
    ctx.fillStyle = "rgba(18, 14, 10, .88)";
    ctx.fill();
    ctx.font = "6px 'DM Mono', Consolas, monospace";
    ctx.textBaseline = "middle";
    [
      { label: "ACTIVE", color: colors.active },
      { label: "INACTIVE", color: colors.inactive },
      { label: "DAMAGED", color: colors.damaged },
    ].forEach((item, index) => {
      const x = 23 + index * 58;
      ctx.beginPath();
      ctx.arc(x, 73.5, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = item.color;
      ctx.fill();
      ctx.fillStyle = "#c9b18b";
      ctx.fillText(item.label, x + 5, 74);
    });
    ctx.restore();
  }

  function drawMechanicalObstacles(gearTime) {
    obstacles.forEach((obstacle) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(obstacle.x, obstacle.y, obstacle.radius + 5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(181, 136, 69, .34)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.arc(obstacle.x, obstacle.y, obstacle.radius + 8, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(181, 136, 69, .2)";
      ctx.stroke();
      ctx.setLineDash([]);
      drawGear(
        obstacle.x,
        obstacle.y,
        obstacle.radius,
        obstacle.rotation + (reducedMotion ? 0 : gearTime * obstacle.speed),
        obstacle.teeth,
      );
      ctx.restore();
    });
  }

  function drawBackground() {
    const shouldRotateGears = state === "menu" || currentLevel().rotateGears;
    const gearTime = reducedMotion || !shouldRotateGears
      ? 0
      : state === "running" || state === "paused"
        ? gameTime
        : ambientTime;
    const gradient = ctx.createRadialGradient(width * 0.51, height * 0.52, 4, width * 0.51, height * 0.52, Math.max(width, height) * 0.76);
    gradient.addColorStop(0, "#21190f");
    gradient.addColorStop(0.52, "#15130f");
    gradient.addColorStop(1, "#0e0d0b");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.globalAlpha = 0.48;
    particles.forEach((particle) => {
      const x = particle.x / 1000 * width;
      const y = particle.y / 700 * height;
      const alpha = 0.2 + (Math.sin(ambientTime * 1.2 + particle.phase) + 1) * 0.18;
      ctx.fillStyle = `rgba(218, 164, 87, ${alpha})`;
      ctx.fillRect(x, y, particle.size, particle.size);
    });
    ctx.restore();

    ambientEmbers.forEach((ember) => {
      const x = ember.x / 1000 * width + Math.sin(ambientTime * 0.45 + ember.phase) * 12;
      const y = (ember.y / 1000 * height - ambientTime * (5 + ember.size) + height * 2) % height;
      const flicker = 0.55 + (Math.sin(ambientTime * 2.3 + ember.phase) + 1) * 0.2;
      const radius = 9 + ember.size * 5;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, `rgba(255, 178, 83, ${flicker * 0.55})`);
      glow.addColorStop(0.25, `rgba(229, 111, 42, ${flicker * 0.22})`);
      glow.addColorStop(1, "rgba(229, 111, 42, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 204, 121, ${flicker})`;
      ctx.beginPath();
      ctx.arc(x, y, ember.size, 0, Math.PI * 2);
      ctx.fill();
    });

    const dialRadius = Math.min(width, height) * 0.39;
    const centerX = width * 0.5;
    const centerY = height * 0.52;
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.strokeStyle = "rgba(151, 113, 56, .17)";
    ctx.lineWidth = 1;
    [dialRadius, dialRadius * 0.88, dialRadius * 0.64, dialRadius * 0.4].forEach((radius) => {
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
    });
    for (let index = 0; index < 60; index++) {
      const angle = index / 60 * Math.PI * 2 - Math.PI / 2;
      const major = index % 5 === 0;
      const outer = dialRadius - 5;
      const inner = outer - (major ? 11 : 5);
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
      ctx.lineWidth = major ? 1.2 : 0.65;
      ctx.strokeStyle = major ? "rgba(183, 135, 67, .42)" : "rgba(151, 113, 56, .2)";
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.76;
    gears.forEach((gear, index) => {
      const angle = gear.angle + gearTime * gear.speed;
      const x = centerX + Math.cos(angle) * gear.orbit;
      const y = centerY + Math.sin(angle) * gear.orbit;
      drawGear(x, y, gear.radius, -gearTime * gear.speed * 0.6, 8 + (index % 3) * 2);
    });
    ctx.restore();
    if (state !== "menu") {
      drawThermalCircuit();
    }
    drawMechanicalObstacles(gearTime);

    ctx.save();
    ctx.setLineDash([2, 7]);
    ctx.strokeStyle = "rgba(211, 140, 62, .2)";
    ctx.beginPath();
    ctx.arc(centerX, centerY, Math.max(18, dialRadius * 0.24), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawCoolingEmber(ember) {
    const motionTime = reducedMotion ? 0 : gameTime;
    const pulse = 1 + Math.sin(motionTime * 4 + ember.phase) * 0.14;
    const radius = 7 * pulse;
    const glow = ctx.createRadialGradient(ember.x, ember.y, 1, ember.x, ember.y, 25 * pulse);
    glow.addColorStop(0, "rgba(255, 214, 143, .95)");
    glow.addColorStop(0.2, "rgba(122, 224, 217, .58)");
    glow.addColorStop(1, "rgba(65, 156, 162, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(ember.x, ember.y, 25 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(ember.x, ember.y);
    ctx.rotate(motionTime * 1.4 + ember.phase);
    ctx.fillStyle = "#a9f0e2";
    ctx.strokeStyle = "#f4d293";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -radius);
    ctx.lineTo(radius * 0.65, 0);
    ctx.lineTo(0, radius);
    ctx.lineTo(-radius * 0.65, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 2.4, 0, Math.PI * 2);
    ctx.fillStyle = "#ffb15e";
    ctx.shadowColor = "#ff9d45";
    ctx.shadowBlur = 7;
    ctx.fill();
    ctx.restore();
  }

  function drawThermopileNode(node) {
    const progress = node.energy / currentLevel().nodeEnergy;
    const expectedNode = currentLevel().thermalCircuit
      ? activeThermalNodeSequence()[circuitSequenceProgress]
      : null;
    const glowRadius = node.radius + 22 + node.flash * 20;
    const glow = ctx.createRadialGradient(node.x, node.y, 2, node.x, node.y, glowRadius);
    glow.addColorStop(0, `rgba(255, 159, 65, ${0.12 + node.flash * 0.32 + progress * 0.12})`);
    glow.addColorStop(1, "rgba(226, 117, 48, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(node.x, node.y, glowRadius, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    if (node.pulse > 0) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius + 5 + (1 - node.pulse) * 14, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 188, 98, ${node.pulse * 0.75})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius + 4, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(196, 151, 83, .5)";
    ctx.lineWidth = 1;
    ctx.stroke();
    if (currentLevel().thermalCircuit) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius + 13, 0, Math.PI * 2);
      ctx.setLineDash(node.activated ? [] : [2, 4]);
      ctx.strokeStyle = node.sequenceError > 0
        ? `rgba(218, 91, 67, ${Math.min(1, node.sequenceError)})`
        : node.activated
          ? "rgba(239, 177, 91, .9)"
          : node.id === expectedNode
            ? `rgba(255, 190, 104, ${0.42 + Math.sin(ambientTime * 4) * 0.18})`
            : "rgba(117, 91, 53, .28)";
      ctx.lineWidth = node.id === expectedNode && !node.activated ? 1.8 : 1;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const nodeRotation = reducedMotion || !currentLevel().rotateGears
      ? 0
      : gameTime * (node.id === "A" ? 0.32 : -0.32);
    drawGear(node.x, node.y, node.radius, nodeRotation, 12);

    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius + 8, -Math.PI / 2, Math.PI * 1.5);
    ctx.strokeStyle = "rgba(94, 76, 49, .85)";
    ctx.lineWidth = 3;
    ctx.stroke();
    if (progress > 0) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius + 8, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
      ctx.strokeStyle = node.flash > 0 ? "#ffe0a2" : "#f2a34f";
      ctx.lineWidth = 3;
      ctx.shadowColor = "#f58d3a";
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    ctx.beginPath();
    ctx.arc(node.x, node.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = progress > 0 ? "#f8b45d" : "#51412a";
    ctx.fill();
    if (node.flash > 0) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "#fff0c2";
      ctx.fill();
    }

    ctx.font = currentLevel().thermalCircuit ? "7px 'DM Mono', Consolas, monospace" : "8px 'DM Mono', Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = highContrast ? "#f6d79a" : "#c2a16b";
    const energyText = currentLevel().thermalCircuit
      ? ` ${node.energy.toFixed(1)}/${currentLevel().nodeEnergy}`
      : "";
    ctx.fillText(`PALLET ${node.id}${energyText}`, node.x, node.y - node.radius - 16);
    const pipSpacing = 8;
    const pipStart = node.x - ((currentLevel().nodeEnergy - 1) * pipSpacing) / 2;
    const nodeFullThreshold = currentLevel().nodeEnergy
      - (currentLevel().thermalCircuit ? 0.001 : 0);
    for (let index = 0; index < currentLevel().nodeEnergy; index++) {
      ctx.beginPath();
      ctx.arc(pipStart + index * pipSpacing, node.y + node.radius + 11, 2.2, 0, Math.PI * 2);
      const wholeEnergy = node.energy >= nodeFullThreshold
        ? currentLevel().nodeEnergy
        : Math.floor(node.energy);
      ctx.fillStyle = index < wholeEnergy ? "#ffb259" : "#554831";
      ctx.fill();
      if (index === wholeEnergy && node.energy > wholeEnergy) {
        ctx.beginPath();
        ctx.arc(pipStart + index * pipSpacing, node.y + node.radius + 11, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 178, 89, ${node.energy - wholeEnergy})`;
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function auxiliaryDoorPosition() {
    const activeDoor = mechanicalDoors[activeMechanicalDoorIndex];
    if (activeDoor) return { x: activeDoor.x, y: activeDoor.y, radius: 32 };
    const bounds = arenaBounds();
    return { x: width / 2, y: bounds.bottom - 18, radius: 32 };
  }

  function masterEscapementPosition() {
    return {
      x: width * 0.5,
      y: height * 0.52,
      radius: Math.min(width, height) * 0.115,
    };
  }

  function drawMechanicalAuxiliaryDoors() {
    mechanicalDoors.forEach((door, index) => {
      const current = index === activeMechanicalDoorIndex;
      const requirementsMet = mechanicalDoorRequirementsMet(door);
      const hasReserveSystem = Boolean(currentLevel().emergencyEnergyDrain);
      const reserveReady = !hasReserveSystem
        || emergencyEnergy >= mechanicalDoorReserveRequirement(door);
      const progress = door.open
        ? 1
        : door.opening
          ? clamp(door.openElapsed / DOOR_OPEN_ANIMATION_DURATION, 0, 1)
          : 0;
      const easedProgress = progress * progress * (3 - 2 * progress);
      const status = door.complete || index < activeMechanicalDoorIndex
        ? "CLEARED"
        : !current
          ? "SEQ LOCK"
          : door.opening
            ? "OPENING"
            : door.open
              ? "OPEN"
              : !requirementsMet
                ? "CHARGE"
                : !reserveReady
                  ? "RESERVE"
                  : "READY";
      const statusColor = status === "CLEARED" || status === "OPEN"
        ? "#9cc78c"
        : status === "READY" || status === "OPENING"
          ? "#ffc875"
          : status === "SEQ LOCK"
            ? "#d16d58"
            : "#9b8764";
      const x = door.x;
      const y = door.y;
      const doorWidth = 68;
      const doorHeight = 38;

      ctx.save();
      const indicatorWidth = Math.min(104, width * 0.28);
      roundedRect(x - indicatorWidth / 2, y - 78, indicatorWidth, 45, 3);
      ctx.fillStyle = "rgba(20, 16, 11, .94)";
      ctx.fill();
      ctx.strokeStyle = "rgba(128, 97, 58, .78)";
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y - 72, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = statusColor;
      ctx.shadowColor = statusColor;
      ctx.shadowBlur = current && !door.complete ? 8 : 2;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "7px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = statusColor;
      ctx.fillText(`GATE ${door.id} · ${status}`, x, y - 61);
      const requirementLabel = Object.entries(door.requirements)
        .map(([nodeId, requiredEnergy]) => {
          const node = nodes.find((candidate) => candidate.id === nodeId);
          const energy = node ? node.energy.toFixed(1).replace(/\.0$/, "") : "0";
          return `${nodeId}${energy}/${requiredEnergy}`;
        })
        .join(" ");
      ctx.font = Object.keys(door.requirements).length >= 4
        ? "5.5px 'DM Mono', Consolas, monospace"
        : "7px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = requirementsMet ? "#e5c998" : "#a28c68";
      ctx.fillText(requirementLabel, x, y - 51);
      ctx.fillStyle = reserveReady ? "#d5b57d" : "#d57961";
      const windUpReserve = (mechanicalDoorReserveRequirement(door) - door.energyCost).toFixed(1);
      ctx.fillText(
        hasReserveSystem ? `PAY ${door.energyCost}% + ${windUpReserve}% WIND` : "NODE-POWERED LOCK",
        x,
        y - 42,
      );

      roundedRect(x - doorWidth / 2, y - doorHeight / 2, doorWidth, doorHeight, 5);
      const frame = ctx.createLinearGradient(x - doorWidth / 2, y, x + doorWidth / 2, y);
      frame.addColorStop(0, "#75532e");
      frame.addColorStop(0.5, "#bd8b4e");
      frame.addColorStop(1, "#75532e");
      ctx.fillStyle = frame;
      ctx.fill();
      ctx.strokeStyle = statusColor;
      ctx.lineWidth = current ? 1.5 : 1;
      ctx.stroke();

      roundedRect(x - 22, y - 22 - easedProgress * 27, 44, 34, 3);
      const panel = ctx.createLinearGradient(x - 22, y - 22, x + 22, y + 12);
      panel.addColorStop(0, door.open ? "#3d3020" : "#37291a");
      panel.addColorStop(0.5, door.open ? "#59402a" : "#80613a");
      panel.addColorStop(1, door.open ? "#30271e" : "#4c3924");
      ctx.fillStyle = panel;
      ctx.fill();
      ctx.strokeStyle = door.open ? "#c39a60" : "#997345";
      ctx.lineWidth = 0.8;
      ctx.stroke();
      if (!door.open) {
        ctx.strokeStyle = "#b28a52";
        ctx.lineWidth = 1;
        for (let offset = -12; offset <= 12; offset += 12) {
          ctx.beginPath();
          ctx.moveTo(x + offset, y - 18 - easedProgress * 27);
          ctx.lineTo(x + offset, y + 8 - easedProgress * 27);
          ctx.stroke();
        }
      } else {
        const aperture = ctx.createLinearGradient(x, y - 22, x, y + 12);
        aperture.addColorStop(0, "#ffd98e");
        aperture.addColorStop(0.4, "#d46e35");
        aperture.addColorStop(1, "#231a13");
        roundedRect(x - 18, y - 19, 36, 27, 2);
        ctx.fillStyle = aperture;
        ctx.fill();
      }

      const gearRotation = reducedMotion ? 0 : gameTime * (door.opening ? 5 : 0.7);
      drawGear(x - 31, y - 5, 8, gearRotation, 10);
      drawGear(x + 31, y - 5, 8, -gearRotation, 10);
      if (current && !door.complete) {
        ctx.beginPath();
        ctx.arc(x, y + 14, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = door.open || door.opening ? "#ffd28c" : statusColor;
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function drawAuxiliaryDoor() {
    if (mechanicalDoors.length) {
      drawMechanicalAuxiliaryDoors();
      return;
    }
    const door = auxiliaryDoorPosition();
    const x = door.x;
    const y = door.y;
    const doorWidth = 58;
    const doorHeight = 38;
    const rawOpenProgress = currentLevel().thermalCircuit
      ? clamp(doorOpeningElapsed / DOOR_OPEN_ANIMATION_DURATION, 0, 1)
      : 1;
    const openProgress = rawOpenProgress * rawOpenProgress * (3 - 2 * rawOpenProgress);
    ctx.save();
    if (auxiliaryDoorOpen) {
      const glowRadius = 34 + openProgress * 24;
      const glow = ctx.createRadialGradient(x, y, 2, x, y, glowRadius);
      glow.addColorStop(0, `rgba(255, 151, 57, ${0.18 + openProgress * 0.3})`);
      glow.addColorStop(1, "rgba(255, 117, 39, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
      ctx.fill();
      roundedRect(x - doorWidth / 2, y - doorHeight / 2, doorWidth, doorHeight, 5);
      ctx.fillStyle = "#9c6d39";
      ctx.fill();
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, 0.16 + openProgress * 0.84);
      roundedRect(-21, -15, 42, 30, 3);
      const portal = ctx.createLinearGradient(0, -15, 0, 15);
      portal.addColorStop(0, "#ffcd76");
      portal.addColorStop(0.4, "#d96631");
      portal.addColorStop(1, "#34251a");
      ctx.fillStyle = portal;
      ctx.fill();
      ctx.strokeStyle = "#f4c27a";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
      if (openProgress < 1) {
        ctx.beginPath();
        ctx.arc(x, y, 23 + openProgress * 12, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 188, 100, ${0.5 * (1 - openProgress)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.font = "7px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = openProgress < 1 ? "#edb96e" : "#fff0c9";
      ctx.fillText(openProgress < 1 ? "UNLATCHING" : "OPEN", x, y + 22);
    } else {
      roundedRect(x - doorWidth / 2, y - doorHeight / 2, doorWidth, doorHeight, 4);
      ctx.fillStyle = "#221b12";
      ctx.fill();
      ctx.strokeStyle = "#80613a";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.strokeStyle = "#59442a";
      ctx.lineWidth = 1;
      for (let offset = -17; offset <= 17; offset += 11) {
        ctx.beginPath();
        ctx.moveTo(x + offset, y - 13);
        ctx.lineTo(x + offset, y + 13);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#b58b50";
      ctx.fill();
      ctx.strokeStyle = "#f0ca82";
      ctx.stroke();
      ctx.font = "7px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#9d8660";
      ctx.fillText("SEALED", x, y + 22);
    }
    ctx.restore();
  }

  function drawInteractionPrompt() {
    const interaction = getInteractionTarget();
    if (!interaction) return;
    let label;
    if (interaction.type === "ember") {
      const needsRoom = storedHeat + 1 > HEAT_CAPACITY + 0.000001;
      if (needsRoom) {
        label = currentLevel().thermalCircuit ? "FEED PALLET A FIRST" : "HEAT STORE FULL";
      } else {
        label = "E  DRAW HEAT";
      }
    } else if (interaction.type === "node") {
      if (currentLevel().thermalCircuit) {
        if (interaction.target.id === "A") {
          label = storedHeat > 0 ? "E  FEED / ACTIVATE A" : "E  ACTIVATE A";
        } else {
          label = interaction.target.activated
            ? "E  FEED SOURCE A"
            : `E  ACTIVATE PALLET ${interaction.target.id}`;
        }
      } else {
        label = storedHeat > 0 ? `E  FEED PALLET ${interaction.target.id}` : "COLLECT HEAT FIRST";
      }
    } else if (interaction.type === "switch") {
      label = interaction.target.active
        ? `E  REVERSE ${interaction.target.id} FLOW`
        : `E  OPEN ${interaction.target.id} PIPE`;
    } else if (interaction.type === "mechanical-door") {
      const door = interaction.target;
      const doorIndex = mechanicalDoors.indexOf(door);
      if (doorIndex < activeMechanicalDoorIndex) {
        label = `GATE ${door.id} CLEARED`;
      } else if (doorIndex > activeMechanicalDoorIndex) {
        label = `SEQUENCE LOCK · GATE ${mechanicalDoors[activeMechanicalDoorIndex].id} FIRST`;
      } else if (door.opening) {
        label = `GATE ${door.id} GEARS TURNING`;
      } else if (door.open) {
        label = `E  ENTER GATE ${door.id}`;
      } else if (!mechanicalDoorRequirementsMet(door)) {
        const combination = Object.entries(door.requirements)
          .map(([nodeId, requiredEnergy]) => `${nodeId}${requiredEnergy}`)
          .join("+");
        label = `GATE ${door.id} NEEDS ${combination}`;
      } else if (currentLevel().emergencyEnergyDrain
        && emergencyEnergy < mechanicalDoorReserveRequirement(door)) {
        label = `GATE ${door.id} NEEDS ${mechanicalDoorReserveRequirement(door).toFixed(1)}% RESERVE`;
      } else {
        label = currentLevel().emergencyEnergyDrain
          ? `E  OPEN GATE ${door.id} · ${door.energyCost}%`
          : `E  OPEN GATE ${door.id}`;
      }
    } else if (interaction.type === "master-escapement") {
      const activeDoor = mechanicalDoors[activeMechanicalDoorIndex];
      label = activeDoor
        ? `MASTER LOCKED · CLEAR GATE ${activeDoor.id}`
        : !areNodesCharged()
          ? "MASTER NEEDS FOUR FULL PALLETS"
          : circuitOutstandingRequirements().length
            ? "MASTER LOCKED · BALANCE CIRCUIT"
            : emergencyEnergy < masterEscapementReserveRequirement()
              ? `MASTER NEEDS ${masterEscapementReserveRequirement().toFixed(1)}% RESERVE`
              : "E  ENGAGE MASTER ESCAPEMENT";
    } else {
      const palletLabel = nodes.length === 2 ? "BOTH" : "ALL";
      label = !auxiliaryDoorOpen
        ? `CHARGE ${palletLabel} PALLETS`
        : currentLevel().thermalCircuit && doorOpeningElapsed < DOOR_OPEN_ANIMATION_DURATION
          ? "DOOR UNLATCHING"
          : "E  ENTER AUXILIARY DOOR";
    }
    ctx.save();
    ctx.font = "8px 'DM Mono', Consolas, monospace";
    const textWidth = ctx.measureText(label).width;
    const boxWidth = textWidth + 18;
    const x = clamp(player.x - boxWidth / 2, 8, width - boxWidth - 8);
    const y = clamp(player.y - player.radius - 26, 68, height - 34);
    roundedRect(x, y, boxWidth, 18, 3);
    ctx.fillStyle = "rgba(19, 16, 12, .94)";
    ctx.fill();
    ctx.strokeStyle = "rgba(211, 157, 83, .72)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = auxiliaryDoorOpen && interaction.type === "door" ? "#ffd28c" : "#ddc59b";
    ctx.fillText(label, x + boxWidth / 2, y + 9);
    ctx.restore();
  }

  function drawMainspringCoils() {
    if (!mainspringCoils.length) return;
    const bounds = arenaBounds();
    const warningPulse = 0.55 + Math.sin(ambientTime * 10) * 0.25;
    mainspringCoils.forEach((coil, index) => {
      const active = index === activeCoilIndex;
      const warning = active && coilState === "warning";
      const slipping = active && coilState === "slipping";
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(bounds.left + 18, coil.y);
      ctx.lineTo(bounds.right - 18, coil.y);
      ctx.strokeStyle = warning
        ? `rgba(255, 139, 66, ${warningPulse})`
        : slipping
          ? "rgba(255, 147, 70, .82)"
          : "rgba(160, 119, 62, .28)";
      ctx.lineWidth = warning || slipping ? 3 : 1.5;
      ctx.shadowColor = currentLevel().advancedMainspring && (warning || slipping)
        ? "#dd7939"
        : "transparent";
      ctx.shadowBlur = warning ? 8 : slipping ? 13 : 0;
      ctx.setLineDash(warning || slipping ? [7, 5] : [3, 7]);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.setLineDash([]);

      [bounds.left + 18, bounds.right - 18].forEach((x) => {
        ctx.beginPath();
        ctx.arc(x, coil.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = warning ? "#ff9a54" : "#8a6b3f";
        ctx.fill();
      });

      if (warning) {
        ctx.font = "8px 'DM Mono', Consolas, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillStyle = "#ffb274";
        ctx.shadowColor = "#e66f38";
        ctx.shadowBlur = 8;
        ctx.fillText(`COIL ${coil.id} SLIPS IN ${Math.max(0, coilTimer).toFixed(1)}s`, width / 2, coil.y - 10);
        ctx.shadowBlur = 0;
      }

      if (warning || slipping) {
        ctx.translate(coil.x, coil.y);
        ctx.rotate(reducedMotion ? 0 : slipping ? coilSlipElapsed * 8 : ambientTime * 0.8);
        if (slipping && currentLevel().advancedMainspring) {
          for (let spark = 1; spark <= 3; spark++) {
            const sparkOffset = reducedMotion ? 0 : Math.sin(coilSlipElapsed * 22 + spark) * 5;
            ctx.beginPath();
            ctx.moveTo(-coilDirection * (coil.radius + spark * 8), sparkOffset);
            ctx.lineTo(-coilDirection * (coil.radius + spark * 8 + 5), sparkOffset - 3);
            ctx.strokeStyle = "rgba(255, 193, 111, .72)";
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        }
        for (let tooth = 0; tooth < 8; tooth++) {
          ctx.save();
          ctx.rotate(tooth * Math.PI / 4);
          ctx.fillStyle = slipping ? "#d8874b" : "#b88a4c";
          ctx.fillRect(-2, -coil.radius - 3, 4, 7);
          ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(0, 0, coil.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#33291c";
        ctx.fill();
        ctx.strokeStyle = slipping ? "#ffad68" : "#d3a05a";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, coil.radius * 0.55, 0, Math.PI * 2);
        ctx.strokeStyle = "#e5ba72";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#ffb274";
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function drawHazard(hazard) {
    const glow = ctx.createRadialGradient(hazard.x, hazard.y, 1, hazard.x, hazard.y, 29);
    glow.addColorStop(0, "rgba(124, 170, 179, .19)");
    glow.addColorStop(1, "rgba(83, 130, 144, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(hazard.x, hazard.y, 29, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(hazard.x, hazard.y);
    const rotation = reducedMotion || !currentLevel().rotateGears ? 0 : hazard.phase;
    drawGear(0, 0, hazard.radius + (reducedMotion ? 0 : Math.sin(hazard.phase) * 1.2), rotation, 9);
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#8ab3b5";
    ctx.fill();
    ctx.restore();
  }

  function drawPlayer() {
    const flicker = !reducedMotion && player.invulnerable > 0 && Math.floor(gameTime * 14) % 2 === 0;
    if (flicker) return;
    const stridePhase = Math.sin(player.animationTime * 15);
    const bob = reducedMotion
      ? 0
      : Math.sin(player.animationTime * 3) * 0.35 + stridePhase * player.movementBlend * 0.8;
    const angle = Math.atan2(player.facingY, player.facingX) + Math.PI / 2;
    const glow = ctx.createRadialGradient(player.x, player.y, 1, player.x, player.y, 34);
    glow.addColorStop(0, "rgba(255, 163, 63, .42)");
    glow.addColorStop(1, "rgba(250, 121, 34, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(player.x, player.y, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(player.x, player.y + bob);
    ctx.rotate(angle);

    if (player.movementBlend > 0.02 && !reducedMotion) {
      const stride = stridePhase * 1.5 * player.movementBlend;
      ctx.strokeStyle = "#c18a48";
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-4, 8);
      ctx.lineTo(-5 - stride, 12);
      ctx.moveTo(4, 8);
      ctx.lineTo(5 + stride, 12);
      ctx.stroke();
      ctx.fillStyle = "#f0a24b";
      ctx.beginPath();
      ctx.moveTo(-3, 12);
      ctx.lineTo(0, 17 + Math.abs(stride));
      ctx.lineTo(3, 12);
      ctx.closePath();
      ctx.fill();
    }

    const gearRotation = reducedMotion || !currentLevel().rotateGears ? 0 : gameTime * 1.8;
    drawGear(-11, 0, 5, gearRotation, 8);
    drawGear(11, 0, 5, -gearRotation, 8);

    ctx.beginPath();
    ctx.ellipse(0, 1, 9.5, 12, 0, 0, Math.PI * 2);
    const brass = ctx.createLinearGradient(-8, -8, 8, 10);
    brass.addColorStop(0, "#f3ce83");
    brass.addColorStop(0.42, "#ba8742");
    brass.addColorStop(1, "#75502c");
    ctx.fillStyle = brass;
    ctx.strokeStyle = "#f6d79a";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 1, 9.5, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 1, 7.2, 9.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#5b3e22";
    ctx.fill();
    ctx.strokeStyle = "#e9b86a";
    ctx.lineWidth = 0.9;
    ctx.stroke();

    roundedRect(-6, -6, 12, 7, 2.5);
    ctx.fillStyle = "#28251f";
    ctx.fill();
    ctx.strokeStyle = "#d5b16e";
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.fillStyle = "#ffca72";
    ctx.shadowColor = "#ff9f3f";
    ctx.shadowBlur = 7;
    ctx.beginPath();
    ctx.arc(-2.7, -2.7, 1.1, 0, Math.PI * 2);
    ctx.arc(2.7, -2.7, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.lineTo(0, -15);
    ctx.strokeStyle = "#e0b56d";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -16, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = "#ffd17c";
    ctx.shadowColor = "#ff9c3d";
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.restore();
  }

  function drawHud() {
    const padding = 18;
    ctx.save();
    ctx.fillStyle = "rgba(16, 14, 11, .83)";
    roundedRect(12, 12, width - 24, 37, 5);
    ctx.fill();
    ctx.strokeStyle = "rgba(136, 105, 57, .38)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = highContrast ? "#ded0b3" : "#a7926f";
    ctx.font = currentLevel().thermalCircuit
      ? "7px 'DM Mono', Consolas, monospace"
      : nodes.length > 2 ? "8px 'DM Mono', Consolas, monospace" : "9px 'DM Mono', Consolas, monospace";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillStyle = "#e7bb78";
    const nodeSpacing = nodes.length > 2 ? 37 : 52;
    nodes.forEach((node, index) => {
      const energyText = currentLevel().thermalCircuit ? node.energy.toFixed(1) : node.energy;
      ctx.fillText(`${node.id} ${energyText}/${currentLevel().nodeEnergy}`, padding + index * nodeSpacing, 30);
    });
    ctx.fillStyle = highContrast ? "#ded0b3" : "#a7926f";
    const heatX = padding + nodes.length * nodeSpacing + 1;
    const heatText = currentLevel().thermalCircuit ? Number(storedHeat.toFixed(1)) : storedHeat;
    ctx.fillText(`HEAT ${heatText}/${HEAT_CAPACITY}`, heatX, 30);

    const timeLabel = `${String(Math.ceil(currentLevel().duration - elapsed)).padStart(2, "0")}s`;
    ctx.textAlign = "right";
    ctx.fillStyle = "#c1ad88";
    ctx.fillText(timeLabel, width - padding - 52, 30);
    ctx.textAlign = "left";
    for (let index = 0; index < 3; index++) {
      const x = width - padding - 43 + index * 13;
      ctx.beginPath();
      ctx.arc(x, 30, 4, 0, Math.PI * 2);
      ctx.fillStyle = index < health ? "#e78d4b" : "#493b2c";
      ctx.fill();
      if (index < health) {
        ctx.shadowColor = "#e78d4b";
        ctx.shadowBlur = 7;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
    if (currentLevel().thermalCircuit) drawCircuitSequenceIndicator();
    ctx.restore();
  }

  function draw() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    drawBackground();
    drawArenaBoundary();
    if (state !== "menu") drawMasterEscapement();
    if (state !== "menu") {
      drawAuxiliaryDoor();
      nodes.forEach(drawThermopileNode);
      coolingEmbers.forEach(drawCoolingEmber);
      drawEmberParticles();
      drawMainspringCoils();
      hazards.forEach(drawHazard);
      drawPlayer();
      drawInteractionPrompt();
      drawHud();
    }
  }

  function frame(timestamp) {
    const dt = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.05) : 0;
    lastFrame = timestamp;
    if (!reducedMotion) ambientTime += dt;
    updateAmbienceTick();
    if (currentLevel().gravityRotation && gravityTransitionElapsed < GRAVITY_ROTATION_DURATION) {
      gravityTransitionElapsed = Math.min(GRAVITY_ROTATION_DURATION, gravityTransitionElapsed + dt);
    }
    update(dt);
    draw();
    requestAnimationFrame(frame);
  }

  const keyMap = {
    ArrowUp: "arrowup", ArrowDown: "arrowdown", ArrowLeft: "arrowleft", ArrowRight: "arrowright",
    w: "w", a: "a", s: "s", d: "d", W: "w", A: "a", S: "s", D: "d",
  };

  window.addEventListener("keydown", (event) => {
    const direction = keyMap[event.key];
    if (direction) {
      event.preventDefault();
      if (state === "running" && !event.repeat && !keys.has(direction)) registerPlayerAction();
      keys.add(direction);
    }
    if (event.key.toLowerCase() === "e" && state === "running" && !event.repeat) {
      event.preventDefault();
      interact();
    }
    if (event.key === "Escape" && state === "menu" && homeScreen.hidden) returnToMenu();
    if (event.key === "Escape" || event.key.toLowerCase() === "p") {
      if (state === "running" || state === "paused") togglePause();
    }
    if (event.key.toLowerCase() === "r" && state !== "menu") beginGame();
    if (event.key === "Enter" && (state === "paused" || state === "won" || state === "lost")) {
      const targetIsControl = event.target instanceof HTMLElement
        && event.target.closest("button, input, select, textarea, a");
      if (targetIsControl) return;
      if (state === "paused") {
        if (restartScreen.hidden) togglePause();
      } else primaryAction.click();
    }
  });
  window.addEventListener("keyup", (event) => {
    const direction = keyMap[event.key];
    if (direction) keys.delete(direction);
  });
  window.addEventListener("blur", () => keys.clear());
  document.addEventListener("pointerdown", () => {
    if (soundEffectsEnabled || mechanicalAmbienceEnabled) getMechanicalAudioContext();
  }, { once: true });
  document.addEventListener("keydown", () => {
    if (soundEffectsEnabled || mechanicalAmbienceEnabled) getMechanicalAudioContext();
  }, { once: true });

  primaryAction.addEventListener("click", () => {
    if (overlayAction === "resume") togglePause();
    else if (overlayAction === "next-level") {
      if (
        !Number.isInteger(overlayNextLevelIndex)
        || overlayNextLevelIndex <= activeLevelIndex
        || !completedLevels.has(activeLevelIndex)
        || overlayNextLevelIndex > highestUnlockedLevel()
      ) {
        console.error("Unable to continue to the next level.", overlayNextLevelIndex);
        return;
      }
      activeLevelIndex = overlayNextLevelIndex;
      beginGame();
    }
    else beginGame();
  });
  returnMenuButton.addEventListener("click", returnToMenu);
  pauseRestartButton.addEventListener("click", requestRestart);
  cancelRestartButton.addEventListener("click", () => {
    showScreen("gameScreen");
    overlay.dataset.state = "paused";
    statusText.textContent = "PAUSED";
    announcements.textContent = "Restart cancelled. The chamber remains paused.";
    primaryAction.focus();
  });
  confirmRestartButton.addEventListener("click", beginGame);
  pauseButton.addEventListener("click", togglePause);
  touchInteractButton.addEventListener("click", interact);

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "play") {
        activeLevelIndex = highestUnlockedLevel();
        beginGame();
      } else if (action === "levels") {
        renderLevelCards();
        showScreen("levelsScreen");
      } else if (action === "howto") showScreen("howtoScreen");
      else if (action === "settings") showScreen("settingsScreen");
      else if (action === "home") returnToMenu();
    });
  });
  document.querySelectorAll("[data-level]").forEach((button) => {
    button.addEventListener("click", () => {
      const selectedLevel = Number(button.dataset.level);
      if (!Number.isInteger(selectedLevel) || selectedLevel < 0 || selectedLevel >= LEVELS.length) {
        console.error("Ignoring an invalid level selection.", button.dataset.level);
        return;
      }
      if (selectedLevel > highestUnlockedLevel()) {
        announcements.textContent = `${LEVELS[selectedLevel].name} is locked. Complete the previous level to unlock it.`;
        return;
      }
      activeLevelIndex = selectedLevel;
      beginGame();
    });
  });
  reducedMotionToggle.addEventListener("click", () => {
    reducedMotion = !reducedMotion;
    applySetting(reducedMotionToggle, reducedMotion, "reduce-motion");
  });
  highContrastToggle.addEventListener("click", () => {
    highContrast = !highContrast;
    applySetting(highContrastToggle, highContrast, "high-contrast");
  });
  ambienceToggle.addEventListener("click", () => {
    mechanicalAmbienceEnabled = !mechanicalAmbienceEnabled;
    applySetting(ambienceToggle, mechanicalAmbienceEnabled, "ambience-enabled");
    saveAudioSettings();
    synchronizeAudioSettings();
  });
  soundEffectsToggle.addEventListener("click", () => {
    soundEffectsEnabled = !soundEffectsEnabled;
    applySetting(soundEffectsToggle, soundEffectsEnabled, "sound-effects-enabled");
    saveAudioSettings();
    synchronizeAudioSettings();
  });
  soundVolumeSlider.addEventListener("input", () => {
    soundVolume = Number(soundVolumeSlider.value) / 100;
    soundVolumeValue.value = `${soundVolumeSlider.value}%`;
    updateAudioMix();
  });
  soundVolumeSlider.addEventListener("change", saveAudioSettings);
  loadAudioSettings();
  applySetting(ambienceToggle, mechanicalAmbienceEnabled, "ambience-enabled");
  soundVolumeSlider.value = String(Math.round(soundVolume * 100));
  soundVolumeValue.value = `${soundVolumeSlider.value}%`;
  applySetting(reducedMotionToggle, reducedMotion, "reduce-motion");
  applySetting(highContrastToggle, highContrast, "high-contrast");
  applySetting(soundEffectsToggle, soundEffectsEnabled, "sound-effects-enabled");

  document.querySelectorAll(".touch-controls button").forEach((button) => {
    const direction = button.dataset.direction;
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      heldPointers.set(event.pointerId, direction);
      if (state === "running") registerPlayerAction();
      keys.add(direction);
    });
    const release = (event) => {
      const heldDirection = heldPointers.get(event.pointerId);
      if (!heldDirection) return;
      heldPointers.delete(event.pointerId);
      if (![...heldPointers.values()].includes(heldDirection)) keys.delete(heldDirection);
    };
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
  });

  if (new URLSearchParams(window.location.search).get("circuit-test") === "1") {
    window.__circuitTest = {
      startLevel2() {
        activeLevelIndex = 1;
        beginGame();
      },
      startLevel3() {
        activeLevelIndex = 2;
        beginGame();
      },
      startLevel4() {
        activeLevelIndex = 3;
        beginGame();
      },
      startLevel5() {
        activeLevelIndex = 4;
        beginGame();
      },
      snapshot() {
        return {
          state,
          activeLevelIndex,
          gravityDirection: GRAVITY_DIRECTIONS[gravityDirectionIndex].name,
          gravityActions,
          gravityQuarterTurns,
          auxiliaryDoorOpen,
          doorOpeningElapsed,
          sequenceProgress: circuitSequenceProgress,
          storedHeat,
          thermalHeatLeaked,
          health,
          elapsed,
          emergencyEnergy,
          emberSpawnCount,
          lossReason,
          activeMechanicalDoorIndex,
          masterEscapementActivated,
          masterEscapementPosition: currentLevel().finalEscapement ? masterEscapementPosition() : null,
          coilState,
          coilTimer,
          activeCoilIndex,
          coilPasses,
          player: { x: player.x, y: player.y },
          coils: mainspringCoils.map((coil) => ({
            id: coil.id,
            x: coil.x,
            y: coil.y,
            radius: coil.radius,
          })),
          nodes: nodes.map((node) => ({
            id: node.id,
            x: node.x,
            y: node.y,
            energy: node.energy,
            activated: node.activated,
          })),
          mechanicalDoors: mechanicalDoors.map((door) => ({
            id: door.id,
            x: door.x,
            y: door.y,
            requirements: { ...door.requirements },
            energyCost: door.energyCost,
            openElapsed: door.openElapsed,
            opening: door.opening,
            open: door.open,
            complete: door.complete,
          })),
          switches: circuitSwitches.map((circuitSwitch) => ({
            id: circuitSwitch.id,
            active: circuitSwitch.active,
            direction: circuitSwitch.direction,
            requiredDirection: circuitSwitch.requiredDirection,
          })),
          embers: coolingEmbers.map((ember) => ({ x: ember.x, y: ember.y })),
        };
      },
      setPlayerPosition(x, y) {
        player.x = x;
        player.y = y;
        player.velocityX = 0;
        player.velocityY = 0;
      },
      interactAt(x, y) {
        this.setPlayerPosition(x, y);
        interact();
      },
      setNodeEnergy(id, energy) {
        const node = nodes.find((candidate) => candidate.id === id);
        if (node) node.energy = energy;
      },
      activateNode(id) {
        const node = nodes.find((candidate) => candidate.id === id);
        return node ? transferHeatToNode(node) : false;
      },
      operateSwitch(id) {
        const circuitSwitch = circuitSwitches.find((candidate) => candidate.id === id);
        return circuitSwitch ? operateCircuitSwitch(circuitSwitch) : false;
      },
      interact,
      setStoredHeat(amount) {
        storedHeat = amount;
      },
      setEmergencyEnergy(amount) {
        emergencyEnergy = amount;
        updateEmergencyIndicator();
      },
      collectFirstEmber() {
        return coolingEmbers.length ? collectHeat(coolingEmbers[0]) : false;
      },
      clearEmbers() {
        coolingEmbers = [];
      },
      stepCircuit(dt) {
        updateThermalCircuit(dt);
      },
      stepLevel4(dt) {
        update(dt);
      },
      stepFinalEscapement(dt) {
        update(dt);
      },
      togglePause,
      updateDoor() {
        updateAuxiliaryDoor();
      },
      doorPosition() {
        return auxiliaryDoorPosition();
      },
      walk(points) {
        points.forEach(([targetX, targetY]) => {
          const distance = Math.hypot(targetX - player.x, targetY - player.y);
          const steps = Math.max(1, Math.ceil(distance / 2));
          for (let step = 0; step < steps; step++) {
            movePlayer((targetX - player.x) / (steps - step), (targetY - player.y) / (steps - step));
          }
        });
        return { x: player.x, y: player.y };
      },
      finishDoorAnimation() {
        doorOpeningElapsed = DOOR_OPEN_ANIMATION_DURATION;
      },
      silenceHazards() {
        hazards = [];
        hazardClock = Infinity;
      },
    };
  }

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(wrap);
  else window.addEventListener("resize", resize);
  showScreen("homeScreen");
  resize();
  requestAnimationFrame(frame);
})();
