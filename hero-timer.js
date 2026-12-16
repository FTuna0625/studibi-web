/*
 * Studibi Live Hero iPhone Timer (60 FPS Retina Canvas + Exact Slim Hollow Liquid Glass Ring)
 * - True 1x real-time calm countdown loop (20s -> 00:00 full ring drain, brief hold, smooth refill)
 * - Live Studibi Dark Ocean background behind the hollow glass ring (surface waves, rays, jellyfish, motes)
 * - Instant freeze when scrolled off-screen via IntersectionObserver; resumes cleanly from exact frame
 * - Full TR / EN synchronization automatically handled via DOM data-i18n attributes
 */
(function () {
  const TAU = Math.PI * 2;
  const RING_RADIUS = 128;
  const RING_CIRC = TAU * RING_RADIUS;
  const SHEEN_RADIUS = 129.6;
  const SHEEN_CIRC = TAU * SHEEN_RADIUS;

  function makeGlow(size, stops) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const half = size * 0.5;
    const grad = g.createRadialGradient(half, half, 0, half, half, half);
    for (const [o, col] of stops) grad.addColorStop(o, col);
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return c;
  }

  function initHeroPhoneTimer() {
    const phone = document.getElementById('heroPhoneSim');
    const canvas = document.getElementById('heroOceanCanvas');
    const timeEl = document.getElementById('heroTimerReadout');
    const glowArc = document.getElementById('heroRingGlow');
    const fillArc = document.getElementById('heroRingFill');
    const sheenArc = document.getElementById('heroRingSheen');

    if (!phone || !canvas || !timeEl || !fillArc) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Configure exact SVG circumferences
    [glowArc, fillArc].forEach((el) => {
      if (el) el.setAttribute('stroke-dasharray', RING_CIRC.toFixed(2));
    });
    if (sheenArc) sheenArc.setAttribute('stroke-dasharray', SHEEN_CIRC.toFixed(2));

    const auraSprite = makeGlow(128, [
      [0, 'rgba(92, 232, 255, 0.34)'],
      [0.42, 'rgba(12, 152, 255, 0.14)'],
      [1, 'rgba(0, 68, 210, 0)'],
    ]);
    const moteSprite = makeGlow(32, [
      [0, 'rgba(218, 250, 255, 1)'],
      [0.34, 'rgba(64, 206, 255, 0.62)'],
      [1, 'rgba(0, 120, 255, 0)'],
    ]);

    const motes = [];
    let seed = 918273;
    const rng = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 24; i++) {
      motes.push({
        x: rng(),
        y: 0.12 + rng() * 0.84,
        vx: (rng() - 0.5) * 0.012,
        vy: -0.004 - rng() * 0.008,
        size: 1.4 + rng() * 2.4,
        phase: rng() * TAU,
        speed: 0.8 + rng() * 1.2,
        alpha: 0.28 + rng() * 0.58,
      });
    }

    let w = 0;
    let h = 0;
    let dpr = 1;
    let bgGrad = null;
    let snellGrad = null;
    let bellGrad = null;
    let tentacleGrad = null;

    function resize() {
      const nw = Math.max(180, Math.round(canvas.offsetWidth || 220));
      const nh = Math.max(360, Math.round(canvas.offsetHeight || 476));
      const ndpr = Math.min(3, Math.max(2, window.devicePixelRatio || 2));
      if (nw === w && nh === h && ndpr === dpr && bgGrad) return;
      w = nw;
      h = nh;
      dpr = ndpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#092c54');
      bgGrad.addColorStop(0.18, '#041936');
      bgGrad.addColorStop(0.50, '#020d20');
      bgGrad.addColorStop(0.84, '#010714');
      bgGrad.addColorStop(1, '#00040c');

      snellGrad = ctx.createRadialGradient(w * 0.5, -h * 0.02, 0, w * 0.5, 0, Math.max(w, h * 0.45));
      snellGrad.addColorStop(0, 'rgba(62, 194, 255, 0.34)');
      snellGrad.addColorStop(0.45, 'rgba(10, 114, 224, 0.11)');
      snellGrad.addColorStop(1, 'rgba(0, 40, 120, 0)');

      bellGrad = ctx.createRadialGradient(0, -10, 1.5, 0, -2, 32);
      bellGrad.addColorStop(0, 'rgba(232, 254, 255, 0.92)');
      bellGrad.addColorStop(0.42, 'rgba(32, 212, 255, 0.52)');
      bellGrad.addColorStop(0.82, 'rgba(0, 110, 248, 0.26)');
      bellGrad.addColorStop(1, 'rgba(0, 64, 204, 0.08)');

      tentacleGrad = ctx.createLinearGradient(0, 5, 0, 84);
      tentacleGrad.addColorStop(0, 'rgba(144, 242, 255, 0.65)');
      tentacleGrad.addColorStop(0.55, 'rgba(18, 178, 255, 0.28)');
      tentacleGrad.addColorStop(1, 'rgba(0, 92, 220, 0)');
    }

    function drawOcean(t, dt) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = snellGrad;
      ctx.fillRect(0, 0, w, h * 0.55);

      // Gentle undulating surface waves at top
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let i = 0; i <= 16; i++) {
        const nx = i / 16;
        const wy = h * 0.07 + Math.sin(nx * TAU * 1.8 + t * 0.48) * 5.5 + Math.cos(nx * TAU * 3.1 - t * 0.36) * 2.5;
        ctx.lineTo(nx * w, wy);
      }
      ctx.lineTo(w, 0);
      ctx.closePath();
      ctx.fillStyle = 'rgba(72, 200, 255, 0.16)';
      ctx.fill();

      // Subtle diagonal underwater sunlight shafts
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 3; i++) {
        const bx = w * (0.24 + i * 0.28 + Math.sin(t * 0.14 + i * 1.7) * 0.05);
        const bw = w * 0.22;
        const beamGrad = ctx.createLinearGradient(0, 0, 0, h * 0.72);
        const a = 0.07 + 0.025 * Math.sin(t * 0.45 + i * 2.1);
        beamGrad.addColorStop(0, `rgba(120, 220, 255, ${a})`);
        beamGrad.addColorStop(0.5, `rgba(48, 165, 255, ${a * 0.45})`);
        beamGrad.addColorStop(1, 'rgba(0, 90, 200, 0)');
        ctx.save();
        ctx.translate(bx, -10);
        ctx.rotate(-0.22 + Math.sin(t * 0.18 + i) * 0.03);
        ctx.fillStyle = beamGrad;
        ctx.fillRect(-bw * 0.5, 0, bw, h * 0.72);
        ctx.restore();
      }

      // Drifting bioluminescent plankton motes
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x = (m.x + m.vx * dt + 1) % 1;
        m.y += m.vy * dt;
        if (m.y < 0.06) m.y = 0.96;
        const pulse = 0.45 + 0.55 * Math.sin(t * m.speed + m.phase);
        const r = m.size * (0.85 + 0.28 * pulse);
        ctx.globalAlpha = m.alpha * pulse * 0.72;
        ctx.drawImage(moteSprite, m.x * w - r, m.y * h - r, r * 2, r * 2);
      }

      // Single serene bioluminescent jellyfish gliding gracefully behind the hollow glass ring
      const jPeriod = 38;
      const u = ((t + 16) % jPeriod) / jPeriod;
      const edgeFade = Math.min(1, u * 7, (1 - u) * 7);
      const cycle = ((t * 0.28) % 1 + 1) % 1;
      const contract = cycle < 0.32
        ? Math.sin((cycle / 0.32) * Math.PI * 0.5)
        : Math.cos(((cycle - 0.32) / 0.68) * Math.PI * 0.5);
      const jx = w * (0.88 - u * 0.76);
      const jy = h * (0.58 - u * 0.14) + Math.sin(t * 0.7) * 5;
      const jScale = (w / 390) * 0.82;

      ctx.save();
      ctx.translate(jx, jy - Math.sin(cycle * TAU - 0.7) * 3.5);
      ctx.rotate(-0.14 + Math.sin(t * 0.4) * 0.06);
      ctx.scale(jScale, jScale);
      ctx.globalAlpha = edgeFade * 0.74;

      ctx.drawImage(auraSprite, -62, -56, 124, 120);

      ctx.globalCompositeOperation = 'source-over';
      const bw = 28 * (1.07 - contract * 0.17);
      const bh = 22 * (0.94 + contract * 0.15);
      ctx.strokeStyle = tentacleGrad;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const frac = i / 5 - 0.5;
        const tx0 = frac * bw * 1.48;
        const len = 52 + (1 - Math.abs(frac) * 1.4) * 28;
        ctx.moveTo(tx0, 5);
        for (let s = 1; s <= 5; s++) {
          const k = s / 5;
          const sway = Math.sin(t * 2.0 - k * 3.4 + i * 0.9) * (3.5 + k * 7);
          ctx.lineTo(tx0 + frac * k * 8 + sway, 5 + k * len);
        }
      }
      ctx.stroke();

      ctx.fillStyle = bellGrad;
      ctx.beginPath();
      ctx.moveTo(-bw, 6);
      ctx.bezierCurveTo(-bw * 1.02, -bh * 1.15, bw * 1.02, -bh * 1.15, bw, 6);
      ctx.bezierCurveTo(bw * 0.55, 9, -bw * 0.55, 9, -bw, 6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(170, 246, 255, 0.84)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    // Real-time 1x full-cycle loop: 20s smooth countdown to 00:00 -> 0.9s pause -> 0.9s smooth refill
    const COUNTDOWN_SEC = 20;
    const HOLD_SEC = 0.9;
    const REFILL_SEC = 0.9;
    const CYCLE_SEC = COUNTDOWN_SEC + HOLD_SEC + REFILL_SEC;

    let simTime = 4.0; // starts at 00:16 (~80% full) on initial load, drains smoothly all the way to 00:00
    let lastShownSec = -1;

    function updateRing(t) {
      const c = t % CYCLE_SEC;
      let ratio = 0;
      let displaySec = 0;

      if (c < COUNTDOWN_SEC) {
        const remaining = COUNTDOWN_SEC - c;
        ratio = remaining / COUNTDOWN_SEC;
        displaySec = Math.ceil(remaining);
      } else if (c < COUNTDOWN_SEC + HOLD_SEC) {
        ratio = 0;
        displaySec = 0;
      } else {
        const rp = (c - COUNTDOWN_SEC - HOLD_SEC) / REFILL_SEC;
        // Smooth easeOutCubic refill
        ratio = 1 - Math.pow(1 - rp, 3);
        displaySec = Math.round(ratio * COUNTDOWN_SEC);
      }

      const ringOffset = RING_CIRC * (1 - ratio);
      const sheenOffset = SHEEN_CIRC * (1 - ratio);
      const visible = ratio > 0.002 ? '1' : '0';

      if (glowArc) {
        glowArc.setAttribute('stroke-dashoffset', ringOffset.toFixed(2));
        glowArc.style.opacity = ratio > 0.002 ? '0.26' : '0';
      }
      fillArc.setAttribute('stroke-dashoffset', ringOffset.toFixed(2));
      fillArc.style.opacity = visible;
      if (sheenArc) {
        sheenArc.setAttribute('stroke-dashoffset', sheenOffset.toFixed(2));
        sheenArc.style.opacity = ratio > 0.002 ? '0.72' : '0';
      }

      if (displaySec !== lastShownSec) {
        lastShownSec = displaySec;
        const m = Math.floor(displaySec / 60);
        const s = displaySec % 60;
        timeEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      }
    }

    let inView = true;
    let running = false;
    let rafId = 0;
    let lastTs = 0;

    function frame(ts) {
      rafId = 0;
      if (!w || !h) resize();
      const dt = lastTs ? Math.min(0.05, Math.max(0, (ts - lastTs) / 1000)) : 0.016;
      lastTs = ts;

      if (!reduced) simTime += dt;
      drawOcean(simTime, reduced ? 0 : dt);
      updateRing(simTime);

      if (running && inView && !reduced) {
        rafId = window.requestAnimationFrame(frame);
      }
    }

    function start() {
      if (running || reduced) return;
      running = true;
      lastTs = 0;
      if (!rafId) rafId = window.requestAnimationFrame(frame);
    }

    function freeze() {
      running = false;
      lastTs = 0;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    resize();
    updateRing(simTime);
    drawOcean(simTime, 0);

    window.addEventListener('resize', () => {
      resize();
      if (!rafId) {
        drawOcean(simTime, 0);
        updateRing(simTime);
      }
    }, { passive: true });

    // Freeze instantly when scrolled down off-screen; resume smoothly from exact frozen frame on return
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? false;
          phone.dataset.frozen = inView ? 'false' : 'true';
          if (inView && !document.hidden) start();
          else freeze();
        },
        { threshold: 0.12 }
      );
      obs.observe(phone);
    } else {
      start();
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) freeze();
      else if (inView) start();
    });
  }

  initHeroPhoneTimer();
})();
