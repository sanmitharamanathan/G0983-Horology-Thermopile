(() => {
  "use strict";

  const canvas = document.querySelector("#gameCanvas");
  const ctx = canvas.getContext("2d");
  const wrap = document.querySelector(".canvas-wrap");
  const overlay = document.querySelector("#gameOverlay");
  const screens = [...document.querySelectorAll(".view-screen")];
  const homeScreen = document.querySelector("#homeScreen");
  const overlayEyebrow = document.querySelector("#overlayEyebrow");
  const overlayTitle = document.querySelector("#overlayTitle");
  const overlayCopy = document.querySelector("#overlayCopy");
  const primaryAction = document.querySelector("#primaryAction");
  const returnMenuButton = document.querySelector("#returnMenuButton");
  const pauseButton = document.querySelector("#pauseButton");
  const statusText = document.querySelector("#statusText");
  const announcements = document.querySelector("#announcements");
  const reducedMotionToggle = document.querySelector("#reducedMotionToggle");
  const highContrastToggle = document.querySelector("#highContrastToggle");

  const LEVELS = [
    { roman: "I", name: "The Conservatory", target: 6, duration: 90, hazardInterval: 3.7, maxHazardSpeed: 68, maxHazards: 2 },
    { roman: "II", name: "The Brassworks", target: 10, duration: 75, hazardInterval: 2.9, maxHazardSpeed: 82, maxHazards: 4 },
    { roman: "III", name: "The Deep Freeze", target: 14, duration: 65, hazardInterval: 2.15, maxHazardSpeed: 98, maxHazards: 5 },
  ];
  const keys = new Set();
  const heldPointers = new Map();
  const gears = Array.from({ length: 7 }, (_, index) => ({
    angle: index * 0.9,
    radius: 16 + (index % 3) * 5,
    speed: (index % 2 ? -1 : 1) * (0.25 + (index % 3) * 0.07),
    orbit: 35 + (index % 3) * 16,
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

  let width = 0;
  let height = 0;
  let dpr = 1;
  let state = "menu";
  let activeLevelIndex = 1;
  let player = { x: 0, y: 0, radius: 11, speed: 220, invulnerable: 0 };
  let embers = [];
  let hazards = [];
  let collected = 0;
  let health = 3;
  let elapsed = 0;
  let emberClock = 0;
  let hazardClock = 0;
  let lastFrame = 0;
  let gameTime = 0;
  let ambientTime = 0;
  let lastAnnouncedCount = 0;
  let overlayAction = "resume";
  let reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  let highContrast = false;

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const rand = (min, max) => min + Math.random() * (max - min);
  const currentLevel = () => LEVELS[activeLevelIndex];

  function showScreen(screenId) {
    screens.forEach((screen) => { screen.hidden = screen.id !== screenId; });
  }

  function returnToMenu() {
    state = "menu";
    overlay.hidden = false;
    pauseButton.hidden = true;
    keys.clear();
    heldPointers.clear();
    showScreen("homeScreen");
    document.querySelector(".game-panel").className = "game-panel";
    statusText.textContent = "STANDBY";
    announcements.textContent = "Main menu.";
    draw();
  }

  function applySetting(toggle, enabled, className) {
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.querySelector("strong").textContent = enabled ? "ON" : "OFF";
    document.body.classList.toggle(className, enabled);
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
    if (oldWidth && oldHeight) {
      player.x = clamp(player.x / oldWidth * width, 22, width - 22);
      player.y = clamp(player.y / oldHeight * height, 66, height - 24);
      embers.forEach((ember) => {
        ember.x = clamp(ember.x / oldWidth * width, 30, width - 30);
        ember.y = clamp(ember.y / oldHeight * height, 74, height - 30);
      });
      hazards.forEach((hazard) => {
        hazard.x = clamp(hazard.x / oldWidth * width, 25, width - 25);
        hazard.y = clamp(hazard.y / oldHeight * height, 65, height - 25);
      });
    } else {
      player.x = width / 2;
      player.y = height / 2;
    }
    draw();
  }

  function beginGame() {
    const level = currentLevel();
    state = "running";
    player = { x: width / 2, y: height / 2, radius: 11, speed: 220, invulnerable: 0 };
    embers = [];
    hazards = [];
    collected = 0;
    health = 3;
    elapsed = 0;
    emberClock = 0.4;
    hazardClock = Math.max(1.5, level.hazardInterval - 0.5);
    lastAnnouncedCount = 0;
    gameTime = 0;
    keys.clear();
    heldPointers.clear();
    overlay.hidden = true;
    pauseButton.hidden = false;
    document.querySelector(".game-panel").className = "game-panel is-running";
    statusText.textContent = `LEVEL ${level.roman}`;
    announcements.textContent = `${level.name} expedition started. Collect ${level.target} embers before time runs out.`;
    draw();
  }

  function showOverlay(nextState) {
    state = nextState;
    overlay.hidden = false;
    showScreen("gameScreen");
    pauseButton.hidden = nextState !== "paused";
    keys.clear();
    heldPointers.clear();
    document.querySelector(".game-panel").className = `game-panel ${nextState === "paused" ? "is-paused" : ""}`;
    if (nextState === "paused") {
      overlayEyebrow.textContent = "MECHANISM ON HOLD";
      overlayTitle.innerHTML = "Time stands<br><span>still.</span>";
      overlayCopy.textContent = "The chamber is paused. Take a breath, then return to the winding mechanism.";
      primaryAction.innerHTML = 'Resume expedition <span aria-hidden="true">↗</span>';
      overlayAction = "resume";
      statusText.textContent = "PAUSED";
      announcements.textContent = "Game paused.";
    } else if (nextState === "won") {
      overlayEyebrow.textContent = "THERMAL BALANCE RESTORED";
      overlayTitle.innerHTML = "Flame<br><span>secured.</span>";
      overlayCopy.textContent = `All ${currentLevel().target} embers gathered with ${health} ${health === 1 ? "heart" : "hearts"} remaining. The Horology Thermopile is running again.`;
      primaryAction.innerHTML = 'Play again <span aria-hidden="true">↻</span>';
      overlayAction = "restart";
      statusText.textContent = "CYCLE COMPLETE";
      announcements.textContent = "You win. The thermopile is restored.";
    } else {
      overlayEyebrow.textContent = "THE CHAMBER HAS FROZEN";
      overlayTitle.innerHTML = "Flame<br><span>extinguished.</span>";
      overlayCopy.textContent = collected === currentLevel().target
        ? "The clock ran out before the chamber could be stabilized. Wind the mechanism and try again."
        : `You gathered ${collected} of ${currentLevel().target} embers. Wind the mechanism and give it another go.`;
      primaryAction.innerHTML = 'Try again <span aria-hidden="true">↻</span>';
      overlayAction = "restart";
      statusText.textContent = "CYCLE ENDED";
      announcements.textContent = "Game over. The thermopile has stopped.";
    }
    draw();
  }

  function togglePause() {
    if (state === "running") showOverlay("paused");
    else if (state === "paused") {
      state = "running";
      overlay.hidden = true;
      pauseButton.hidden = false;
      document.querySelector(".game-panel").className = "game-panel is-running";
      statusText.textContent = `LEVEL ${currentLevel().roman}`;
      announcements.textContent = "Game resumed.";
    }
  }

  function spawnEmber() {
    const margin = 30;
    let x = rand(margin, Math.max(margin + 1, width - margin));
    let y = rand(80, Math.max(81, height - margin));
    for (let attempt = 0; attempt < 8 && Math.hypot(x - player.x, y - player.y) < 90; attempt++) {
      x = rand(margin, Math.max(margin + 1, width - margin));
      y = rand(80, Math.max(81, height - margin));
    }
    embers.push({ x, y, phase: rand(0, Math.PI * 2), life: 0 });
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
    elapsed += dt;
    gameTime += dt;
    if (elapsed >= currentLevel().duration) {
      elapsed = currentLevel().duration;
      showOverlay("lost");
      return;
    }

    let dx = 0;
    let dy = 0;
    if (keys.has("arrowleft") || keys.has("a") || keys.has("left")) dx -= 1;
    if (keys.has("arrowright") || keys.has("d") || keys.has("right")) dx += 1;
    if (keys.has("arrowup") || keys.has("w") || keys.has("up")) dy -= 1;
    if (keys.has("arrowdown") || keys.has("s") || keys.has("down")) dy += 1;
    if (dx && dy) { dx *= Math.SQRT1_2; dy *= Math.SQRT1_2; }

    player.x = clamp(player.x + dx * player.speed * dt, player.radius + 3, width - player.radius - 3);
    player.y = clamp(player.y + dy * player.speed * dt, 61 + player.radius, height - player.radius - 4);
    player.invulnerable = Math.max(0, player.invulnerable - dt);

    emberClock -= dt;
    hazardClock -= dt;
    if (emberClock <= 0 && embers.length < 5) {
      spawnEmber();
      emberClock = rand(1.05, 1.55);
    }
    if (hazardClock <= 0 && hazards.length < currentLevel().maxHazards) {
      spawnHazard();
      hazardClock = Math.max(1.3, rand(currentLevel().hazardInterval - 0.45, currentLevel().hazardInterval + 0.45) - collected * 0.05);
    }

    embers.forEach((ember) => { ember.life += dt; });
    hazards.forEach((hazard) => {
      hazard.x += hazard.vx * dt;
      hazard.y += hazard.vy * dt;
      hazard.phase += dt * 3;
      const angle = Math.atan2(player.y - hazard.y, player.x - hazard.x);
      hazard.vx += Math.cos(angle) * 10 * dt;
      hazard.vy += Math.sin(angle) * 10 * dt;
      const speed = Math.hypot(hazard.vx, hazard.vy);
      if (speed > currentLevel().maxHazardSpeed + 8) {
        const speedLimit = currentLevel().maxHazardSpeed + 8;
        hazard.vx *= speedLimit / speed;
        hazard.vy *= speedLimit / speed;
      }
    });

    for (let index = embers.length - 1; index >= 0; index--) {
      const ember = embers[index];
      if (Math.hypot(player.x - ember.x, player.y - ember.y) < player.radius + 12) {
        embers.splice(index, 1);
        collected++;
        if (collected !== lastAnnouncedCount) {
          lastAnnouncedCount = collected;
          announcements.textContent = `${collected} of ${currentLevel().target} embers collected. ${health} lives remaining.`;
        }
        if (collected >= currentLevel().target) { showOverlay("won"); return; }
      }
    }

    if (player.invulnerable <= 0) {
      for (let index = hazards.length - 1; index >= 0; index--) {
        const hazard = hazards[index];
        if (Math.hypot(player.x - hazard.x, player.y - hazard.y) < player.radius + hazard.radius) {
          hazards.splice(index, 1);
          health--;
          player.invulnerable = 1.35;
          announcements.textContent = `${health} ${health === 1 ? "life" : "lives"} remaining.`;
          if (health <= 0) { showOverlay("lost"); return; }
          break;
        }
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

  function drawBackground() {
    const gearTime = reducedMotion ? 0 : (state === "running" ? gameTime : ambientTime);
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

    ctx.save();
    ctx.setLineDash([2, 7]);
    ctx.strokeStyle = "rgba(211, 140, 62, .2)";
    ctx.beginPath();
    ctx.arc(centerX, centerY, Math.max(18, dialRadius * 0.24), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawEmber(ember) {
    const motionTime = reducedMotion ? 0 : gameTime;
    const pulse = 1 + Math.sin(motionTime * 5 + ember.phase) * 0.16;
    const radius = 7 * pulse;
    const glow = ctx.createRadialGradient(ember.x, ember.y, 1, ember.x, ember.y, 23 * pulse);
    glow.addColorStop(0, "rgba(255, 186, 83, .95)");
    glow.addColorStop(0.24, "rgba(239, 125, 43, .48)");
    glow.addColorStop(1, "rgba(231, 100, 26, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(ember.x, ember.y, 23 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(ember.x, ember.y);
    ctx.rotate(motionTime * 1.4 + ember.phase);
    ctx.fillStyle = "#ffc16b";
    ctx.strokeStyle = "#ffe1a0";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -radius);
    ctx.lineTo(radius * 0.65, 0);
    ctx.lineTo(0, radius);
    ctx.lineTo(-radius * 0.65, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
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
    const rotation = reducedMotion ? 0 : hazard.phase;
    drawGear(0, 0, hazard.radius + (reducedMotion ? 0 : Math.sin(hazard.phase) * 1.2), rotation, 9);
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#8ab3b5";
    ctx.fill();
    ctx.restore();
  }

  function drawPlayer() {
    const flicker = player.invulnerable > 0 && Math.floor(gameTime * 14) % 2 === 0;
    if (flicker) return;
    const radius = player.radius;
    const glow = ctx.createRadialGradient(player.x, player.y, 1, player.x, player.y, 31);
    glow.addColorStop(0, "rgba(255, 163, 63, .38)");
    glow.addColorStop(1, "rgba(250, 121, 34, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(player.x, player.y, 31, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(reducedMotion ? 0 : gameTime * 1.1);
    ctx.fillStyle = "#a5793e";
    ctx.strokeStyle = "#f4c77c";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.66, 0, Math.PI * 2);
    ctx.fillStyle = "#39291a";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.35, 0, Math.PI * 2);
    ctx.fillStyle = "#ffb14f";
    ctx.shadowColor = "#ff8e35";
    ctx.shadowBlur = 12;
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

    ctx.fillStyle = "#a7926f";
    ctx.font = "9px 'DM Mono', Consolas, monospace";
    ctx.textBaseline = "middle";
    const compactHud = width < 460;
    ctx.fillText(compactHud ? "CHARGE" : "THERMAL CHARGE", padding + 2, 30);
    const barX = compactHud ? 77 : 129;
    const barWidth = compactHud
      ? Math.max(42, Math.min(width * 0.3, 100))
      : Math.max(50, Math.min(width * 0.34, 190));
    ctx.fillStyle = "#382e20";
    roundedRect(barX, 23, barWidth, 11, 3);
    ctx.fill();
    if (collected > 0) {
      const fillWidth = barWidth * collected / currentLevel().target;
      const barGradient = ctx.createLinearGradient(barX, 0, barX + barWidth, 0);
      barGradient.addColorStop(0, "#c36d2e");
      barGradient.addColorStop(1, "#f5b755");
      ctx.fillStyle = barGradient;
      roundedRect(barX, 23, Math.max(5, fillWidth), 11, 3);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.fillStyle = "#efc17d";
    ctx.fillText(`${String(collected).padStart(2, "0")} / ${currentLevel().target}`, barX + barWidth + (compactHud ? 6 : 9), 30);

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
    ctx.restore();
  }

  function draw() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    drawBackground();
    if (state !== "menu") {
      embers.forEach(drawEmber);
      hazards.forEach(drawHazard);
      drawPlayer();
      drawHud();
    }
  }

  function frame(timestamp) {
    const dt = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.05) : 0;
    lastFrame = timestamp;
    if (!reducedMotion) ambientTime += dt;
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
      keys.add(direction);
    }
    if (event.key === "Escape" && state === "menu" && homeScreen.hidden) returnToMenu();
    if (event.key === "Escape" || event.key.toLowerCase() === "p") {
      if (state === "running" || state === "paused") togglePause();
    }
    if (event.key.toLowerCase() === "r" && state !== "menu") beginGame();
    if (event.key === "Enter" && (state === "paused" || state === "won" || state === "lost")) {
      if (state === "paused") togglePause();
      else beginGame();
    }
  });
  window.addEventListener("keyup", (event) => {
    const direction = keyMap[event.key];
    if (direction) keys.delete(direction);
  });
  window.addEventListener("blur", () => keys.clear());

  primaryAction.addEventListener("click", () => {
    if (overlayAction === "resume") togglePause();
    else beginGame();
  });
  returnMenuButton.addEventListener("click", returnToMenu);
  pauseButton.addEventListener("click", togglePause);

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "play") beginGame();
      else if (action === "levels") showScreen("levelsScreen");
      else if (action === "howto") showScreen("howtoScreen");
      else if (action === "settings") showScreen("settingsScreen");
      else if (action === "home") returnToMenu();
    });
  });
  document.querySelectorAll("[data-level]").forEach((button) => {
    button.addEventListener("click", () => {
      activeLevelIndex = Number(button.dataset.level);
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
  applySetting(reducedMotionToggle, reducedMotion, "reduce-motion");
  applySetting(highContrastToggle, highContrast, "high-contrast");

  document.querySelectorAll(".touch-controls button").forEach((button) => {
    const direction = button.dataset.direction;
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      heldPointers.set(event.pointerId, direction);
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

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(wrap);
  else window.addEventListener("resize", resize);
  showScreen("homeScreen");
  resize();
  requestAnimationFrame(frame);
})();
