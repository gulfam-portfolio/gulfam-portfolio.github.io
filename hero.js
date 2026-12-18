// Hero background: poora Premiere Pro jaisa workspace (still, koi motion nahi)
(function () {
  const cv = document.getElementById("heroCanvas"); if (!cv) return;
  const ctx = cv.getContext("2d");
  const FONT = '"Inter","Noto Sans Devanagari",system-ui,sans-serif';
  const BLUE = "#4a9eff", GOLD = "#f5b627", LINE = "#2a2a2f", PANEL = "#19191c", DIM = "#85858e";

  // Clips: s = shuruaat, e = ant (0-100), n = naam, f = filmstrip frame, k = waveform
  const TITLE = ["#7d63b8", "#58438c"], GFX = ["#4f67b5", "#384a88"], ADJ = ["#8f5874", "#693f55"];
  const VIDEO = ["#3f5c96", "#2c426f"], VOICE = ["#2b6b52", "#1c4a39"], SFX = ["#2a666c", "#1b464b"], MUSIC = ["#35603f", "#23432c"];
  const TRACKS = [
    { id: "V3", h: 0.62, clips: [{ s: 5, e: 25, n: "Title", c: TITLE }, { s: 46, e: 72, n: "Main Title", c: TITLE, on: 1 }, { s: 84, e: 100, n: "Credits", c: TITLE }] },
    { id: "V2", h: 0.62, clips: [{ s: 14, e: 43, n: "Map Animation", c: GFX }, { s: 43.5, e: 100, n: "Color Grade", c: ADJ }] },
    { id: "V1", h: 1.5, clips: [{ s: 0, e: 21, n: "Scene 01", c: VIDEO, f: 1 }, { s: 21, e: 45, n: "Scene 02", c: VIDEO, f: 2 }, { s: 45, e: 75, n: "Scene 03", c: VIDEO, f: 3 }, { s: 75, e: 100, n: "Scene 04", c: VIDEO, f: 4 }] },
    { id: "A1", h: 1.15, clips: [{ s: 0, e: 43, n: "Voiceover", c: VOICE, k: 1 }, { s: 44.5, e: 100, n: "Voiceover", c: VOICE, k: 2 }] },
    { id: "A2", h: 0.8, clips: [{ s: 17, e: 35, n: "Whoosh", c: SFX, k: 4 }, { s: 45, e: 64, n: "Impact", c: SFX, k: 5 }, { s: 75, e: 93, n: "Riser", c: SFX, k: 6 }] },
    { id: "A3", h: 0.95, clips: [{ s: 0, e: 100, n: "Background Score", c: MUSIC, k: 8 }] }
  ];
  const PLAY = 59;

  const img = {};
  ["monitor", "f1", "f2", "f3", "f4"].forEach((n) => { const i = new Image(); i.onload = draw; i.src = `images/hero/${n}.jpg`; img[n] = i; });
  const ready = (i) => i && i.complete && i.naturalWidth;

  const rect = (x, y, w, h, f) => { ctx.fillStyle = f; ctx.fillRect(x, y, w, h); };
  const rr = (x, y, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (f) { ctx.fillStyle = f; ctx.fill(); } };
  const font = (size, weight) => { ctx.font = `${weight} ${size}px ${FONT}`; };
  const text = (s, x, y, size, color, weight = 500, align = "left") => {
    font(size, weight); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = "middle"; ctx.fillText(s, x, y);
  };
  const diamond = (x, y, r, f) => { ctx.fillStyle = f; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.fill(); };
  const noise = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

  function level(k, p, r) {                                   // r = clip ke andar 0..1
    const n = noise(p + k * 100);
    if (k <= 2) {                                             // voice: shabd aur pause
      const word = Math.max(0, Math.sin(p * 0.19 + k) * 0.6 + Math.sin(p * 0.071 + k * 3) * 0.55 + 0.25);
      return 0.05 + Math.min(1, word) * (0.35 + n * 0.6);
    }
    if (k === 6) return r * r * (0.55 + n * 0.45);            // riser
    if (k <= 5) return Math.exp(-4.2 * Math.abs(r - (k === 4 ? 0.4 : 0.06))) * (0.6 + n * 0.4);
    return 0.28 + 0.2 * Math.sin(p * 0.03) + n * 0.34;        // music
  }

  function drawClip(c, x, y, w, h) {
    ctx.save(); rr(x, y, w, h, 4); ctx.clip();
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, c.c[0]); g.addColorStop(1, c.c[1]);
    rect(x, y, w, h, g);
    const bar = Math.min(16, h);
    if (c.f) {
      const i = img["f" + c.f], th = h - bar, tw = th * 16 / 9;
      if (ready(i)) for (let tx = x; tx < x + w; tx += tw) { ctx.drawImage(i, tx, y + bar, tw, th); rect(tx + tw - 1, y + bar, 1, th, "rgba(0,0,0,.45)"); }
    } else if (c.k) {
      const top = y + (h > 30 ? bar : 2), ah = y + h - top - 3, mid = top + ah / 2;
      ctx.fillStyle = "rgba(205,240,222,.62)";
      for (let i = 2, n = 0; i < w - 1; i += 2.5, n++) { const bh = Math.max(1, Math.min(1, level(c.k, n, i / w)) * ah); ctx.fillRect(x + i, mid - bh / 2, 1.25, bh); }
    }
    font(10, 600); const ty = h > 30 ? y + bar / 2 + 0.5 : y + h / 2 + 0.5;
    if (ctx.measureText(c.n).width + 14 < w) {                // naam poora aaye tabhi likho
      if (c.k && h <= 30) rect(x, y, ctx.measureText(c.n).width + 14, h, c.c[1]);
      text(c.n, x + 7, ty, 10, "rgba(255,255,255,.9)", 600);
    }
    rect(x, y, w, 1, "rgba(255,255,255,.2)");
    ctx.restore();
    if (c.on) { rr(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 4); ctx.strokeStyle = GOLD; ctx.lineWidth = 1.5; ctx.stroke(); }
  }

  function monitor(x, y, w, h) {
    rect(x, y, w, h, "#101012");
    const ctl = 34, iw = Math.min(w, (h - ctl) * 16 / 9), ih = iw * 9 / 16, ix = x + (w - iw) / 2, iy = y + (h - ctl - ih) / 2;
    if (ready(img.monitor)) ctx.drawImage(img.monitor, ix, iy, iw, ih);
    const cy = y + h - ctl / 2, cx = x + w / 2;
    rect(x, y + h - ctl, w, ctl, PANEL);
    text("00:00:14:08", x + 12, cy, 11, BLUE, 600);
    if (w > 330) text("00:01:20:00", x + w - 12, cy, 11, DIM, 500, "right");
    ctx.fillStyle = "#e9e9ec"; ctx.beginPath(); ctx.moveTo(cx - 5, cy - 7); ctx.lineTo(cx + 7, cy); ctx.lineTo(cx - 5, cy + 7); ctx.fill();
    ctx.fillStyle = DIM;
    [[-1, cx - 26], [1, cx + 27]].forEach(([d, bx]) => { ctx.beginPath(); ctx.moveTo(bx - 4 * d, cy - 5); ctx.lineTo(bx + 4 * d, cy); ctx.lineTo(bx - 4 * d, cy + 5); ctx.fill(); ctx.fillRect(bx + 5 * d - 0.75, cy - 5, 1.5, 10); });
  }

  function timeline(x0, y0, W, H) {
    const small = W < 500, left = small ? 42 : 92, rulerH = 30, foot = 8, span = W - left, top = y0 + rulerH, x = x0 + left;
    rect(x0, y0, W, H, "#131316");
    text(small ? "14:08" : "00:00:14:08", x0 + (small ? 6 : 12), y0 + rulerH / 2, small ? 10.5 : 11.5, BLUE, 600);
    const major = small ? 25 : 12.5;
    for (let p = 0, i = 0; p < 100; p += major / 10, i++) {
      const b = i % 10 === 0; rect(x + span * p / 100, top - (b ? 9 : 5), 1, b ? 9 : 5, b ? "#6c6c75" : "#37373d");
      if (b) text(`00:${String(Math.round(p * 0.24)).padStart(2, "0")}`, x + span * p / 100 + 5, y0 + 13, 9.5, DIM);
    }
    const gap = 6, sum = TRACKS.reduce((a, t) => a + t.h, 0), unit = (H - rulerH - foot - gap) / sum; let y = top;
    TRACKS.forEach((t, i) => {
      const h = unit * t.h, audio = t.id[0] === "A"; if (i === 3) { y += gap; }
      const yy = y, c = yy + h / 2, on = t.id === "V1" || t.id === "A1";
      rect(x, yy, span, h - 1, "#19191d"); rect(x0, yy, left - 1, h - 1, "#1e1e22");
      rr(x0 + 8, c - 8.5, 26, 16, 3, on ? "#2c6fbe" : "#2d2d33"); text(t.id, x0 + 21, c, 9.5, on ? "#fff" : "#aeaeb7", 700, "center");
      if (!small) {
        if (audio) { text("M", x0 + 52, c, 10, DIM, 600, "center"); text("S", x0 + 70, c, 10, DIM, 600, "center"); }
        else { ctx.strokeStyle = DIM; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.ellipse(x0 + 61, c, 6.5, 3.9, 0, 0, 7); ctx.stroke(); ctx.fillStyle = DIM; ctx.beginPath(); ctx.arc(x0 + 61, c, 1.8, 0, 7); ctx.fill(); }
      }
      t.clips.forEach((k) => drawClip(k, x + span * k.s / 100 + 0.5, yy + 1.5, span * (k.e - k.s) / 100 - 1.5, h - 4));
      y += h;
    });
    const px = x + span * PLAY / 100;
    ctx.save(); ctx.shadowColor = BLUE; ctx.shadowBlur = 10; rect(px - 0.75, top - 8, 1.5, y0 + H - top + 8, BLUE); ctx.restore();
    ctx.fillStyle = BLUE; ctx.beginPath(); ctx.moveTo(px - 6, top - 15); ctx.lineTo(px + 6, top - 15); ctx.lineTo(px + 6, top - 8); ctx.lineTo(px, top - 1); ctx.lineTo(px - 6, top - 8); ctx.fill();
  }

  // monitor aur timeline ki jagah page ke khaali boxes (#heroMon, #heroTl) se aati hai
  const mon = document.getElementById("heroMon"), tl = document.getElementById("heroTl");
  function draw() {
    const d = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2.5), W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    const o = cv.getBoundingClientRect(), box = (el) => { const r = el.getBoundingClientRect(); return [r.left - o.left, r.top - o.top, r.width, r.height]; };
    const m = box(mon), t = box(tl);
    const g = ctx.createLinearGradient(0, 0, 0, t[1]); g.addColorStop(0, "#0b0b0d"); g.addColorStop(1, "#131316"); rect(0, 0, W, t[1], g);
    const glow = ctx.createRadialGradient(m[0] + m[2] / 2, m[1] + m[3] / 2, 0, m[0] + m[2] / 2, m[1] + m[3] / 2, m[2] * 0.95);
    glow.addColorStop(0, "rgba(245,182,39,.14)"); glow.addColorStop(1, "rgba(245,182,39,0)"); rect(0, 0, W, t[1], glow);
    monitor(...m);
    ctx.strokeStyle = "#2c2c32"; ctx.lineWidth = 1; ctx.strokeRect(m[0] + 0.5, m[1] + 0.5, m[2] - 1, m[3] - 1);
    timeline(...t); rect(0, t[1], W, 1, "#34343b"); rect(0, t[1] + t[3], W, 1, "#26262c");
  }
  const ro = new ResizeObserver(draw); [cv, mon, tl].forEach((e) => ro.observe(e));
  if (document.fonts) document.fonts.ready.then(draw);
  draw();
})();
