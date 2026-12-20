/* Flying Pig Racers: all the art, drawn in code in Jaime's house style.
 * Flat fills, one warm-brown outline (#7a4e32), round joins, dot eyes, pink cheeks.
 * No gradients, no gloss. Every shape is one smooth path (no stacked circles).
 */
(function () {
  "use strict";
  const OUT = "#7a4e32";

  const PIGS = {
    pink:  { name: "Rosie",   fur: "#ffc9d5", belly: "#ffe1e8", snout: "#ff9fb6", cheek: "#ff8fab", hoof: "#e98fa5", trail: "#ffb3c6", trail2: "#ffd6e1" },
    peach: { name: "Biscuit", fur: "#ffd8b5", belly: "#ffebd6", snout: "#ffb088", cheek: "#ff9f8f", hoof: "#e7a37c", trail: "#ffc79e", trail2: "#ffe2c9" },
    mint:  { name: "Minty",   fur: "#c6ecd5", belly: "#e2f6ea", snout: "#96d8b2", cheek: "#ffb0c0", hoof: "#86c3a1", trail: "#a5e0be", trail2: "#d2f1df" },
    lilac: { name: "Lulu",    fur: "#ddcff7", belly: "#eee6fb", snout: "#c1aaf0", cheek: "#ffb0c0", hoof: "#ad97dc", trail: "#c9b4f2", trail2: "#e4d9fa" },
  };
  const RAINBOW = ["#ffb3c6", "#ffd59a", "#fff0a0", "#b5e8c4", "#b6d8ff", "#d4c0f5"];
  const WING = "#fffdf8", FEATHER = "#e8d6c4";

  const P = (d) => new Path2D(d);
  // ---- pig parts, in a 100-unit box centred on (0,0); ear tips near -54, hooves at +46 ----
  const PIG = {
    head: P("M0 -40 C22 -40 34 -28 34 -13 C34 3 19 10 0 10 C-19 10 -34 3 -34 -13 C-34 -28 -22 -40 0 -40 Z"),
    earL: P("M-9 -38 C-17 -51 -33 -57 -42 -51 C-43 -41 -37 -31 -29 -26 Z"),
    earInL: P("M-15 -40 C-21 -48 -31 -52 -37 -48.5 C-37.5 -42 -34 -36 -29 -32 Z"),
    body: P("M-18 0 C-25 12 -25 30 -16 37 C-8 41 8 41 16 37 C25 30 25 12 18 0 Z"),
    belly: P("M0 13 C8 13 11 19 11 25 C11 32 6 36 0 36 C-6 36 -11 32 -11 25 C-11 19 -8 13 0 13 Z"),
    leg: P("M-14 33 L-14 43 Q-14 46.5 -10.5 46.5 L-5.5 46.5 Q-2 46.5 -2 43 L-2 35 Z"),
    hoof: P("M-14 41.5 L-2 41.5 L-2 43 Q-2 46.5 -5.5 46.5 L-10.5 46.5 Q-14 46.5 -14 43 Z"),
    arm: P("M-17 13 C-22 17 -20 24 -14.5 23 C-11 22 -11.5 15 -17 13 Z"),
    wing: P("M14 4 C24 -8 42 -16 55 -12 C52 -7 57 -3 52 1 C55 5 50 9 46 9 C46 14 40 16 35 13 C30 19 22 18 13 15 Z"),
    feathers: P("M30 3 L45 -1 M26 9 L40 7"),
    tail: P("M17 27 C27 28 31 17 25 15.5 C19 14 20 25 30 24"),
    snout: P("M-10.5 -8 C-10.5 -14 10.5 -14 10.5 -8 L10.5 -3.5 C10.5 2 -10.5 2 -10.5 -3.5 Z"),
    mouth: P("M-5 4.5 Q-2.5 7.5 0 4.5 Q2.5 7.5 5 4.5"),
    bowL: P("M-22 -38 C-30 -46 -36 -38 -31 -33 C-28 -30 -24 -34 -22 -38 Z"),
    bowR: P("M-22 -38 C-17 -47 -9 -43 -12 -37 C-14 -33 -19 -35 -22 -38 Z"),
    bandage: P("M8 -38 L26 -30 Q28 -29 27 -27 L24.5 -22 Q23.5 -20 21.5 -21 L3.5 -29 Q1.5 -30 2.5 -32 L5 -37 Q6 -39 8 -38 Z"),
  };

  function lw(ctx, units, s) { ctx.lineWidth = Math.max(units * s, units > 3 ? 1.4 : 1) / s; }
  function fillStroke(ctx, path, fill, width, s) {
    ctx.fillStyle = fill; ctx.fill(path);
    lw(ctx, width, s); ctx.strokeStyle = OUT; ctx.stroke(path);
  }

  // drawPig(ctx, x, y, size, opts)
  //  opts.kind: "pink"|"peach"|"mint"|"lilac"; opts.look: [dx,dy]; opts.flap: 0..1 phase;
  //  opts.face: "happy"|"joy"|"dizzy"|"pout"; opts.bow: true; opts.tilt: radians; opts.bandage: true
  function drawPig(ctx, x, y, size, o) {
    o = o || {};
    const c = PIGS[o.kind || "pink"];
    const s = size / 100;
    const look = o.look || [0, 0];
    const flap = o.flap == null ? 0.5 : o.flap;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(o.tilt || 0);
    ctx.scale(s, s);
    ctx.lineJoin = "round"; ctx.lineCap = "round";

    // wings (behind everything), flapping around the shoulder
    const ang = -0.45 + Math.sin(flap * Math.PI * 2) * 0.38;
    const sy = 0.86 + Math.cos(flap * Math.PI * 2) * 0.14;
    for (const side of [1, -1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.translate(14, 8); ctx.rotate(ang); ctx.scale(1, sy); ctx.translate(-14, -8);
      fillStroke(ctx, PIG.wing, WING, 3.6, s);
      lw(ctx, 2.2, s); ctx.strokeStyle = FEATHER; ctx.stroke(PIG.feathers);
      ctx.restore();
    }
    // curly tail: a brown tube with a fur-coloured core
    lw(ctx, 8, s); ctx.strokeStyle = OUT; ctx.stroke(PIG.tail);
    ctx.lineWidth = 3.6; ctx.strokeStyle = c.fur; ctx.stroke(PIG.tail);
    // legs
    for (const side of [1, -1]) {
      ctx.save(); ctx.scale(side, 1);
      ctx.fillStyle = c.fur; ctx.fill(PIG.leg);
      ctx.fillStyle = c.hoof; ctx.fill(PIG.hoof);
      lw(ctx, 3.4, s); ctx.strokeStyle = OUT; ctx.stroke(PIG.leg);
      ctx.restore();
    }
    // body + belly + little arms
    fillStroke(ctx, PIG.body, c.fur, 4, s);
    ctx.fillStyle = c.belly; ctx.fill(PIG.belly);
    for (const side of [1, -1]) { ctx.save(); ctx.scale(side, 1); fillStroke(ctx, PIG.arm, c.fur, 3, s); ctx.restore(); }
    // ears behind the head
    for (const side of [1, -1]) {
      ctx.save(); ctx.scale(side, 1);
      fillStroke(ctx, PIG.earL, c.fur, 4, s);
      ctx.fillStyle = c.snout; ctx.fill(PIG.earInL);
      ctx.restore();
    }
    fillStroke(ctx, PIG.head, c.fur, 4, s);
    if (o.bow) {
      fillStroke(ctx, PIG.bowL, "#ff7f9c", 3, s);
      fillStroke(ctx, PIG.bowR, "#ff7f9c", 3, s);
      const knot = P("M-25 -38 C-25 -42 -19 -42 -19 -38 C-19 -34 -25 -34 -25 -38 Z");
      fillStroke(ctx, knot, "#ff6a8c", 2.6, s);
    }
    if (o.bandage) {
      fillStroke(ctx, PIG.bandage, "#ffe6c2", 2.8, s);
      ctx.fillStyle = "#e9c79b";
      for (const [bx, by] of [[12, -30.5], [16, -28.5], [14, -33]]) { ctx.beginPath(); ctx.ellipse(bx, by, 0.9, 0.9, 0, 0, 7); ctx.fill(); }
    }

    // face, nudged toward where the pig is looking
    ctx.save();
    ctx.translate(look[0] * 3.2, look[1] * 2.6);
    ctx.fillStyle = c.cheek;
    for (const side of [1, -1]) { ctx.beginPath(); ctx.ellipse(side * 23, -3.5, 5.6, 3.6, 0, 0, 7); ctx.fill(); }
    const face = o.face || "happy";
    ctx.strokeStyle = OUT; ctx.fillStyle = OUT;
    if (face === "joy") {
      lw(ctx, 3, s);
      for (const side of [1, -1]) { ctx.beginPath(); ctx.arc(side * 12, -14.5, 3.6, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    } else if (face === "dizzy") {
      lw(ctx, 2.2, s);
      for (const side of [1, -1]) {
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 3.4; a += 0.25) {
          const r = 0.6 + a * 0.38;
          const px = side * 12 + Math.cos(a * side) * r, py = -16 + Math.sin(a * side) * r;
          a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    } else {
      for (const side of [1, -1]) { ctx.beginPath(); ctx.ellipse(side * 12, -16, 3.4, 3.6, 0, 0, 7); ctx.fill(); }
      if (face === "pout") {
        lw(ctx, 2.4, s);
        for (const side of [1, -1]) { ctx.beginPath(); ctx.moveTo(side * 16.5, -25.5); ctx.lineTo(side * 8.5, -23); ctx.stroke(); }
      }
    }
    fillStroke(ctx, PIG.snout, c.snout, 3, s);
    ctx.fillStyle = OUT;
    for (const side of [1, -1]) { ctx.beginPath(); ctx.ellipse(side * 3.8, -5.6, 1.6, 2.5, 0, 0, 7); ctx.fill(); }
    lw(ctx, 2.4, s); ctx.strokeStyle = OUT;
    if (face === "joy") {
      const m = P("M-5 4 Q0 4 5 4 Q4 9.5 0 9.5 Q-4 9.5 -5 4 Z");
      ctx.fillStyle = "#ff7f9c"; ctx.fill(m); ctx.stroke(m);
    } else if (face === "dizzy") {
      ctx.beginPath(); ctx.ellipse(0, 6, 2.6, 2.2, 0, 0, 7); ctx.stroke();
    } else if (face === "pout") {
      ctx.beginPath(); ctx.moveTo(-3.5, 7); ctx.quadraticCurveTo(0, 3.5, 3.5, 7); ctx.stroke();
    } else {
      ctx.stroke(PIG.mouth);
    }
    ctx.restore();
    ctx.restore();
  }

  // little four-point twinkle star (one path)
  function star(ctx, x, y, r, fill) {
    ctx.save(); ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * 0.18, -r * 0.18, r, 0);
    ctx.quadraticCurveTo(r * 0.18, r * 0.18, 0, r); ctx.quadraticCurveTo(-r * 0.18, r * 0.18, -r, 0);
    ctx.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r); ctx.closePath();
    ctx.fillStyle = fill || "#ffe07a"; ctx.fill();
    ctx.lineWidth = Math.max(1, r * 0.16); ctx.strokeStyle = OUT; ctx.lineJoin = "round"; ctx.stroke();
    ctx.restore();
  }
  function heart(ctx, x, y, r, fill) {
    ctx.save(); ctx.translate(x, y); ctx.scale(r / 10, r / 10);
    const h = P("M0 8 C-12 0 -11 -9 -5.5 -9 C-2.5 -9 -0.5 -7 0 -5 C0.5 -7 2.5 -9 5.5 -9 C11 -9 12 0 0 8 Z");
    ctx.fillStyle = fill || "#ff7f9c"; ctx.fill(h);
    ctx.lineWidth = 1.8; ctx.strokeStyle = OUT; ctx.lineJoin = "round"; ctx.stroke(h);
    ctx.restore();
  }

  // ---- obstacles, drawn in a 100-unit box over (x, y, w, h) pixels ----
  const OBS = {
    cloud: P("M15 64 C3 64 2 46 14 43 C11 29 29 20 40 28 C46 14 68 13 72 28 C86 23 97 36 90 48 C100 52 97 66 85 65 C70 67 30 67 15 64 Z"),
    bolt: P("M47 60 L40 78 L50 76 L44 94 L61 70 L51 72 L56 60 Z"),
    balloon: P("M50 6 C74 6 87 24 85 41 C83 55 66 64 59 71 L41 71 C34 64 17 55 15 41 C13 24 26 6 50 6 Z"),
    stripe: P("M50 6 C39 18 37 48 43 71 L57 71 C63 48 61 18 50 6 Z"),
    basket: P("M39 81 L61 81 L59 94 Q59 96 57 96 L43 96 Q41 96 41 94 Z"),
    ropes: P("M43 71 L41 81 M57 71 L59 81"),
    kite: P("M50 8 L80 40 L50 74 L20 40 Z"),
    kiteBand: P("M50 8 L80 40 L50 40 Z M50 40 L20 40 L50 74 Z"),
    kiteTail: P("M50 74 C44 82 58 86 52 94"),
  };
  function face(ctx, cx, cy, sp, mood) {
    ctx.fillStyle = OUT;
    for (const side of [1, -1]) { ctx.beginPath(); ctx.ellipse(cx + side * sp, cy, 2.6, 2.8, 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = "#ffb0c0";
    for (const side of [1, -1]) { ctx.beginPath(); ctx.ellipse(cx + side * (sp + 5.5), cy + 4.5, 4, 2.6, 0, 0, 7); ctx.fill(); }
    ctx.strokeStyle = OUT; ctx.lineWidth = 2; ctx.lineCap = "round";
    ctx.beginPath();
    if (mood === "grump") {
      ctx.moveTo(cx - 3, cy + 7); ctx.quadraticCurveTo(cx, cy + 4.5, cx + 3, cy + 7);
      for (const side of [1, -1]) { ctx.moveTo(cx + side * (sp + 3), cy - 6.5); ctx.lineTo(cx + side * (sp - 2.5), cy - 4.5); }
    } else {
      ctx.moveTo(cx - 3, cy + 5); ctx.quadraticCurveTo(cx, cy + 8, cx + 3, cy + 5);
    }
    ctx.stroke();
  }
  function drawObstacle(ctx, type, x, y, w, h, t) {
    t = t || 0;
    const s = Math.min(w, h) / 100;
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.scale(s, s);
    ctx.translate(-50, -50);
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    const W = (u) => Math.max(u * s, 1.2) / s;
    if (type === "storm") {
      ctx.translate(0, Math.sin(t * 2) * 1.5);
      ctx.fillStyle = "#ffe07a"; ctx.fill(OBS.bolt); ctx.lineWidth = W(3); ctx.strokeStyle = OUT; ctx.stroke(OBS.bolt);
      ctx.fillStyle = "#c8c2dc"; ctx.fill(OBS.cloud); ctx.lineWidth = W(3.6); ctx.stroke(OBS.cloud);
      face(ctx, 50, 45, 10, "grump");
    } else if (type === "balloon") {
      ctx.translate(0, Math.sin(t * 1.6 + 1) * 2);
      ctx.lineWidth = W(2.4); ctx.strokeStyle = OUT; ctx.stroke(OBS.ropes);
      ctx.fillStyle = "#e7bb86"; ctx.fill(OBS.basket); ctx.lineWidth = W(3); ctx.stroke(OBS.basket);
      ctx.beginPath(); ctx.moveTo(40, 87); ctx.lineTo(60, 87); ctx.lineWidth = W(2); ctx.stroke();
      ctx.fillStyle = "#ffd59a"; ctx.fill(OBS.balloon);
      ctx.save(); ctx.clip(OBS.balloon); ctx.fillStyle = "#ffb3c6"; ctx.fill(OBS.stripe); ctx.restore();
      ctx.lineWidth = W(3.6); ctx.strokeStyle = OUT; ctx.stroke(OBS.balloon);
      face(ctx, 50, 40, 12, "happy");
    } else if (type === "kite") {
      ctx.rotate(Math.sin(t * 2.4) * 0.04);
      ctx.lineWidth = W(3); ctx.strokeStyle = OUT; ctx.stroke(OBS.kiteTail);
      ctx.fillStyle = "#b6d8ff"; ctx.fill(OBS.kite);
      ctx.fillStyle = "#8fc3f7"; ctx.fill(OBS.kiteBand);
      ctx.lineWidth = W(4); ctx.stroke(OBS.kite);
      face(ctx, 50, 42, 9, "happy");
    }
    ctx.restore();
  }

  // a racer's trail: a puffy outlined ribbon through cell centres
  // pts: [[x,y],...] in pixels; width in px; style: pig kind or "rainbow"; alpha 0..1
  function drawTrail(ctx, pts, width, kind, alpha) {
    if (!pts.length) return;
    ctx.save();
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    const path = new Path2D();
    path.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) path.lineTo(pts[i][0], pts[i][1]);
    if (pts.length === 1) path.lineTo(pts[0][0] + 0.01, pts[0][1]);
    const ow = Math.max(1.6, width * 0.1);
    ctx.strokeStyle = OUT; ctx.lineWidth = width + ow * 2; ctx.stroke(path);
    if (kind === "rainbow") {
      const n = RAINBOW.length;
      for (let i = 0; i < n; i++) {
        ctx.strokeStyle = RAINBOW[i];
        ctx.lineWidth = width * (1 - i / n);
        ctx.stroke(path);
      }
    } else {
      const c = PIGS[kind];
      ctx.strokeStyle = c.trail; ctx.lineWidth = width; ctx.stroke(path);
      ctx.strokeStyle = c.trail2; ctx.lineWidth = width * 0.38; ctx.stroke(path);
    }
    ctx.restore();
  }

  // a fluffy background cloud (flat, no outline) for the sky
  const SKYCLOUD = P("M10 40 C0 40 0 26 12 25 C12 12 30 8 38 18 C44 4 66 4 70 18 C84 14 96 26 88 36 C96 40 92 48 84 48 L14 48 C8 48 6 42 10 40 Z");
  function drawSkyCloud(ctx, x, y, w, color) {
    ctx.save(); ctx.translate(x, y); ctx.scale(w / 100, w / 100);
    ctx.fillStyle = color || "rgba(255,255,255,0.55)"; ctx.fill(SKYCLOUD);
    ctx.restore();
  }
  // a puff for knock-outs and pops (one scalloped path)
  function drawPuff(ctx, x, y, r, alpha) {
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = alpha;
    ctx.beginPath();
    const n = 8;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2, a2 = ((i + 0.5) / n) * Math.PI * 2;
      const px = Math.cos(a) * r * 0.78, py = Math.sin(a) * r * 0.78;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.quadraticCurveTo(Math.cos(a2 - Math.PI / n) * r * 1.15, Math.sin(a2 - Math.PI / n) * r * 1.15, px, py);
    }
    ctx.closePath();
    ctx.fillStyle = "#fffdf8"; ctx.fill();
    ctx.lineWidth = Math.max(1.2, r * 0.09); ctx.strokeStyle = OUT; ctx.lineJoin = "round"; ctx.stroke();
    ctx.restore();
  }

  window.PigArt = { OUT, PIGS, RAINBOW, drawPig, drawObstacle, drawTrail, drawSkyCloud, drawPuff, star, heart };
})();
