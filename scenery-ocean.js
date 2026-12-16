/*
 * Studibi Live Ocean Scenery Engine (Standalone 60 FPS HiDPI Canvas)
 * Mirrors Studibi's real Dark Ocean Scenery visuals with zero external deps:
 * - Pre-baked abyssal water column & Snell's Window offscreen backdrop
 * - Undulating surface ceiling with perspective shimmering wave facets
 * - Feathered volumetric underwater sunlight shafts & bioluminescent plumes
 * - 28-frame HiDPI carangiform pelagic tuna schools (zero per-fish bezier cost)
 * - Bioluminescent pulsing jellyfish with flowing tentacles & oral arms
 * - Gliding distant manta ray & calm reef shark silhouette
 * - Drifting bioluminescent plankton motes & micro-bubbles
 * - Continuous, seamless infinite motion (zero loop cuts) & off-screen auto-pause
 */
(function () {
  const TAU = Math.PI * 2;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const smoothstep = (e0, e1, x) => {
    const k = clamp((x - e0) / (e1 - e0), 0, 1);
    return k * k * (3 - 2 * k);
  };

  function createRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function makeGlowSprite(size, stops) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const half = size * 0.5;
    const grad = g.createRadialGradient(half, half, 0, half, half, half);
    for (const [offset, color] of stops) grad.addColorStop(offset, color);
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return c;
  }

  function makeRaySprite(rgb) {
    const w = 96;
    const h = 192;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    const hGrad = g.createLinearGradient(0, 0, w, 0);
    hGrad.addColorStop(0, `rgba(${rgb}, 0)`);
    hGrad.addColorStop(0.22, `rgba(${rgb}, 0.25)`);
    hGrad.addColorStop(0.5, `rgba(${rgb}, 1)`);
    hGrad.addColorStop(0.78, `rgba(${rgb}, 0.25)`);
    hGrad.addColorStop(1, `rgba(${rgb}, 0)`);
    g.fillStyle = hGrad;
    g.fillRect(0, 0, w, h);

    g.globalCompositeOperation = 'destination-in';
    const vGrad = g.createLinearGradient(0, 0, 0, h);
    vGrad.addColorStop(0, 'rgba(0, 0, 0, 0.92)');
    vGrad.addColorStop(0.30, 'rgba(0, 0, 0, 0.50)');
    vGrad.addColorStop(0.70, 'rgba(0, 0, 0, 0.14)');
    vGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    g.fillStyle = vGrad;
    g.fillRect(0, 0, w, h);
    return c;
  }

  function makeBubbleSprite() {
    const size = 40;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    g.scale(2, 2);
    g.strokeStyle = 'rgba(156, 224, 255, 0.45)';
    g.lineWidth = 1.25;
    g.beginPath();
    g.arc(10, 10, 7, 0, TAU);
    g.stroke();
    g.fillStyle = 'rgba(255, 255, 255, 0.85)';
    g.beginPath();
    g.arc(7.6, 7.6, 1.7, 0, TAU);
    g.fill();
    return c;
  }

  // 28 supersampled pelagic fish swim frames (silky carangiform tail wave)
  function makeFishFrames(dpr) {
    const frames = [];
    const count = 28;
    const ss = clamp(Math.max(2.4, dpr * 2.0), 2.4, 3.2);
    const cw = Math.round(44 * ss);
    const ch = Math.round(22 * ss);

    for (let i = 0; i < count; i++) {
      const ph = (i / count) * TAU;
      const headYaw = Math.sin(ph + 0.55) * 0.22;
      const midWag = Math.sin(ph - 0.35) * 0.52;
      const pedWag = Math.sin(ph - 0.95) * 0.95;
      const tailWag = Math.sin(ph - 1.45) * 1.62;
      const tailComp = Math.cos(ph - 1.45) * 0.90;

      const c = document.createElement('canvas');
      c.width = cw;
      c.height = ch;
      const g = c.getContext('2d');
      g.scale(ss, ss);
      g.translate(22, 11);

      const bodyGrad = g.createLinearGradient(0, -6, 0, 6);
      bodyGrad.addColorStop(0, '#276ea8');
      bodyGrad.addColorStop(0.55, '#133d6b');
      bodyGrad.addColorStop(1, '#2b6b9e');

      g.fillStyle = bodyGrad;
      g.beginPath();
      g.moveTo(16, headYaw);
      g.bezierCurveTo(11, -5.2 + headYaw * 0.5, 2, -5.4 + midWag * 0.45, -4, -2.6 + midWag);
      g.quadraticCurveTo(-1.5, -7.2 + midWag * 0.85, -6.5, -2.0 + pedWag * 0.72);
      g.lineTo(-10 + tailComp * 0.3, -1.1 + pedWag);
      g.quadraticCurveTo(-14.5 + tailComp * 0.8, -5.6 + tailWag, -16.5 + tailComp, -5.0 + tailWag);
      g.quadraticCurveTo(-13.2 + tailComp * 0.5, -0.4 + pedWag * 0.75 + tailWag * 0.35, -12.6 + tailComp * 0.4, pedWag * 0.6 + tailWag * 0.4);
      g.quadraticCurveTo(-13.2 + tailComp * 0.5, 0.6 + pedWag * 0.75 + tailWag * 0.35, -16.5 + tailComp, 5.0 + tailWag);
      g.quadraticCurveTo(-14.5 + tailComp * 0.8, 5.6 + tailWag, -10 + tailComp * 0.3, 1.1 + pedWag);
      g.lineTo(-4, 2.6 + midWag);
      g.bezierCurveTo(2, 5.2 + midWag * 0.45, 11, 5.0 + headYaw * 0.5, 16, headYaw);
      g.closePath();
      g.fill();

      // Subtle dorsal shimmer highlight
      g.strokeStyle = 'rgba(130, 220, 255, 0.36)';
      g.lineWidth = 0.7;
      g.beginPath();
      g.moveTo(13, -1.2 + headYaw * 0.6);
      g.quadraticCurveTo(3, -4.5 + midWag * 0.4, -7, -1.5 + pedWag * 0.7);
      g.stroke();

      frames.push(c);
    }
    return frames;
  }

  function gerstnerY(nx, t, base, amp, freq, speed, phase) {
    const w1 = Math.sin(nx * TAU * freq + t * speed + phase);
    const w2 = Math.sin(nx * TAU * (freq * 1.82) - t * speed * 1.35 + phase * 1.7) * 0.42;
    const w3 = Math.cos(nx * TAU * (freq * 0.62) + t * speed * 0.72 - phase * 0.8) * 0.28;
    return base + amp * (w1 + w2 + w3) * 0.68;
  }

  function buildStaticBackdrop(bgCanvas, vw, vh) {
    const w = Math.max(320, Math.round(vw * 0.5));
    const h = Math.max(200, Math.round(vh * 0.5));
    bgCanvas.width = w;
    bgCanvas.height = h;
    const g = bgCanvas.getContext('2d', { alpha: false });

    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#072446');
    grad.addColorStop(0.18, '#031630');
    grad.addColorStop(0.48, '#020c1e');
    grad.addColorStop(0.80, '#010612');
    grad.addColorStop(1, '#00030a');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Snell's window glow from overhead ocean surface
    const snellR = Math.max(w * 0.62, h * 0.58);
    const snell = g.createRadialGradient(w * 0.5, -h * 0.04, 0, w * 0.5, -h * 0.02, snellR);
    snell.addColorStop(0, 'rgba(42, 178, 255, 0.28)');
    snell.addColorStop(0.42, 'rgba(0, 102, 218, 0.085)');
    snell.addColorStop(1, 'rgba(0, 40, 120, 0)');
    g.fillStyle = snell;
    g.fillRect(0, 0, w, h);

    // Abyssal floor vignette
    const floorH = Math.max(54, h * 0.18);
    const floorGrad = g.createLinearGradient(0, h - floorH, 0, h);
    floorGrad.addColorStop(0, 'rgba(0, 4, 12, 0)');
    floorGrad.addColorStop(1, 'rgba(0, 2, 8, 0.74)');
    g.fillStyle = floorGrad;
    g.fillRect(0, h - floorH, w, floorH);
  }

  function initSceneryOceanCanvas() {
    const canvas = document.getElementById('sceneryCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const bgCanvas = document.createElement('canvas');
    const SURF_STEPS = 28;
    const surfBackY = new Float32Array(SURF_STEPS + 1);
    const surfFrontY = new Float32Array(SURF_STEPS + 1);
    const surfRowY = new Float32Array(SURF_STEPS + 1);

    const sprites = {
      darkPlume: makeGlowSprite(128, [
        [0, 'rgba(18, 134, 245, 0.13)'],
        [0.45, 'rgba(8, 86, 198, 0.055)'],
        [1, 'rgba(0, 36, 112, 0)'],
      ]),
      darkRay: makeRaySprite('110, 214, 255'),
      darkAura: makeGlowSprite(128, [
        [0, 'rgba(92, 232, 255, 0.34)'],
        [0.42, 'rgba(12, 152, 255, 0.14)'],
        [1, 'rgba(0, 68, 210, 0)'],
      ]),
      moteGlow: makeGlowSprite(32, [
        [0, 'rgba(218, 250, 255, 1)'],
        [0.32, 'rgba(64, 206, 255, 0.65)'],
        [1, 'rgba(0, 120, 255, 0)'],
      ]),
      facet: makeGlowSprite(96, [
        [0, 'rgba(176, 242, 255, 0.56)'],
        [0.42, 'rgba(56, 186, 255, 0.18)'],
        [1, 'rgba(0, 110, 220, 0)'],
      ]),
      bubble: makeBubbleSprite(),
    };

    const SURF_ROWS = [
      { baseFrac: 0.22, ampFrac: 0.055, freq: 3.4, speed: -0.22, phase: 2.1, rx: 66, ry: 4.8, alpha: 0.46 },
      { baseFrac: 0.48, ampFrac: 0.095, freq: 2.5, speed: -0.28, phase: 1.5, rx: 88, ry: 7.2, alpha: 0.54 },
      { baseFrac: 0, ampFrac: 0, freq: 2.05, speed: 0.34, phase: 0.2, rx: 108, ry: 9.6, alpha: 0.64 },
    ];

    const LIGHT_BEAMS = [
      { u0: 0.20, w: 0.11, h: 0.78, speed: 0.044, a: 0.38 },
      { u0: 0.38, w: 0.105, h: 0.86, speed: 0.052, a: 0.48 },
      { u0: 0.56, w: 0.11, h: 0.92, speed: 0.058, a: 0.54 },
      { u0: 0.74, w: 0.115, h: 0.84, speed: 0.048, a: 0.46 },
      { u0: 0.88, w: 0.10, h: 0.72, speed: 0.042, a: 0.36 },
    ];

    // Deterministic schools of swimming pelagic tuna (seamless continuous wrap)
    const rng = createRng(20260417);
    const schools = [
      { dir: 1, yBase: 0.27, speed: 0.022, scale: 0.74, alpha: 0.68, phase: 0.28, count: 9 },
      { dir: -1, yBase: 0.42, speed: 0.018, scale: 0.58, alpha: 0.54, phase: 0.22, count: 11 },
      { dir: 1, yBase: 0.69, speed: 0.015, scale: 0.48, alpha: 0.44, phase: 0.64, count: 8 },
    ].map((sc) => {
      const members = [];
      for (let i = 0; i < sc.count; i++) {
        const ring = i === 0 ? 0 : Math.ceil(i / 4);
        const angle = i * 2.39996;
        members.push({
          ox: (rng() - 0.5) * 86 + Math.cos(angle) * ring * 20,
          oy: (rng() - 0.5) * 32 + Math.sin(angle) * ring * 11,
          size: 0.82 + rng() * 0.36,
          swimOff: rng() * TAU,
          bobOff: rng() * TAU,
        });
      }
      return { ...sc, members };
    });

    // Two graceful glowing jellyfish positioned harmoniously on opposite flanks
    const jellies = [
      { period: 92, offset: 18, dir: -1, yBase: 0.34, ySlope: -0.08, scale: 0.88, alpha: 0.94, freq: 0.30, phase: 0.4 },
      { period: 118, offset: 24, dir: 1, yBase: 0.63, ySlope: -0.07, scale: 0.66, alpha: 0.82, freq: 0.24, phase: 2.3 },
    ];

    // Bioluminescent drifting plankton motes
    const motes = Array.from({ length: 44 }, () => ({
      x: rng(),
      y: 0.14 + rng() * 0.82,
      vx: (rng() - 0.5) * 0.0055,
      vy: -0.002 - rng() * 0.0045,
      size: 2.2 + rng() * 4.4,
      phase: rng() * TAU,
      pulseSpeed: 0.6 + rng() * 1.1,
      alpha: 0.25 + rng() * 0.65,
    }));

    // Subtle rising micro-bubbles
    const bubbles = Array.from({ length: 16 }, () => ({
      x: rng(),
      y: rng(),
      vy: 0.016 + rng() * 0.022,
      r: 1.8 + rng() * 2.8,
      wobble: rng() * TAU,
      alpha: 0.16 + rng() * 0.28,
    }));

    let w = 0;
    let h = 0;
    let dpr = 1;
    let themeCache = null;

    function buildThemeGradients(height, curDpr) {
      const maxBand = Math.max(58, Math.min(108, height * 0.14));
      const surfBack = ctx.createLinearGradient(0, 0, 0, maxBand * 0.85);
      surfBack.addColorStop(0, 'rgba(42, 168, 248, 0.24)');
      surfBack.addColorStop(0.62, 'rgba(6, 72, 158, 0.10)');
      surfBack.addColorStop(1, 'rgba(2, 24, 62, 0)');

      const surfFront = ctx.createLinearGradient(0, 0, 0, maxBand);
      surfFront.addColorStop(0, 'rgba(72, 200, 255, 0.22)');
      surfFront.addColorStop(0.50, 'rgba(10, 96, 198, 0.11)');
      surfFront.addColorStop(1, 'rgba(2, 22, 54, 0)');

      const manta = ctx.createLinearGradient(0, -18, 0, 18);
      manta.addColorStop(0, '#0f2f54');
      manta.addColorStop(1, '#071a33');

      const shark = ctx.createLinearGradient(0, -16, 0, 16);
      shark.addColorStop(0, '#12385f');
      shark.addColorStop(1, '#081e38');

      const jellyTentacle = ctx.createLinearGradient(0, 6, 0, 108);
      jellyTentacle.addColorStop(0, 'rgba(144, 242, 255, 0.72)');
      jellyTentacle.addColorStop(0.5, 'rgba(18, 178, 255, 0.34)');
      jellyTentacle.addColorStop(1, 'rgba(0, 92, 220, 0)');

      const jellyArm = ctx.createLinearGradient(0, 4, 0, 92);
      jellyArm.addColorStop(0, 'rgba(218, 252, 255, 0.86)');
      jellyArm.addColorStop(0.45, 'rgba(36, 206, 255, 0.46)');
      jellyArm.addColorStop(1, 'rgba(0, 98, 240, 0)');

      const jellyBell = ctx.createRadialGradient(0, -12, 2, 0, -3, 40);
      jellyBell.addColorStop(0, 'rgba(232, 254, 255, 0.94)');
      jellyBell.addColorStop(0.38, 'rgba(32, 212, 255, 0.56)');
      jellyBell.addColorStop(0.78, 'rgba(0, 110, 248, 0.30)');
      jellyBell.addColorStop(1, 'rgba(0, 64, 204, 0.10)');

      return {
        surfBack,
        surfFront,
        manta,
        shark,
        jellyTentacle,
        jellyArm,
        jellyBell,
        fishFrames: makeFishFrames(curDpr),
      };
    }

    function resize() {
      const nw = Math.max(320, Math.round(canvas.offsetWidth || window.innerWidth));
      const nh = Math.max(200, Math.round(canvas.offsetHeight || window.innerHeight));
      const ndpr = clamp(window.devicePixelRatio || 1, 1, 2);
      if (nw === w && nh === h && ndpr === dpr && themeCache) return;
      w = nw;
      h = nh;
      dpr = ndpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      buildStaticBackdrop(bgCanvas, w, h);
      themeCache = buildThemeGradients(h, dpr);
    }

    function drawSurface(t) {
      const maxBand = Math.max(58, Math.min(108, h * 0.14));
      const surfBase = Math.max(30, Math.min(60, h * 0.078));
      const surfAmp = Math.max(6, Math.min(14, h * 0.020));

      ctx.save();
      for (let i = 0; i <= SURF_STEPS; i++) {
        const nx = i / SURF_STEPS;
        surfBackY[i] = gerstnerY(nx, t, maxBand * 0.52, maxBand * 0.12, 2.5, -0.24, 1.3);
        surfFrontY[i] = gerstnerY(nx, t, surfBase, surfAmp, 2.05, 0.34, 0.2);
      }

      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let i = 0; i <= SURF_STEPS; i++) ctx.lineTo((i / SURF_STEPS) * w, surfBackY[i]);
      ctx.lineTo(w, 0);
      ctx.closePath();
      ctx.fillStyle = themeCache.surfBack;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let i = 0; i <= SURF_STEPS; i++) ctx.lineTo((i / SURF_STEPS) * w, surfFrontY[i]);
      ctx.lineTo(w, 0);
      ctx.closePath();
      ctx.fillStyle = themeCache.surfFront;
      ctx.fill();

      const dxStep = (2 / SURF_STEPS) * w;
      ctx.globalCompositeOperation = 'lighter';
      for (let ri = 0; ri < SURF_ROWS.length; ri++) {
        const R = SURF_ROWS[ri];
        const base = ri === 2 ? surfBase : maxBand * R.baseFrac;
        const amp = ri === 2 ? surfAmp : maxBand * R.ampFrac;
        if (ri === 2) {
          surfRowY.set(surfFrontY);
        } else {
          for (let i = 0; i <= SURF_STEPS; i++) {
            surfRowY[i] = gerstnerY(i / SURF_STEPS, t, base, amp, R.freq, R.speed, R.phase);
          }
        }
        for (let i = 2; i < SURF_STEPS - 1; i += 3) {
          const y = surfRowY[i];
          const dy = surfRowY[i + 1] - surfRowY[i - 1];
          const ang = Math.atan2(dy, dxStep);
          const crest = clamp(0.55 - (y - base) / (amp * 1.9), 0, 1);
          const slopeLight = clamp(0.52 - dy * 0.14, 0.10, 1);
          const snellWeight = 0.36 + 0.64 * Math.sin((i / SURF_STEPS) * Math.PI);
          const rawA = R.alpha * (0.20 + 0.80 * crest) * slopeLight * snellWeight;
          const a = clamp(rawA * smoothstep(0.02, 0.14, rawA), 0, 1);
          if (a <= 0.005) continue;
          const x = (i / SURF_STEPS) * w;
          const cos = Math.cos(ang) * dpr;
          const sin = Math.sin(ang) * dpr;
          const rx = R.rx * (0.68 + 0.52 * crest);
          const ry = R.ry * (0.62 + 0.44 * slopeLight);
          ctx.setTransform(cos, sin, -sin, cos, x * dpr, (y - ry * 0.18) * dpr);
          ctx.globalAlpha = a;
          ctx.drawImage(sprites.facet, -rx, -ry, rx * 2, ry * 2);
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.restore();
    }

    function drawPlumesAndRays(t) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const x1 = w * (0.30 + 0.14 * Math.sin(t * 0.08));
      const y1 = h * (0.72 + 0.05 * Math.cos(t * 0.06));
      ctx.globalAlpha = 0.72;
      ctx.drawImage(sprites.darkPlume, x1 - w * 0.38, y1 - h * 0.28, w * 0.76, h * 0.56);

      const x2 = w * (0.72 + 0.12 * Math.cos(t * 0.07 + 1.1));
      const y2 = h * (0.42 + 0.05 * Math.sin(t * 0.055));
      ctx.globalAlpha = 0.54;
      ctx.drawImage(sprites.darkPlume, x2 - w * 0.35, y2 - h * 0.25, w * 0.70, h * 0.50);

      for (let i = 0; i < LIGHT_BEAMS.length; i++) {
        const b = LIGHT_BEAMS[i];
        const drift = Math.sin(t * b.speed + i * 1.4) * 0.045;
        const bx = (b.u0 + drift) * w;
        const bw = b.w * w * (0.92 + 0.12 * Math.sin(t * 0.28 + i));
        const bh = b.h * h;
        const tilt = -0.20 + Math.sin(t * 0.16 + i * 0.9) * 0.035;
        const shimmer = 0.72 + 0.28 * Math.sin(t * 0.42 + i * 2.1);

        ctx.save();
        ctx.translate(bx, -16);
        ctx.rotate(tilt);
        ctx.globalAlpha = 0.22 * b.a * shimmer;
        ctx.drawImage(sprites.darkRay, -bw * 0.5, 0, bw, bh);
        ctx.restore();
      }
      ctx.restore();
    }

    function drawManta(t, uiScale) {
      const period = 76;
      const u = ((t + 16) % period) / period;
      const fade = Math.min(1, u * 8, (1 - u) * 8);
      const x = w + 120 - u * (w + 240);
      const y = h * (0.56 - (u - 0.5) * 0.16) + Math.sin(t * 0.75) * 10;
      const wingPhase = t * 1.65;
      const wingFlap = Math.sin(wingPhase) * 11;
      const wingTipLag = Math.sin(wingPhase - 0.65) * 15;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(uiScale * 1.15, uiScale * 1.15);
      ctx.rotate(Math.sin(t * 0.45) * 0.04);
      ctx.globalAlpha = fade * 0.85;
      ctx.fillStyle = themeCache.manta;

      ctx.beginPath();
      ctx.moveTo(-34, -2);
      ctx.quadraticCurveTo(-24, -4, -14, -7);
      ctx.bezierCurveTo(-4, -16 - wingFlap * 0.6, 10, -24 - wingTipLag * 0.7, 22, -18 - wingTipLag);
      ctx.bezierCurveTo(16, -9 - wingFlap * 0.3, 12, -3, 16, 1);
      ctx.bezierCurveTo(10, 10 + wingFlap * 0.5, -2, 24 + wingTipLag * 0.8, 14, 28 + wingTipLag);
      ctx.bezierCurveTo(-2, 22 + wingFlap * 0.4, -14, 10, -26, 4);
      ctx.quadraticCurveTo(-32, 3, -34, -2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(56, 166, 238, 0.36)';
      ctx.lineWidth = 1.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(15, 1);
      ctx.quadraticCurveTo(34, 2 + Math.sin(wingPhase - 1.2) * 4, 56, 4 + Math.sin(wingPhase - 2.0) * 6);
      ctx.stroke();
      ctx.restore();
    }

    function drawDistantShark(t, uiScale) {
      const period = 88;
      const u = ((t + 9) % period) / period;
      const fade = Math.min(1, u * 8, (1 - u) * 8);
      const x = -140 + u * (w + 280);
      const y = h * (0.39 + Math.sin(u * Math.PI * 1.4) * 0.06);
      const wag = Math.sin(t * 2.4) * 4.5;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(uiScale * 1.05, uiScale * 1.05);
      ctx.globalAlpha = fade * 0.74;
      ctx.fillStyle = themeCache.shark;

      ctx.beginPath();
      ctx.moveTo(46, 0);
      ctx.quadraticCurveTo(26, -10, 4, -9);
      // Dorsal fin
      ctx.quadraticCurveTo(-2, -24, -11, -26);
      ctx.quadraticCurveTo(-10, -14, -15, -8);
      ctx.lineTo(-34, -3 + wag * 0.4);
      // Caudal tail
      ctx.lineTo(-48, -16 + wag);
      ctx.quadraticCurveTo(-41, -1 + wag * 0.65, -45, 12 + wag * 0.9);
      ctx.lineTo(-32, 3 + wag * 0.4);
      // Pectoral & belly
      ctx.quadraticCurveTo(-8, 8, 2, 16);
      ctx.quadraticCurveTo(10, 10, 14, 7);
      ctx.quadraticCurveTo(30, 8, 46, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawSchools(t, uiScale) {
      const frames = themeCache.fishFrames;
      const fCount = frames.length;
      const fw = 44 * uiScale;
      const fh = 22 * uiScale;

      ctx.save();
      for (let sIdx = 0; sIdx < schools.length; sIdx++) {
        const sc = schools[sIdx];
        const u = (sc.phase + t * sc.speed) % 1;
        const margin = 150;
        const cx = sc.dir > 0 ? -margin + u * (w + margin * 2) : w + margin - u * (w + margin * 2);
        const cy = h * sc.yBase + Math.sin(u * TAU + sIdx * 1.8) * h * 0.045;
        const edgeFade = Math.min(1, u * 10, (1 - u) * 10);

        for (let i = 0; i < sc.members.length; i++) {
          const m = sc.members[i];
          const mx = cx + m.ox * uiScale;
          const my = cy + m.oy * uiScale + Math.sin(t * 1.4 + m.bobOff) * 3.5;
          const sz = sc.scale * m.size;
          const frameIdx = Math.floor((((t * 3.6 + m.swimOff) % TAU) / TAU) * fCount + fCount) % fCount;
          const spr = frames[frameIdx];

          ctx.globalAlpha = sc.alpha * edgeFade;
          const sx = sc.dir * sz * dpr;
          const sy = sz * dpr;
          ctx.setTransform(sx, 0, 0, sy, mx * dpr, my * dpr);
          ctx.drawImage(spr, -fw * 0.5, -fh * 0.5, fw, fh);
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.restore();
    }

    function drawJellyfish(t, cfg, uiScale) {
      const u = ((t + cfg.offset) % cfg.period) / cfg.period;
      const edgeFade = Math.min(1, u * 10, (1 - u) * 10);
      if (edgeFade <= 0.01) return;

      const cycle = ((t * cfg.freq + cfg.phase) % 1 + 1) % 1;
      const contract =
        cycle < 0.32
          ? Math.sin((cycle / 0.32) * Math.PI * 0.5)
          : Math.cos(((cycle - 0.32) / 0.68) * Math.PI * 0.5);
      const effScale = cfg.scale * uiScale;
      const surge = Math.sin(cycle * TAU - 0.7) * 5.5 * effScale;

      const x = cfg.dir > 0 ? -90 + u * (w + 180) : w + 90 - u * (w + 180);
      const y = h * cfg.yBase + Math.sin(u * TAU + cfg.phase) * h * 0.055 + cfg.ySlope * (u - 0.5) * h;
      const tilt = cfg.dir * 0.16 + Math.sin(t * 0.5 + cfg.phase) * 0.08;

      ctx.save();
      ctx.translate(x + Math.sin(tilt) * surge, y - Math.cos(tilt) * surge);
      ctx.rotate(tilt);
      ctx.scale(effScale, effScale);
      ctx.globalAlpha = edgeFade * cfg.alpha;

      // Bioluminescent halo
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = edgeFade * cfg.alpha * (0.76 + contract * 0.24);
      ctx.drawImage(sprites.darkAura, -74, -66, 148, 144);
      ctx.restore();

      const bellW = 35 * (1.07 - contract * 0.17);
      const bellH = 27 * (0.94 + contract * 0.15);

      ctx.strokeStyle = themeCache.jellyTentacle;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      const tentacleCount = 7;
      for (let i = 0; i < tentacleCount; i++) {
        const frac = i / (tentacleCount - 1) - 0.5;
        const tx0 = frac * bellW * 1.54;
        const len = (62 + (1 - Math.abs(frac) * 1.4) * 38) * (1 + contract * 0.05);
        ctx.moveTo(tx0, 6);
        for (let s = 1; s <= 6; s++) {
          const k = s / 6;
          const sway = Math.sin(t * 2.0 - k * 3.5 + i * 0.9 + cfg.phase) * (5 + k * 9.5);
          const flare = frac * k * 10 * (1 - contract * 0.35);
          ctx.lineTo(tx0 + flare + sway, 6 + k * len);
        }
      }
      ctx.stroke();

      ctx.strokeStyle = themeCache.jellyArm;
      ctx.lineCap = 'round';
      for (let a = -1; a <= 1; a++) {
        const len = a === 0 ? 84 : 70;
        ctx.lineWidth = a === 0 ? 3.2 : 2.3;
        ctx.beginPath();
        ctx.moveTo(a * 6, 4);
        for (let s = 1; s <= 6; s++) {
          const k = s / 6;
          const wave = Math.sin(t * 2.2 - k * 3.9 + a * 1.4 + cfg.phase) * (4 + k * 7.5);
          ctx.lineTo(a * (6 + k * 5) + wave, 4 + k * len);
        }
        ctx.stroke();
      }

      ctx.fillStyle = themeCache.jellyBell;
      ctx.beginPath();
      ctx.moveTo(-bellW, 7);
      ctx.bezierCurveTo(-bellW * 1.02, -bellH * 1.15, bellW * 1.02, -bellH * 1.15, bellW, 7);
      ctx.bezierCurveTo(bellW * 0.55, 11, -bellW * 0.55, 11, -bellW, 7);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(170, 246, 255, 0.88)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-bellW * 0.56, -bellH * 0.36);
      ctx.quadraticCurveTo(0, -bellH * 0.78, bellW * 0.56, -bellH * 0.36);
      ctx.strokeStyle = 'rgba(232, 254, 255, 0.70)';
      ctx.lineWidth = 1.65;
      ctx.stroke();

      ctx.restore();
    }

    function drawMotesAndBubbles(t, dt) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x = (m.x + m.vx * dt + 1) % 1;
        m.y += m.vy * dt;
        if (m.y < 0.08) m.y = 0.96;
        const pulse = 0.45 + 0.55 * Math.sin(t * m.pulseSpeed + m.phase);
        const s = m.size * (0.85 + 0.3 * pulse);
        ctx.globalAlpha = m.alpha * pulse * 0.72;
        ctx.drawImage(sprites.moteGlow, m.x * w - s, m.y * h - s, s * 2, s * 2);
      }

      ctx.globalCompositeOperation = 'source-over';
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.y -= b.vy * dt;
        if (b.y < 0.06) {
          b.y = 1.02;
          b.x = (b.x + 0.37) % 1;
        }
        const bx = b.x * w + Math.sin(t * 1.4 + b.wobble) * 6;
        const by = b.y * h;
        const edgeFade = smoothstep(0.06, 0.16, b.y) * smoothstep(1.02, 0.90, b.y);
        ctx.globalAlpha = b.alpha * edgeFade;
        ctx.drawImage(sprites.bubble, bx - b.r, by - b.r, b.r * 2, b.r * 2);
      }
      ctx.restore();
    }

    let running = false;
    let visible = true;
    let rafId = 0;
    let simTime = 0;
    let lastTs = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function renderFrame(ts) {
      rafId = 0;
      if (!w || !h) resize();
      const dt = lastTs ? clamp((ts - lastTs) / 1000, 0, 0.05) : 0.016;
      lastTs = ts;
      if (!reduced) simTime += dt;

      const uiScale = clamp(Math.min(w, h) / 760, 0.58, 1.24);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.drawImage(bgCanvas, 0, 0, w, h);

      drawPlumesAndRays(simTime);
      drawSurface(simTime);
      drawDistantShark(simTime, uiScale);
      drawManta(simTime, uiScale);
      drawSchools(simTime, uiScale);
      drawMotesAndBubbles(simTime, reduced ? 0 : dt);
      for (let i = 0; i < jellies.length; i++) {
        drawJellyfish(simTime, jellies[i], uiScale);
      }

      if (running && visible && !reduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    function start() {
      if (running) return;
      running = true;
      lastTs = 0;
      if (!rafId) rafId = window.requestAnimationFrame(renderFrame);
    }

    function stop() {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    resize();
    renderFrame(performance.now());

    window.addEventListener('resize', () => {
      resize();
      if (!rafId) renderFrame(performance.now());
    }, { passive: true });

    const section = document.getElementById('scenery') || canvas;
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible && !document.hidden) start();
          else stop();
        },
        { rootMargin: '200px 0px' }
      );
      obs.observe(section);
    } else {
      start();
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (visible) start();
    });
  }

  // Live crisp Pomodoro countdown readout inside Scenery Mode (seamless continuous loop)
  function initSceneryClock() {
    const timeEl = document.getElementById('sceneryClockTime');
    const fillEl = document.getElementById('sceneryProgressFill');
    if (!timeEl) return;

    const TOTAL_SEC = 25 * 60;
    let remainingSec = 14 * 60 + 28; // starts at crisp 14:28

    function paint() {
      const m = Math.floor(remainingSec / 60);
      const s = remainingSec % 60;
      timeEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      if (fillEl) {
        const progress = (TOTAL_SEC - remainingSec) / TOTAL_SEC;
        fillEl.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    }

    paint();
    window.setInterval(() => {
      remainingSec = remainingSec > 1 ? remainingSec - 1 : TOTAL_SEC;
      paint();
    }, 1000);
  }

  initSceneryOceanCanvas();
  initSceneryClock();
})();
