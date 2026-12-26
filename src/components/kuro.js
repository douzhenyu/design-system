/**
 * Kuro 41-joint / 36-bone procedural SVG character component.
 * Zero runtime dependencies; theme-linked via --kuroInk / --kuroEye tokens.
 */

const SVG_NS = "http://www.w3.org/2000/svg";

export const KURO_STATUSES = [
  "idle",
  "ready",
  "listening",
  "thinking",
  "working",
  "waiting",
  "done",
  "asleep",
  "blocked",
];

export const KURO_POSES = [
  "front",
  "stand34",
  "back",
  "side",
  "lookup",
  "stretch",
  "pounce",
  "asleep",
];

const POSE_TARGETS = {
  front: {
    frontAmt: 1, backAmt: 0, sideAmt: 0, stretchAmt: 0, pounceAmt: 0, asleepAmt: 0,
    bodyY: 2, bodyRot: 0, bodySX: 1, bodySY: 1,
    headX: 74, headY: -4, headRot: 0,
    eyeAlpha: 1, eyeSX: 1.04, eyeSY: 1.0,
    earPerk: 0.25, pawTuck: 0, tailAlpha: 0,
  },
  stand34: {
    frontAmt: 0, backAmt: 0, sideAmt: 0, stretchAmt: 0, pounceAmt: 0, asleepAmt: 0,
    bodyY: 0, bodyRot: 0, bodySX: 1, bodySY: 1,
    headX: 0, headY: 0, headRot: 0,
    eyeAlpha: 1, eyeSX: 1, eyeSY: 1,
    earPerk: 0, pawTuck: 0, tailAlpha: 1,
  },
  back: {
    frontAmt: 0, backAmt: 1, sideAmt: 0, stretchAmt: 0, pounceAmt: 0, asleepAmt: 0,
    bodyY: 2, bodyRot: 0, bodySX: 0.96, bodySY: 1.02,
    headX: 14, headY: -4, headRot: 0,
    eyeAlpha: 0, eyeSX: 1, eyeSY: 1,
    earPerk: 0.15, pawTuck: 0, tailAlpha: 1,
  },
  side: {
    frontAmt: 0, backAmt: 0, sideAmt: 1, stretchAmt: 0, pounceAmt: 0, asleepAmt: 0,
    bodyY: 0, bodyRot: 0, bodySX: 1.05, bodySY: 0.98,
    headX: -10, headY: 2, headRot: 0,
    eyeAlpha: 1, eyeSX: 0.96, eyeSY: 1,
    earPerk: 0, pawTuck: 0, tailAlpha: 1,
  },
  lookup: {
    frontAmt: 0, backAmt: 0, sideAmt: 0, stretchAmt: 0, pounceAmt: 0, asleepAmt: 0,
    bodyY: -2, bodyRot: 4, bodySX: 0.98, bodySY: 1.02,
    headX: -12, headY: -22, headRot: 22,
    eyeAlpha: 1, eyeSX: 1.04, eyeSY: 1.04,
    earPerk: 0.75, pawTuck: 0, tailAlpha: 1,
  },
  stretch: {
    frontAmt: 0, backAmt: 0, sideAmt: 0, stretchAmt: 1, pounceAmt: 0, asleepAmt: 0,
    bodyY: 16, bodyRot: -12, bodySX: 1.04, bodySY: 0.96,
    headX: -12, headY: 32, headRot: 10,
    eyeAlpha: 1, eyeSX: 1, eyeSY: 0.96,
    earPerk: 0.2, pawTuck: 0, tailAlpha: 1,
  },
  pounce: {
    frontAmt: 0, backAmt: 0, sideAmt: 0, stretchAmt: 0, pounceAmt: 1, asleepAmt: 0,
    bodyY: -24, bodyRot: -9, bodySX: 1.07, bodySY: 0.94,
    headX: -16, headY: 8, headRot: 8,
    eyeAlpha: 1, eyeSX: 1.05, eyeSY: 1.05,
    earPerk: 0.5, pawTuck: 0, tailAlpha: 1,
  },
  asleep: {
    frontAmt: 0, backAmt: 0, sideAmt: 0, stretchAmt: 0, pounceAmt: 0, asleepAmt: 1,
    bodyY: 34, bodyRot: 0, bodySX: 1.05, bodySY: 0.86,
    headX: 12, headY: 16, headRot: 4,
    eyeAlpha: 1, eyeSX: 1.48, eyeSY: 0.2,
    earPerk: -0.4, pawTuck: 1, tailAlpha: 1,
  },
};

const BONE_DEFS = [
  { id: "b_root_pelvis", from: "kuro_root", to: "pelvis", color: "#EF4444" },
  { id: "b_pelvis_hip", from: "pelvis", to: "spine_hip", color: "#10B981" },
  { id: "b_spine_low", from: "spine_hip", to: "spine_lower", color: "#10B981" },
  { id: "b_spine1", from: "spine_lower", to: "spine_mid", color: "#10B981" },
  { id: "b_spine_up", from: "spine_mid", to: "chest", color: "#10B981" },
  { id: "b_spine2", from: "chest", to: "spine_neck", color: "#10B981" },
  { id: "b_neck", from: "spine_neck", to: "neck", color: "#3B82F6" },
  { id: "b_neck_head", from: "neck", to: "head_ctrl", color: "#3B82F6" },
  { id: "b_earL1", from: "ear_l_root", to: "ear_l_mid", color: "#60A5FA" },
  { id: "b_earL2", from: "ear_l_mid", to: "ear_l_tip", color: "#93C5FD" },
  { id: "b_earR1", from: "ear_r_root", to: "ear_r_mid", color: "#60A5FA" },
  { id: "b_earR2", from: "ear_r_mid", to: "ear_r_tip", color: "#93C5FD" },
  { id: "b_head_earL", from: "head_ctrl", to: "ear_l_root", color: "#3B82F6" },
  { id: "b_head_earR", from: "head_ctrl", to: "ear_r_root", color: "#3B82F6" },
  { id: "b_tail1", from: "tail_0", to: "tail_1", color: "#F59E0B" },
  { id: "b_tail2", from: "tail_1", to: "tail_2", color: "#F59E0B" },
  { id: "b_tail3", from: "tail_2", to: "tail_3", color: "#FBBF24" },
  { id: "b_tail4", from: "tail_3", to: "tail_4", color: "#FBBF24" },
  { id: "b_tail5", from: "tail_4", to: "tail_5", color: "#FDE047" },
  { id: "b_tail6", from: "tail_5", to: "tail_6", color: "#FDE047" },
  { id: "b_hip_tail", from: "spine_hip", to: "tail_0", color: "#F59E0B" },
  { id: "b_pawFL1", from: "sh_fl", to: "elbow_fl", color: "#EC4899" },
  { id: "b_pawFL2", from: "elbow_fl", to: "paw_fl", color: "#F472B6" },
  { id: "b_pawFL3", from: "paw_fl", to: "foot_fl", color: "#F9A8D4" },
  { id: "b_pawFR1", from: "sh_fr", to: "elbow_fr", color: "#EC4899" },
  { id: "b_pawFR2", from: "elbow_fr", to: "paw_fr", color: "#F472B6" },
  { id: "b_pawFR3", from: "paw_fr", to: "foot_fr", color: "#F9A8D4" },
  { id: "b_pawBL1", from: "sh_bl", to: "knee_bl", color: "#A855F7" },
  { id: "b_pawBL2", from: "knee_bl", to: "paw_bl", color: "#C084FC" },
  { id: "b_pawBL3", from: "paw_bl", to: "foot_bl", color: "#D8B4FE" },
  { id: "b_pawBR1", from: "sh_br", to: "knee_br", color: "#A855F7" },
  { id: "b_pawBR2", from: "knee_br", to: "paw_br", color: "#C084FC" },
  { id: "b_pawBR3", from: "paw_br", to: "foot_br", color: "#D8B4FE" },
  { id: "b_eyes", from: "head_ctrl", to: "eyes_ctrl", color: "#38BDF8" },
  { id: "b_eyeL", from: "eyes_ctrl", to: "eye_l", color: "#7DD3FC" },
  { id: "b_eyeR", from: "eyes_ctrl", to: "eye_r", color: "#7DD3FC" },
];

const JOINT_DEFS = [
  { id: "kuro_root", label: "root", color: "#EF4444", r: 5.5 },
  { id: "pelvis", label: "pelvis", color: "#EF4444", r: 4.2 },
  { id: "spine_hip", label: "hip", color: "#10B981", r: 4.5 },
  { id: "spine_lower", label: "", color: "#10B981", r: 3.6 },
  { id: "spine_mid", label: "spine", color: "#10B981", r: 4.5 },
  { id: "chest", label: "chest", color: "#34D399", r: 4.0 },
  { id: "spine_neck", label: "neck", color: "#3B82F6", r: 4.2 },
  { id: "neck", label: "", color: "#3B82F6", r: 3.6 },
  { id: "head_ctrl", label: "head", color: "#3B82F6", r: 4.8 },
  { id: "eyes_ctrl", label: "eyes", color: "#38BDF8", r: 3.8 },
  { id: "eye_l", label: "", color: "#7DD3FC", r: 3.0 },
  { id: "eye_r", label: "", color: "#7DD3FC", r: 3.0 },
  { id: "ear_l_root", label: "", color: "#60A5FA", r: 3.2 },
  { id: "ear_l_mid", label: "", color: "#93C5FD", r: 3.0 },
  { id: "ear_l_tip", label: "ear_L", color: "#60A5FA", r: 3.4 },
  { id: "ear_r_root", label: "", color: "#60A5FA", r: 3.2 },
  { id: "ear_r_mid", label: "", color: "#93C5FD", r: 3.0 },
  { id: "ear_r_tip", label: "ear_R", color: "#60A5FA", r: 3.4 },
  { id: "tail_0", label: "tail_0", color: "#F59E0B", r: 4.2 },
  { id: "tail_1", label: "", color: "#F59E0B", r: 3.2 },
  { id: "tail_2", label: "", color: "#F59E0B", r: 3.2 },
  { id: "tail_3", label: "", color: "#FBBF24", r: 3.2 },
  { id: "tail_4", label: "", color: "#FBBF24", r: 3.2 },
  { id: "tail_5", label: "", color: "#FDE047", r: 3.2 },
  { id: "tail_6", label: "tail_tip", color: "#FDE047", r: 3.8 },
  { id: "sh_fl", label: "", color: "#EC4899", r: 3.2 },
  { id: "elbow_fl", label: "", color: "#F472B6", r: 3.0 },
  { id: "paw_fl", label: "paw_FL", color: "#EC4899", r: 3.8 },
  { id: "foot_fl", label: "", color: "#F9A8D4", r: 2.8 },
  { id: "sh_fr", label: "", color: "#EC4899", r: 3.2 },
  { id: "elbow_fr", label: "", color: "#F472B6", r: 3.0 },
  { id: "paw_fr", label: "", color: "#EC4899", r: 3.4 },
  { id: "foot_fr", label: "", color: "#F9A8D4", r: 2.8 },
  { id: "sh_bl", label: "", color: "#A855F7", r: 3.2 },
  { id: "knee_bl", label: "", color: "#C084FC", r: 3.0 },
  { id: "paw_bl", label: "paw_BL", color: "#A855F7", r: 3.8 },
  { id: "foot_bl", label: "", color: "#D8B4FE", r: 2.8 },
  { id: "sh_br", label: "", color: "#A855F7", r: 3.2 },
  { id: "knee_br", label: "", color: "#C084FC", r: 3.0 },
  { id: "paw_br", label: "", color: "#A855F7", r: 3.4 },
  { id: "foot_br", label: "", color: "#D8B4FE", r: 2.8 },
];

const EAR_L_D = "M 122 264 C 122 232, 130 182, 146 168 C 158 158, 174 176, 186 212 C 192 230, 194 248, 190 264 Z";
const EAR_R_D = "M 190 256 C 194 218, 208 176, 224 166 C 236 158, 248 174, 256 208 C 261 228, 262 246, 256 264 Z";

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function degToRad(d) {
  return (d * Math.PI) / 180;
}

function rotPt(px, py, ox, oy, angleDeg) {
  const rad = degToRad(angleDeg);
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const dx = px - ox;
  const dy = py - oy;
  return { x: ox + dx * c - dy * s, y: oy + dx * s + dy * c };
}

function springTo(state, key, target, dt, freq, zeta) {
  const vk = key + "V";
  if (state[vk] === undefined) state[vk] = 0;
  const omega = Math.PI * 2 * freq;
  const acc = omega * omega * (target - state[key]) - 2 * zeta * omega * state[vk];
  state[vk] += acc * dt;
  state[key] += state[vk] * dt;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function clampScale(v, maxDelta) {
  return clamp(v, 1 - maxDelta, 1 + maxDelta);
}

function catmullRomPath(pts, tension) {
  const k = (tension === undefined ? 1 : tension) / 6;
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) * k;
    const cp1y = p1.y + (p2.y - p0.y) * k;
    const cp2x = p2.x - (p3.x - p1.x) * k;
    const cp2y = p2.y - (p3.y - p1.y) * k;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

function sampleSpline(pts, steps) {
  const dense = [];
  const k = 1 / 6;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) * k;
    const cp1y = p1.y + (p2.y - p0.y) * k;
    const cp2x = p2.x - (p3.x - p1.x) * k;
    const cp2y = p2.y - (p3.y - p1.y) * k;
    for (let s = 0; s < steps; s++) {
      const u = s / steps;
      const mt = 1 - u;
      dense.push({
        x: mt * mt * mt * p1.x + 3 * mt * mt * u * cp1x + 3 * mt * u * u * cp2x + u * u * u * p2.x,
        y: mt * mt * mt * p1.y + 3 * mt * mt * u * cp1y + 3 * mt * u * u * cp2y + u * u * u * p2.y,
      });
    }
  }
  dense.push(pts[pts.length - 1]);
  return dense;
}

function resampleByCount(dense, count) {
  const dist = [0];
  for (let i = 1; i < dense.length; i++) {
    dist.push(dist[i - 1] + Math.hypot(dense[i].x - dense[i - 1].x, dense[i].y - dense[i - 1].y));
  }
  const total = dist[dist.length - 1] || 1;
  const out = [];
  let j = 0;
  for (let i = 0; i <= count; i++) {
    const target = (total * i) / count;
    while (j < dist.length - 2 && dist[j + 1] < target) j++;
    const span = dist[j + 1] - dist[j] || 1;
    const u = (target - dist[j]) / span;
    out.push({
      x: lerp(dense[j].x, dense[j + 1].x, u),
      y: lerp(dense[j].y, dense[j + 1].y, u),
    });
  }
  return out;
}

function sampleEar(pathEl, n) {
  if (!pathEl || typeof pathEl.getTotalLength !== "function") return null;
  const len = pathEl.getTotalLength();
  if (!len) return null;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const pt = pathEl.getPointAtLength((len * i) / n);
    pts.push({ x: pt.x, y: pt.y });
  }
  return pts;
}

function bendEar(samples, root, tip, baseDeg, tipDeg) {
  const ax = tip.x - root.x;
  const ay = tip.y - root.y;
  const alen2 = ax * ax + ay * ay || 1;
  let d = "";
  for (let i = 0; i < samples.length; i++) {
    const p = samples[i];
    let u = ((p.x - root.x) * ax + (p.y - root.y) * ay) / alen2;
    u = Math.max(0, Math.min(1, u));
    const s = u * u * (3 - 2 * u);
    const ang = baseDeg + tipDeg * s;
    const q = rotPt(p.x, p.y, root.x, root.y, ang);
    d += (i === 0 ? "M " : " L ") + q.x.toFixed(1) + " " + q.y.toFixed(1);
  }
  return d + " Z";
}

function buildLimb(sx, sy, angleDeg, len, bend, lift) {
  const rad = degToRad(angleDeg);
  const dirx = Math.cos(rad);
  const diry = Math.sin(rad);
  const tx = sx + dirx * len;
  const ty = sy + diry * len - lift;
  const mx = (sx + tx) / 2;
  const my = (sy + ty) / 2;
  const nx = -diry;
  const ny = dirx;
  const elbow = { x: mx + nx * bend, y: my + ny * bend };
  const foot = { x: tx + dirx * 18, y: ty + diry * 18 };
  return {
    s: { x: sx, y: sy },
    e: elbow,
    t: { x: tx, y: ty },
    f: foot,
    d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${elbow.x.toFixed(1)} ${elbow.y.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`,
  };
}

function setBoneDiamond(poly, p1, p2) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  if (len < 1) {
    poly.setAttribute("points", "");
    return;
  }
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const w = Math.min(6.5, len * 0.16);
  const mid = len * 0.22;
  const mx = p1.x + ux * mid;
  const my = p1.y + uy * mid;
  poly.setAttribute(
    "points",
    [
      `${p1.x.toFixed(1)},${p1.y.toFixed(1)}`,
      `${(mx + nx * w).toFixed(1)},${(my + ny * w).toFixed(1)}`,
      `${p2.x.toFixed(1)},${p2.y.toFixed(1)}`,
      `${(mx - nx * w).toFixed(1)},${(my - ny * w).toFixed(1)}`,
    ].join(" ")
  );
}

function buildSvgMarkup(ariaLabel, interactive) {
  return `<svg class="ds-kuro-svg" viewBox="0 0 512 512" shape-rendering="geometricPrecision" ${
    interactive ? 'role="button" tabindex="0"' : 'role="img"'
  } aria-label="${ariaLabel}">
  <ellipse data-k="shadow" class="ds-kuro-shadow" cx="256" cy="432" rx="134" ry="15" />
  <g data-k="kuroRoot">
    <g data-k="bodyCtrl">
      <g>
        <path data-k="tailSplinePath" class="ds-kuro-ink-stroke" d="" stroke-width="33" />
        <path data-k="pawBRPath" class="ds-kuro-ink-stroke" d="" stroke-width="50" />
        <path data-k="pawBLPath" class="ds-kuro-ink-stroke" d="" stroke-width="52" />
        <path data-k="torsoPath" class="ds-kuro-ink" d="" />
        <path data-k="pawFRPath" class="ds-kuro-ink-stroke" d="" stroke-width="52" />
        <path data-k="pawFLPath" class="ds-kuro-ink-stroke" d="" stroke-width="52" />
        <path data-k="stretchPawHighlight" class="ds-kuro-rim-line" d="" stroke-width="2.2" opacity="0" />
        <g data-k="headCtrl">
          <g data-k="earR">
            <path data-k="earRPath" class="ds-kuro-ink" d="${EAR_R_D}" />
          </g>
          <g data-k="earL">
            <path data-k="earLPath" class="ds-kuro-ink" d="${EAR_L_D}" />
          </g>
          <ellipse data-k="headEllipse" class="ds-kuro-ink" cx="182" cy="292" rx="83" ry="75" />
        </g>
        <path data-k="asleepTailHighlight" class="ds-kuro-rim-line" d="M 326 392 C 304 378, 306 346, 336 336 C 362 328, 386 336, 398 352" stroke-width="2.4" opacity="0" />
      </g>
      <g data-k="headEyesSync">
        <g data-k="eyesCtrl">
          <g data-k="eyeL">
            <rect class="ds-kuro-eye" x="128" y="266" width="16" height="44" rx="8" />
          </g>
          <g data-k="eyeR">
            <rect class="ds-kuro-eye" x="168" y="268" width="16" height="44" rx="8" />
          </g>
        </g>
      </g>
      <g data-k="sleepZzz" opacity="0" pointer-events="none">
        <text x="278" y="205" class="ds-kuro-zzz-1" font-size="24">Z</text>
        <text x="302" y="180" class="ds-kuro-zzz-2" font-size="18">z</text>
        <text x="320" y="160" class="ds-kuro-zzz-3" font-size="14">z</text>
      </g>
      <g data-k="blockedBadge" opacity="0" pointer-events="none">
        <circle cx="290" cy="176" r="20" class="ds-kuro-alert-circle" />
        <rect x="287" y="164" width="6" height="14" rx="3" class="ds-kuro-alert-mark" />
        <circle cx="290" cy="185" r="3.2" class="ds-kuro-alert-mark" />
      </g>
    </g>
  </g>
  <g data-k="debugOverlay" opacity="0" pointer-events="none">
    <rect x="44" y="44" width="424" height="424" rx="16" class="ds-kuro-rig-frame" />
    <text x="54" y="64" class="ds-kuro-rig-label">FK Rig · 41 Joints / 36 Bones</text>
    <g data-k="rigBonesLayer"></g>
    <g data-k="rigJointsLayer"></g>
  </g>
</svg>`;
}

export function createKuro(options = {}) {
  const wrapper = document.createElement("div");
  wrapper.className = "ds-kuro";
  if (options.className) {
    for (const c of String(options.className).split(/\s+/).filter(Boolean)) {
      wrapper.classList.add(c);
    }
  }
  const ctrl = mountKuro(wrapper, options);
  return ctrl;
}

export function mountKuro(container, options = {}) {
  if (!container) {
    return {
      el: null,
      setStatus() {},
      setPose() {},
      setShowRig() {},
      setSize() {},
      poke() {},
      destroy() {},
    };
  }

  const interactive = options.interactive !== false;
  const ariaLabel = options.ariaLabel || "Kuro 角色";
  const initialSize = options.size ?? 160;

  container.classList.add("ds-kuro");
  container.dataset.interactive = interactive ? "true" : "false";
  container.style.setProperty("--kuro-size", typeof initialSize === "number" ? `${initialSize}px` : String(initialSize));
  container.innerHTML = buildSvgMarkup(ariaLabel, interactive);

  const svg = container.querySelector("svg");
  const q = (k) => svg.querySelector(`[data-k="${k}"]`);
  const el = {
    shadow: q("shadow"),
    kuroRoot: q("kuroRoot"),
    bodyCtrl: q("bodyCtrl"),
    tailSplinePath: q("tailSplinePath"),
    pawBRPath: q("pawBRPath"),
    pawBLPath: q("pawBLPath"),
    torsoPath: q("torsoPath"),
    pawFRPath: q("pawFRPath"),
    pawFLPath: q("pawFLPath"),
    stretchPawHighlight: q("stretchPawHighlight"),
    headCtrl: q("headCtrl"),
    earR: q("earR"),
    earRPath: q("earRPath"),
    earL: q("earL"),
    earLPath: q("earLPath"),
    headEllipse: q("headEllipse"),
    asleepTailHighlight: q("asleepTailHighlight"),
    headEyesSync: q("headEyesSync"),
    eyesCtrl: q("eyesCtrl"),
    eyeL: q("eyeL"),
    eyeR: q("eyeR"),
    sleepZzz: q("sleepZzz"),
    blockedBadge: q("blockedBadge"),
    debugOverlay: q("debugOverlay"),
    rigBonesLayer: q("rigBonesLayer"),
    rigJointsLayer: q("rigJointsLayer"),
  };

  // Build 41-joint / 36-bone debug overlay elements
  const boneEls = {};
  for (const b of BONE_DEFS) {
    const poly = document.createElementNS(SVG_NS, "polygon");
    poly.setAttribute("fill", b.color);
    poly.setAttribute("fill-opacity", "0.32");
    poly.setAttribute("stroke", b.color);
    poly.setAttribute("stroke-width", "1.6");
    poly.setAttribute("stroke-linejoin", "round");
    el.rigBonesLayer.appendChild(poly);
    boneEls[b.id] = poly;
  }

  const jointEls = {};
  for (const j of JOINT_DEFS) {
    const g = document.createElementNS(SVG_NS, "g");
    const c = document.createElementNS(SVG_NS, "circle");
    c.setAttribute("r", String(j.r));
    c.setAttribute("fill", j.color);
    c.setAttribute("stroke", "#FFFFFF");
    c.setAttribute("stroke-width", "1.4");
    g.appendChild(c);
    if (j.label) {
      const txt = document.createElementNS(SVG_NS, "text");
      txt.setAttribute("dx", "8");
      txt.setAttribute("dy", "3.5");
      txt.setAttribute("fill", j.color);
      txt.setAttribute("font-size", "10.5");
      txt.setAttribute("font-weight", "700");
      txt.setAttribute("paint-order", "stroke");
      txt.setAttribute("stroke", "rgba(255,255,255,0.88)");
      txt.setAttribute("stroke-width", "2.5");
      txt.textContent = j.label;
      g.appendChild(txt);
    }
    el.rigJointsLayer.appendChild(g);
    jointEls[j.id] = { g };
  }

  const mq = typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  let explicitReduced = options.reducedMotion;

  function isReducedMotion() {
    if (typeof explicitReduced === "boolean") return explicitReduced;
    if (mq && mq.matches) return true;
    return Boolean(container.closest(".ds-reduced"));
  }

  const startPose = options.pose && POSE_TARGETS[options.pose] ? options.pose : null;
  const startStatusIdx = Math.max(0, KURO_STATUSES.indexOf(options.status || "idle"));

  const sm = {
    mode: startPose ? "pose" : "status",
    poseKey: startPose || "stand34",
    status: startStatusIdx,
    statusEnteredAt: performance.now(),
    showRig: Boolean(options.showRig),
    targetLookX: 0,
    targetLookY: 0,
    lookX: 0,
    lookY: 0,
    rig: { ...(startPose ? POSE_TARGETS[startPose] : POSE_TARGETS.stand34), zzzAlpha: 0, blockedAlpha: 0 },
    pokeTime: -1,
    doneDropTime: -1,
    earTwitchTime: -1,
    blinkTime: -1,
    nextBlinkAt: performance.now() + 2400,
  };

  if (sm.showRig) {
    el.debugOverlay.setAttribute("opacity", "1");
  }
  container.dataset.kuroMode = sm.mode;
  container.dataset.kuroStatus = KURO_STATUSES[sm.status];
  container.dataset.kuroPose = sm.poseKey;

  const stateW = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  const stateWV = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  if (sm.mode === "status") {
    stateW[sm.status] = 1;
  }

  const follow = {
    headY: 0, headYV: 0,
    headRot: 0, headRotV: 0,
    earL: 0, earLV: 0,
    earR: 0, earRV: 0,
    earLTip: 0, earLTipV: 0,
    earRTip: 0, earRTipV: 0,
    tail: [0, 0, 0, 0, 0, 0],
    tailV: [0, 0, 0, 0, 0, 0],
    prevBodyY: 0,
    prevHeadRot: 0,
  };

  const life = {
    nextEarAt: performance.now() + 1400 + Math.random() * 1600,
    earAt: -1,
    earSide: 1,
    nextSaccadeAt: performance.now() + 1400,
    saccadeX: 0,
    saccadeY: 0,
    saccadeUntil: 0,
    doubleBlink: false,
    weightSide: 1,
    weightTarget: 1,
    nextWeightAt: performance.now() + 900,
    headTilt: 0,
    headTiltV: 0,
    headTiltTarget: 0,
    nextHeadTiltAt: performance.now() + 1200,
    thinkDir: 1,
    thinkHoldUntil: 0,
    nextThinkFlipAt: performance.now() + 450,
    doneNextBounceAt: -1,
    readyPhase: 0,
  };

  const earSamples = { l: null, r: null };

  function triggerPoke() {
    sm.pokeTime = performance.now();
    sm.earTwitchTime = performance.now();
  }

  function onPointerMove(e) {
    if (!interactive) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(rect.width * 1.4, 180)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(rect.height * 1.4, 180)));
    sm.targetLookX = nx * 100;
    sm.targetLookY = ny * 100;
  }

  function onClick() {
    if (!interactive) return;
    triggerPoke();
  }

  function onPointerEnter() {
    if (!interactive) return;
    sm.earTwitchTime = performance.now();
  }

  function onKeyDown(e) {
    if (!interactive) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerPoke();
    }
  }

  if (interactive) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    svg.addEventListener("click", onClick);
    svg.addEventListener("pointerenter", onPointerEnter);
    svg.addEventListener("keydown", onKeyDown);
  }

  let rafId = 0;
  let destroyed = false;
  let lastTime = performance.now();

  function tick(now) {
    if (destroyed) return;
    const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
    lastTime = now;
    const t = now / 1000;
    const reduceMotion = isReducedMotion();
    const motionScale = reduceMotion ? 0.28 : 1;

    const inStates = sm.mode === "status";
    const isIdle = inStates && sm.status === 0;
    const isReady = inStates && sm.status === 1;
    const isListening = inStates && sm.status === 2;
    const isThinking = inStates && sm.status === 3;
    const isWorking = inStates && sm.status === 4;
    const isWaiting = inStates && sm.status === 5;
    const isDone = inStates && sm.status === 6;
    const isAsleep = (inStates && sm.status === 7) || (!inStates && sm.poseKey === "asleep");
    const isBlocked = inStates && sm.status === 8;

    let targetPose = POSE_TARGETS.stand34;
    if (!inStates) {
      targetPose = POSE_TARGETS[sm.poseKey] || POSE_TARGETS.stand34;
    } else if (isReady) {
      targetPose = { ...POSE_TARGETS.stand34, bodyY: -2, earPerk: 0.55, headY: -3 };
    } else if (isListening) {
      targetPose = { ...POSE_TARGETS.lookup, bodyRot: -4, bodySX: 1, bodySY: 1, earPerk: 0.85 };
    } else if (isAsleep) {
      targetPose = POSE_TARGETS.asleep;
    } else if (isWorking) {
      targetPose = { ...POSE_TARGETS.stand34, bodyY: 5, bodyRot: 6, bodySX: 1.04, bodySY: 0.97, headX: -4, headY: 4, headRot: 2, earPerk: 0.35 };
    } else if (isThinking) {
      targetPose = { ...POSE_TARGETS.stand34, headRot: 0, earPerk: 0.55, headY: -3 };
    } else if (isBlocked) {
      targetPose = { ...POSE_TARGETS.stand34, earPerk: 0.75 };
    }

    const r = sm.rig;
    const poseFreq = isAsleep ? 1.4 : 2.45;
    for (const k of Object.keys(POSE_TARGETS.stand34)) {
      springTo(r, k, targetPose[k], dt, poseFreq, 0.92);
    }
    for (let i = 0; i < 9; i++) {
      const targetW = inStates && sm.status === i ? 1 : 0;
      const holder = { w: stateW[i], wV: stateWV[i] };
      springTo(holder, "w", targetW, dt, 2.9, 0.9);
      stateW[i] = holder.w;
      stateWV[i] = holder.wV;
    }
    const wIdle = stateW[0];
    const wReady = stateW[1];
    const wListen = stateW[2];
    const wThink = stateW[3];
    const wWork = stateW[4];
    const wWait = stateW[5];
    const wDone = stateW[6];
    const wSleep = stateW[7];
    const wBlock = stateW[8];

    r.zzzAlpha = lerp(r.zzzAlpha, isAsleep ? 1 : 0, Math.min(1, dt * 4));
    r.blockedAlpha = lerp(r.blockedAlpha, isBlocked ? 1 : 0, Math.min(1, dt * 10));

    // Breathing — readable, silhouette-safe (~3–4%)
    const breathPeriod = 2.05 + wReady * 0.55 + wSleep * 1.35 - wWork * 0.25;
    const breathAmpY = (0.035 + wIdle * 0.01 + wSleep * 0.018 - wReady * 0.008) * motionScale;
    const breathPhase = (t / breathPeriod) * Math.PI * 2;
    const breathSin = Math.sin(breathPhase);
    const breathSY = 1 + breathSin * breathAmpY;
    const breathSX = 1 - breathSin * (breathAmpY * 0.6);
    const chestLift = breathSin * (5.5 + wSleep * 3 + wIdle * 1.5) * motionScale;

    const pounceFloatY = !inStates && sm.poseKey === "pounce" ? Math.sin(t * 4.2) * 7 * motionScale : 0;
    const stretchBreath = !inStates && sm.poseKey === "stretch" ? Math.sin(t * 2.2) * 4 * motionScale : 0;

    // Secondary life: weight rock + head tilt (no silhouette morph)
    const idleRock = Math.sin(t * 0.95);
    if (!reduceMotion && now > life.nextWeightAt) {
      life.weightTarget = life.weightTarget > 0 ? -1 : 1;
      life.nextWeightAt = now + 1500 + Math.random() * 1600;
    }
    life.weightSide += (life.weightTarget - life.weightSide) * Math.min(1, dt * 2.4);

    const headCycle = (t * 0.68) % 1;
    let idleHeadTarget = 0;
    if (headCycle < 0.3) idleHeadTarget = -11;
    else if (headCycle < 0.4) idleHeadTarget = -11;
    else if (headCycle < 0.7) idleHeadTarget = 10;
    else if (headCycle < 0.8) idleHeadTarget = 10;
    if (!reduceMotion && now > life.nextHeadTiltAt) {
      const roll = Math.random();
      if (roll < 0.45) life.headTiltTarget = (Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 5);
      else if (roll < 0.7) life.headTiltTarget = 0;
      else life.headTiltTarget = (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 3);
      life.nextHeadTiltAt = now + 1700 + Math.random() * 2200;
    }
    springTo(
      life,
      "headTilt",
      idleHeadTarget * (wIdle + wReady * 0.4 + wDone * 0.15) + life.headTiltTarget * 0.35,
      dt,
      2.2,
      0.78
    );

    if (!reduceMotion && now > life.nextThinkFlipAt) {
      if (now > life.thinkHoldUntil) {
        life.thinkDir *= -1;
        life.thinkHoldUntil = now + 380 + Math.random() * 280;
        life.nextThinkFlipAt = life.thinkHoldUntil + 520 + Math.random() * 480;
      }
    }
    const thinkHold = now < life.thinkHoldUntil ? 0.35 : 1;
    const thinkSwayBase = life.thinkDir * (20 + Math.sin(t * 1.05) * 4) * thinkHold;
    const thinkHeadShift = life.thinkDir * (10 + Math.sin(t * 0.95) * 2) * thinkHold;
    const thinkBodyLean = life.thinkDir * (5 + Math.sin(t * 0.85) * 1.5) * thinkHold;
    const thinkEarBias = life.thinkDir * (5 + Math.sin(t * 1.4) * 2) * thinkHold;

    // Listening — lean in + staggered ears; keep side profile
    const listenCycle = 1.75;
    const lp = (t % listenCycle) / listenCycle;
    let lWave = 0, lSettle = 0;
    if (lp < 0.22) lSettle = Math.sin((lp / 0.22) * Math.PI);
    else if (lp < 0.88) lWave = Math.sin(((lp - 0.22) / 0.66) * Math.PI);
    const earLead = ((t + 0.4) % listenCycle) / listenCycle;
    let earLeadWave = 0;
    if (earLead > 0.22 && earLead < 0.9) earLeadWave = Math.sin(((earLead - 0.22) / 0.68) * Math.PI);
    const listenLiftY = (-lWave * 14 + lSettle * 6) * wListen * motionScale;
    const listenLean = (lWave * 16 - lSettle * 7) * wListen * motionScale;
    const listenHeadLift = (lWave * 9 - lSettle * 4) * wListen * motionScale;
    const listenEarL = (earLeadWave * 11 - lSettle * 3) * wListen * motionScale;
    const listenEarR = (lWave * 10 - lSettle * 2) * wListen * motionScale;
    const listenBodyRot = (-lWave * 6 + lSettle * 3) * wListen * motionScale;

    // Ready bounce (translate)
    life.readyPhase += dt * 2.2;
    const readyPop = Math.max(0, Math.sin(life.readyPhase * 2));
    const readyBobY = (-readyPop * 10 + Math.sin(life.readyPhase) * 2) * wReady * motionScale;

    // Working — crouch / lunge / land; scale ≤8%
    let workLungeX = 0, workLungeY = 0, workLungeSX = 1, workLungeSY = 1, workPawPhase = 0, workCrouch = 0;
    {
      const wp = (t % 1.35) / 1.35;
      let lx = 0, ly = 0, sx = 1, sy = 1, paw = 0, crouch = 0;
      if (wp < 0.2) {
        const k = Math.sin((wp / 0.2) * Math.PI);
        lx = k * 8; ly = k * 7;
        sx = 1 - k * 0.06; sy = 1 + k * 0.05;
        crouch = k;
      } else if (wp < 0.5) {
        const u = (wp - 0.2) / 0.3;
        const ease = 1 - Math.pow(1 - u, 2.6);
        lx = -ease * 38;
        ly = -Math.sin(u * Math.PI) * 22;
        sx = 1 + Math.sin(u * Math.PI) * 0.07;
        sy = 1 - Math.sin(u * Math.PI) * 0.05;
        paw = Math.sin(u * Math.PI);
      } else if (wp < 0.64) {
        const u = (wp - 0.5) / 0.14;
        const land = Math.sin(u * Math.PI);
        lx = -38 * (1 - u * 0.5);
        ly = land * 8;
        sx = 1 + land * 0.07;
        sy = 1 - land * 0.07;
        paw = -(1 - u) * 0.7;
      } else {
        const u = (wp - 0.64) / 0.36;
        const ease = 1 - Math.pow(1 - u, 2.2);
        lx = -19 * (1 - ease);
        ly = Math.sin(u * Math.PI) * 3;
        paw = -(1 - ease) * 0.35;
      }
      workLungeX = lx * wWork * motionScale;
      workLungeY = ly * wWork * motionScale;
      workLungeSX = clampScale(1 + (sx - 1) * wWork * motionScale, 0.08);
      workLungeSY = clampScale(1 + (sy - 1) * wWork * motionScale, 0.08);
      workPawPhase = paw * wWork * motionScale;
      workCrouch = crouch * wWork;
    }

    // Waiting — walk, pause, look back (head only; never frontAmt)
    let waitDriftX = 0, waitStepBob = 0, waitPawShift = 0, waitHeadGlance = 0, waitGaitOn = 0, waitBodyRot = 0;
    const wPhase = t * ((Math.PI * 2) / 2.9); // still drives leg bend helpers
    {
      const cycle = 3.5;
      const u = (t % cycle) / cycle;
      let walkDir = 0, walkAmp = 0, look = 0, local = 0;
      if (u < 1.0 / 3.5) {
        walkDir = -1; local = u / (1.0 / 3.5); walkAmp = Math.sin(local * Math.PI);
      } else if (u < 1.75 / 3.5) {
        local = (u - 1.0 / 3.5) / (0.75 / 3.5); look = -1;
      } else if (u < 2.75 / 3.5) {
        walkDir = 1; local = (u - 1.75 / 3.5) / (1.0 / 3.5); walkAmp = Math.sin(local * Math.PI);
      } else {
        local = (u - 2.75 / 3.5) / (0.75 / 3.5); look = 1;
      }
      const step = Math.sin(t * 8.5);
      waitGaitOn = walkAmp;
      waitDriftX = (walkDir * walkAmp * 42 + idleRock * 4) * wWait * motionScale;
      waitStepBob = walkDir !== 0
        ? -Math.abs(step) * 7 * walkAmp * wWait * motionScale
        : -Math.abs(Math.sin(t * 2.0)) * 2.5 * wWait * motionScale;
      waitPawShift = (walkDir * walkAmp * 18 + step * 10 * walkAmp) * wWait * motionScale;
      waitHeadGlance = look * (12 + Math.sin(local * Math.PI) * 4) * wWait * motionScale;
      waitBodyRot = walkDir * walkAmp * 4 * wWait * motionScale;
    }

    // Done — hop + ≤8% land squash + small keep-alive bounces
    let doneY = 0, doneSX = 1, doneSY = 1;
    if (sm.doneDropTime > 0) {
      const elap = (now - sm.doneDropTime) / 1000;
      if (elap < 0.16) {
        const u = elap / 0.16;
        doneY = 7 * Math.sin(u * Math.PI) * motionScale;
        doneSX = 1 + 0.05 * Math.sin(u * Math.PI);
        doneSY = 1 - 0.055 * Math.sin(u * Math.PI);
      } else if (elap < 0.42) {
        const u = (elap - 0.16) / 0.26;
        doneY = -86 * Math.sin(u * Math.PI) * motionScale;
        doneSX = 0.95;
        doneSY = 1.07;
      } else if (elap < 0.58) {
        const u = (elap - 0.42) / 0.16;
        const sq = Math.sin(u * Math.PI);
        doneY = 5 * sq * motionScale;
        doneSX = 1 + sq * 0.07 * motionScale;
        doneSY = 1 - sq * 0.075 * motionScale;
      } else if (elap < 0.95) {
        const u = (elap - 0.58) / 0.37;
        const decay = Math.exp(-u * 4.8);
        const osc = Math.sin(u * Math.PI * 2.2);
        doneSX = 1 - osc * 0.04 * decay * motionScale;
        doneSY = 1 + osc * 0.045 * decay * motionScale;
        doneY = -osc * 8 * decay * motionScale;
      } else {
        sm.doneDropTime = -1;
        life.doneNextBounceAt = now + 320;
      }
    }
    if (sm.doneDropTime < 0 && wDone > 0.35 && !reduceMotion) {
      if (life.doneNextBounceAt < 0) life.doneNextBounceAt = now + 240;
      if (now >= life.doneNextBounceAt) {
        life.doneNextBounceAt = now + 900 + Math.random() * 400;
        sm.doneDropTime = now - 150;
      }
    }
    if (wDone > 0.2) {
      const happy = Math.sin(t * 5.2);
      doneY += -Math.abs(happy) * 10 * wDone * motionScale;
      doneSX *= 1 + Math.abs(happy) * 0.025 * wDone * motionScale;
      doneSY *= 1 - Math.abs(happy) * 0.03 * wDone * motionScale;
    }
    doneSX = clampScale(doneSX, 0.08);
    doneSY = clampScale(doneSY, 0.08);

    // Blocked — stamp + head shake
    let blockedShakeX = 0, blockedShakeRot = 0, blockedStampY = 0, blockedStampSY = 1;
    {
      const bp = t % 1.9;
      if (bp < 0.5) {
        const env = Math.sin((bp / 0.5) * Math.PI);
        const osc = Math.sin((bp / 0.5) * Math.PI * 4.5);
        blockedShakeX = osc * 14 * env * wBlock * motionScale;
        blockedShakeRot = osc * 7 * env * wBlock * motionScale;
        if (bp < 0.16) {
          const st = Math.sin((bp / 0.16) * Math.PI);
          blockedStampY = st * 8 * wBlock * motionScale;
          blockedStampSY = 1 - st * 0.06 * wBlock * motionScale;
        }
      }
    }

    const idleShift =
      (idleRock * 14 + life.weightSide * 4) *
      (wIdle + wReady * 0.45 + wDone * 0.15) * motionScale;
    const idleBobY =
      (-Math.abs(idleRock) * 5 + Math.sin(t * 1.9) * 2.5) *
      (wIdle + wReady * 0.35) * motionScale;
    const idleBodyRot = idleRock * 4.5 * (wIdle + wReady * 0.3) * motionScale;

    // Poke squash/stretch
    let pokeSX = 1, pokeSY = 1, pokeY = 0;
    if (sm.pokeTime > 0) {
      const elapsed = (now - sm.pokeTime) / 1000;
      if (elapsed < 0.56) {
        const decay = Math.exp(-elapsed * 7.6);
        const wave = Math.sin(elapsed * 24);
        pokeSX = clampScale(1 + wave * 0.08 * decay * motionScale, 0.08);
        pokeSY = clampScale(1 - wave * 0.08 * decay * motionScale, 0.08);
        pokeY = -Math.max(0, Math.sin(elapsed * 13)) * 18 * decay * motionScale;
      } else {
        sm.pokeTime = -1;
      }
    }

    // Ear flick & twitch — frequent soft flicks; tips clamped later
    if (!reduceMotion && now > life.nextEarAt && life.earAt < 0) {
      life.earAt = now;
      life.earSide = Math.random() < 0.5 ? -1 : 1;
      life.nextEarAt = now + 1100 + Math.random() * 1800;
    }
    let earTwitch = 0;
    let earFlickTip = 0;
    if (sm.earTwitchTime > 0) {
      const elapsed = (now - sm.earTwitchTime) / 1000;
      if (elapsed < 0.38) earTwitch = Math.sin(elapsed * 34) * 7 * (1 - elapsed / 0.38) * motionScale;
      else sm.earTwitchTime = -1;
    }
    if (life.earAt > 0) {
      const elapsed = (now - life.earAt) / 1000;
      if (elapsed < 0.38) {
        const env = Math.sin((elapsed / 0.38) * Math.PI);
        earFlickTip = Math.sin(elapsed * 28) * 9 * env * life.earSide * motionScale;
      } else {
        life.earAt = -1;
      }
    }
    earTwitch += Math.sin(t * 6.8) * 3.2 * wListen * motionScale;
    earTwitch += listenEarL * 0.15;
    if (wBlock > 0.05 && (t % 1.9) < 0.5) earTwitch += Math.sin(t * 38) * 5 * wBlock * motionScale;
    if (wSleep > 0.4 && Math.sin(t * 0.65) > 0.9) earTwitch += Math.sin(t * 16) * 4 * wSleep * motionScale;

    // Blink
    if (!isAsleep && r.eyeAlpha > 0.5 && now > sm.nextBlinkAt && sm.blinkTime < 0) {
      sm.blinkTime = now;
      life.doubleBlink = Math.random() < 0.28;
      sm.nextBlinkAt = now + 2200 + Math.random() * 3400;
    }
    let blinkFactor = 1;
    if (sm.blinkTime > 0) {
      const elapsed = (now - sm.blinkTime) / 1000;
      const span = life.doubleBlink ? 0.46 : 0.26;
      const blinkCurve = (e) => {
        if (e < 0.08) return 1 - (e / 0.08) * 0.92;
        if (e < 0.12) return 0.08;
        if (e < 0.24) return 0.08 + ((e - 0.12) / 0.12) * 0.92;
        return 1;
      };
      if (elapsed < span) {
        blinkFactor = blinkCurve(elapsed);
        if (life.doubleBlink && elapsed > 0.24) {
          blinkFactor = Math.min(blinkFactor, blinkCurve(elapsed - 0.22));
        }
      } else {
        sm.blinkTime = -1;
      }
    }

    // Saccades & eye look
    if (!reduceMotion && now > life.nextSaccadeAt) {
      life.saccadeX = (Math.random() - 0.5) * 36;
      life.saccadeY = (Math.random() - 0.5) * 22;
      life.saccadeUntil = now + 420 + Math.random() * 380;
      life.nextSaccadeAt = now + 1600 + Math.random() * 2600;
    }
    const saccadeOn = now < life.saccadeUntil ? 1 : 0;

    let targetEyeX = 0, targetEyeY = 0;
    if (isAsleep || r.backAmt > 0.5) {
      targetEyeX = 0; targetEyeY = 0;
    } else if (wThink > 0.2) {
      targetEyeX = life.thinkDir * 70 * thinkHold + Math.sin(t * 0.85) * 10;
      targetEyeY = -62;
    } else {
      targetEyeX = sm.targetLookX + life.saccadeX * saccadeOn * (wIdle + wReady + wWait);
      targetEyeY = sm.targetLookY + life.saccadeY * saccadeOn * (wIdle + wReady);
    }
    springTo(sm, "lookX", targetEyeX, dt, 3.2, 1.0);
    springTo(sm, "lookY", targetEyeY, dt, 3.2, 1.0);

    const eyeOffsetX = (sm.lookX / 100) * 13;
    const eyeOffsetY = (sm.lookY / 100) * 10;
    const headLookX = wThink > 0.4 || r.frontAmt > 0.5 ? 0 : (sm.lookX / 100) * 4;
    const headLookY = wThink > 0.4 || r.frontAmt > 0.5 ? 0 : (sm.lookY / 100) * 3;

    // Geometry channels
    const F = r.frontAmt;
    const B = r.backAmt;
    const S = r.sideAmt;
    const ST = r.stretchAmt;
    const P = r.pounceAmt;
    const A = r.asleepAmt;

    const spineHip = {
      x: lerp(355 + S * 16 - A * 12 - B * 14, 256, F),
      y: 314 + A * 14 - ST * 36 - P * 8,
    };
    const spineMid = {
      x: lerp(274, 256, F),
      y: 304 + breathSin * -3 - ST * 10 - A * 12,
    };
    const spineNeck = {
      x: lerp(196 + r.headX * 0.4, 256, F),
      y: 294 + r.headY * 0.45 + ST * 14,
    };

    const leftX = lerp(158 - S * 8, 180, F);
    const rightX = lerp(414 + S * 14 - A * 8 - B * 16, 332, F);
    const topLeftY = 244 + r.headY * 0.35 + ST * 36 + F * 16;
    const topRightY = 244 + A * 12 - ST * 30 - P * 6 + F * 16;
    const topMidY = 222 - chestLift + ST * 12 - A * 8 + F * 12;
    const botLeftY = 394 + A * 10 + ST * 18 - P * 14;
    const botRightY = 396 + A * 10 - ST * 20 - P * 16;

    const torsoD = `M ${leftX.toFixed(1)} ${topLeftY.toFixed(1)}
      C ${lerp(218, 210, F).toFixed(1)} ${topMidY.toFixed(1)}, ${lerp(318, 302, F).toFixed(1)} ${(topMidY - 4 - ST * 16).toFixed(1)}, ${(rightX - 36).toFixed(1)} ${topRightY.toFixed(1)}
      C ${rightX.toFixed(1)} ${(topRightY + 18).toFixed(1)}, ${(rightX + 2).toFixed(1)} ${(330 - ST * 14).toFixed(1)}, ${(rightX - 24).toFixed(1)} ${(368 + A * 12 - ST * 18 - P * 12).toFixed(1)}
      C ${(rightX - 54).toFixed(1)} ${botRightY.toFixed(1)}, ${lerp(286, 274, F).toFixed(1)} ${lerp(botRightY, botLeftY, 0.45).toFixed(1)}, ${lerp(200, 232, F).toFixed(1)} ${botLeftY.toFixed(1)}
      C ${(leftX + 4).toFixed(1)} ${(botLeftY - 6).toFixed(1)}, ${(leftX - 10).toFixed(1)} 354, ${(leftX - 6).toFixed(1)} 306
      C ${(leftX - 4).toFixed(1)} 276, ${(leftX - 2).toFixed(1)} 254, ${leftX.toFixed(1)} ${topLeftY.toFixed(1)} Z`;
    el.torsoPath.setAttribute("d", torsoD);

    // 6-bone spring tail
    const tailFreq = 2.35 + wWork * 2.6 + wBlock * 3.2 + wDone * 1.8 + wIdle * 0.4 + wWait * 0.55 + wListen * 0.4 + wThink * 0.5 - wSleep * 1.2 - wReady * 0.3;
    const tailAmp = (9.5 + wIdle * 3.5 + wDone * 3 + wReady * 2 + wWork * 4 + wThink * 3.5 + wListen * 3 + wWait * 2.5 - wSleep * 8.5) * motionScale;
    const tailBase = {
      x: spineHip.x + 14 - B * 8,
      y: spineHip.y - 16 + A * 28 - ST * 4,
    };
    const segLen = [31, 31, 30, 28];
    const uprightAngles = [-14, -52, -96, -138];
    const asleepAngles = [32, 86, 146, 186];
    const srcTail = [tailBase];
    for (let i = 0; i < 4; i++) {
      const baseAng = lerp(uprightAngles[i], asleepAngles[i], A);
      const rad = degToRad(baseAng);
      const prev = srcTail[i];
      srcTail.push({
        x: prev.x + Math.cos(rad) * segLen[i],
        y: prev.y + Math.sin(rad) * segLen[i],
      });
    }
    const restTail = resampleByCount(sampleSpline(srcTail, 12), 6);
    const tailPts = [restTail[0]];
    for (let i = 0; i < 6; i++) {
      const prevRest = restTail[i];
      const nextRest = restTail[i + 1];
      const restAng = (Math.atan2(nextRest.y - prevRest.y, nextRest.x - prevRest.x) * 180) / Math.PI;
      const len = Math.hypot(nextRest.x - prevRest.x, nextRest.y - prevRest.y);
      const waveTarget = Math.sin(t * tailFreq - i * 0.72) * tailAmp * (0.45 + i * 0.22) * (1 - wSleep * 0.85);
      const curl = wThink * Math.sin(t * 1.3) * i * 1.6 * (1 - wSleep);
      const holder = { a: follow.tail[i], aV: follow.tailV[i] };
      springTo(holder, "a", waveTarget + curl, dt, 3.4 - i * 0.32, 0.72);
      follow.tail[i] = holder.a;
      follow.tailV[i] = holder.aV;
      const rad = degToRad(restAng + follow.tail[i]);
      const prev = tailPts[i];
      tailPts.push({
        x: prev.x + Math.cos(rad) * len,
        y: prev.y + Math.sin(rad) * len,
      });
    }
    el.tailSplinePath.setAttribute("d", catmullRomPath(tailPts, 1.0));
    el.tailSplinePath.setAttribute("opacity", r.tailAlpha.toFixed(3));

    // Limbs
    const baseLen = lerp(42, 10, r.pawTuck);
    const frontLen = lerp(baseLen, 66 + stretchBreath, ST) + P * 14;
    const backLen = lerp(baseLen, 54, ST) + P * 12;

    const gait = t * 7.2;
    const waitStep = Math.sin(t * 8.5) * waitGaitOn;
    const idleStep = Math.sin(t * 2.4) * (wIdle * 0.35 + wReady * 0.2);
    const flStep = Math.sin(gait) * wWork + waitStep * wWait + idleStep;
    const frStep = Math.sin(gait + Math.PI) * wWork - waitStep * wWait - idleStep * 0.8;
    const blStep = Math.sin(gait + Math.PI * 0.5) * wWork + waitStep * 0.85 * wWait + idleStep * 0.7;
    const brStep = Math.sin(gait + Math.PI * 1.5) * wWork - waitStep * 0.85 * wWait - idleStep * 0.6;

    const flAng = 90 + ST * 78 + P * 46 + workPawPhase * 34 + waitPawShift + (!inStates && sm.poseKey === "lookup" ? 14 : 0) + flStep * 10 * motionScale;
    const frAng = 90 + ST * 70 + P * 38 + workPawPhase * 26 - waitPawShift + frStep * 8 * motionScale;
    const blAng = 90 - ST * 6 - P * 46 - workPawPhase * 28 - waitPawShift * 0.8 + blStep * 9 * motionScale;
    const brAng = 90 - ST * 10 - P * 56 - workPawPhase * 22 + waitPawShift * 0.8 + brStep * 8 * motionScale;

    const flSX = lerp(166 - S * 6, 214, F);
    const flSY = 360 - r.pawTuck * 16 + ST * 34 - P * 6;
    const frSX = lerp(222 - S * 4, 298, F);
    const frSY = 366 - r.pawTuck * 16 + ST * 30 - P * 4;
    const blSX = lerp(318 + S * 12 - B * 18, 224, F);
    const blSY = 364 - r.pawTuck * 16 - ST * 20 - P * 14;
    const brSX = lerp(358 + S * 16 - B * 14, 288, F);
    const brSY = 358 - r.pawTuck * 16 - ST * 24 - P * 16;

    const bendScale = (1 - r.pawTuck) * motionScale;
    const flBend = (Math.sin(gait) * 7 * wWork + Math.sin(wPhase) * 4 * wWait + workCrouch * 3) * bendScale;
    const frBend = (Math.sin(gait + Math.PI) * 6 * wWork - Math.sin(wPhase) * 3.5 * wWait) * bendScale;
    const blBend = (Math.sin(gait + 1.2) * 6 * wWork + Math.cos(wPhase) * 3 * wWait) * bendScale;
    const brBend = (Math.sin(gait + 2.4) * 6 * wWork - Math.cos(wPhase) * 3 * wWait) * bendScale;
    const flLift = Math.max(0, Math.sin(gait)) * 8 * wWork * motionScale
      + Math.max(0, Math.sin(t * 8.5)) * 5 * waitGaitOn * wWait * motionScale
      + Math.max(0, Math.sin(t * 2.4)) * 2.5 * (wIdle + wReady * 0.4) * motionScale;
    const frLift = Math.max(0, Math.sin(gait + Math.PI)) * 7 * wWork * motionScale
      + Math.max(0, Math.sin(t * 8.5 + Math.PI)) * 5 * waitGaitOn * wWait * motionScale;
    const blLift = Math.max(0, Math.sin(gait + 1.2)) * 7 * wWork * motionScale
      + Math.max(0, Math.sin(t * 8.5 + 0.6)) * 4 * waitGaitOn * wWait * motionScale;
    const brLift = Math.max(0, Math.sin(gait + 2.4)) * 6 * wWork * motionScale
      + Math.max(0, Math.sin(t * 8.5 + Math.PI + 0.6)) * 4 * waitGaitOn * wWait * motionScale;

    const limbFL = buildLimb(flSX, flSY, flAng, frontLen, flBend, flLift);
    const limbFR = buildLimb(frSX, frSY, frAng, frontLen, frBend, frLift);
    const limbBL = buildLimb(blSX, blSY, blAng, lerp(backLen, 16, F), blBend, blLift);
    const limbBR = buildLimb(brSX, brSY, brAng, lerp(backLen, 16, F), brBend, brLift);

    el.pawFLPath.setAttribute("d", limbFL.d);
    el.pawFRPath.setAttribute("d", limbFR.d);
    el.pawBLPath.setAttribute("d", limbBL.d);
    el.pawBRPath.setAttribute("d", limbBR.d);

    el.stretchPawHighlight.setAttribute(
      "d",
      `M ${(limbFR.s.x - 10).toFixed(1)} ${(limbFR.s.y - 10).toFixed(1)} Q ${(limbFR.t.x + 12).toFixed(1)} ${(limbFR.t.y - 14).toFixed(1)}, ${(limbFR.t.x - 4).toFixed(1)} ${(limbFR.t.y - 2).toFixed(1)}`
    );
    el.stretchPawHighlight.setAttribute("opacity", (ST * 0.85).toFixed(3));
    el.asleepTailHighlight.setAttribute("opacity", (A * 0.88).toFixed(3));

    // Root transform — scales clamped ≤8%; secondary motion via translate/rotate
    const rootX = workLungeX + waitDriftX + blockedShakeX + idleShift + listenLean;
    const rootY = pokeY + doneY + workLungeY + waitStepBob + pounceFloatY + stretchBreath + idleBobY + readyBobY + blockedStampY;
    let rootSX = clampScale(pokeSX * doneSX * workLungeSX, 0.08);
    let rootSY = clampScale(pokeSY * doneSY * workLungeSY * blockedStampSY, 0.08);
    const rootRot = blockedShakeRot + idleBodyRot * 0.35 + waitBodyRot * 0.5;

    el.kuroRoot.setAttribute(
      "transform",
      `translate(${(256 + rootX).toFixed(2)}, ${(430 + rootY).toFixed(2)}) scale(${rootSX.toFixed(4)}, ${rootSY.toFixed(4)}) rotate(${rootRot.toFixed(2)}) translate(-256, -430)`
    );

    const shadowScale = Math.max(0.5, lerp(1, 0.72, F) - P * 0.22 + rootY / 170 + r.pawTuck * 0.08);
    el.shadow.setAttribute(
      "transform",
      `translate(${(256 + rootX).toFixed(2)}, 432) scale(${shadowScale.toFixed(3)}, 1) translate(-256, -432)`
    );

    // Body transform — breath + mild status lean; keep side silhouette
    // Pose bodySX/SY (e.g. asleep loaf) must not be forced toward 1.
    const bSX = r.bodySX * breathSX;
    const bSY = r.bodySY * breathSY;
    const bodyTy = r.bodyY + listenLiftY + chestLift * 0.35;
    const bodyRotLive = r.bodyRot + idleBodyRot + listenBodyRot + waitBodyRot + thinkBodyLean * wThink * motionScale;
    el.bodyCtrl.setAttribute(
      "transform",
      `translate(265, ${(320 + bodyTy).toFixed(2)}) rotate(${bodyRotLive.toFixed(2)}) scale(${bSX.toFixed(4)}, ${bSY.toFixed(4)}) translate(-265, -320)`
    );

    // Head & Ears follow-through
    const headFloat = Math.sin(breathPhase - 0.65) * (3.4 - wReady * 0.6) * (1 - wSleep * 0.35) * motionScale;
    const bodyVel = (bodyTy - follow.prevBodyY) / Math.max(dt, 0.001);
    follow.prevBodyY = bodyTy;
    springTo(follow, "headY", -bodyVel * 0.022 * motionScale, dt, 2.5, 0.65);
    const thinkSway =
      thinkSwayBase * wThink * motionScale +
      waitHeadGlance +
      life.headTilt * (wIdle * 1.0 + wReady * 0.5 + wDone * 0.35);
    springTo(follow, "headRot", (r.headRot - follow.prevHeadRot) * -0.4 + thinkSway, dt, 2.5, 0.62);
    follow.prevHeadRot = r.headRot;

    const headTx = r.headX + headLookX + thinkHeadShift * wThink * motionScale;
    const headTy = r.headY + headFloat + headLookY + follow.headY;
    const finalHeadRot = r.headRot + listenHeadLift + follow.headRot;
    const headTf = `translate(${(185 + headTx).toFixed(2)}, ${(290 + headTy).toFixed(2)}) rotate(${finalHeadRot.toFixed(2)}) translate(-185, -290)`;
    el.headCtrl.setAttribute("transform", headTf);
    el.headEyesSync.setAttribute("transform", headTf);

    el.headEllipse.setAttribute("rx", (83 + F * 7).toFixed(1));
    el.headEllipse.setAttribute("ry", (75 + F * 4).toFixed(1));

    const earLRot = clamp(
      -r.earPerk * 6.5 + earTwitch * 0.85 - F * 5 + listenEarL * 0.35 + Math.sin(t * 1.7) * 2.2 * wIdle * motionScale + thinkEarBias * wThink * motionScale,
      -12,
      12
    );
    const earRRot = clamp(
      r.earPerk * 6.5 - earTwitch * 0.7 + F * 5 + listenEarR * 0.35 + Math.sin(t * 1.9 + 1.1) * 2.0 * wIdle * motionScale - thinkEarBias * 0.7 * wThink * motionScale,
      -12,
      12
    );
    springTo(follow, "earL", earLRot, dt, 3.1, 0.72);
    springTo(follow, "earR", earRRot, dt, 3.1, 0.72);
    const tipDriveL = clamp(
      -follow.headRot * 0.28 +
        earFlickTip +
        Math.sin(t * 2.2 - 0.8) * 4.2 * motionScale +
        listenEarL * 0.55 +
        wIdle * Math.sin(t * 1.7 + 0.4) * 3.5 * motionScale +
        wWait * waitGaitOn * Math.sin(t * 8.5) * 3.2 * motionScale,
      -12,
      12
    );
    const tipDriveR = clamp(
      follow.headRot * 0.28 -
        earFlickTip * 0.7 +
        Math.sin(t * 2.1 - 1.4) * 3.8 * motionScale +
        listenEarR * 0.55 +
        wIdle * Math.sin(t * 1.9 + 1.6) * 3.2 * motionScale +
        wWait * waitGaitOn * Math.sin(t * 8.5 + Math.PI) * 2.8 * motionScale,
      -12,
      12
    );
    springTo(follow, "earLTip", tipDriveL, dt, 2.6, 0.58);
    springTo(follow, "earRTip", tipDriveR, dt, 2.5, 0.58);
    follow.earL = clamp(follow.earL, -12, 12);
    follow.earR = clamp(follow.earR, -12, 12);
    follow.earLTip = clamp(follow.earLTip, -12, 12);
    follow.earRTip = clamp(follow.earRTip, -12, 12);

    if (!earSamples.l) {
      earSamples.l = sampleEar(el.earLPath, 56);
      earSamples.r = sampleEar(el.earRPath, 56);
    }
    const earLRoot = { x: 158, y: 248 };
    const earLTipPt = { x: 150, y: 174 };
    const earRRoot = { x: 224, y: 246 };
    const earRTipPt = { x: 226, y: 172 };
    if (earSamples.l) el.earLPath.setAttribute("d", bendEar(earSamples.l, earLRoot, earLTipPt, follow.earL, follow.earLTip));
    if (earSamples.r) el.earRPath.setAttribute("d", bendEar(earSamples.r, earRRoot, earRTipPt, follow.earR, follow.earRTip));
    el.earL.setAttribute("transform", `translate(${(-F * 12).toFixed(1)}, 0)`);
    el.earR.setAttribute("transform", `translate(${(-F * 6).toFixed(1)}, 0)`);

    // Eyes
    const eyeBaseShiftX = F * 28 - S * 6;
    el.eyesCtrl.setAttribute("transform", `translate(${(eyeOffsetX + eyeBaseShiftX).toFixed(2)}, ${eyeOffsetY.toFixed(2)})`);
    el.eyesCtrl.setAttribute("opacity", r.eyeAlpha.toFixed(3));
    const finalEyeSY = Math.max(0.06, r.eyeSY * (isAsleep ? 1 : blinkFactor));
    el.eyeL.setAttribute("transform", `translate(136, 288) scale(${r.eyeSX.toFixed(3)}, ${finalEyeSY.toFixed(3)}) translate(-136, -288)`);
    el.eyeR.setAttribute("transform", `translate(176, 290) scale(${r.eyeSX.toFixed(3)}, ${finalEyeSY.toFixed(3)}) translate(-176, -290)`);

    // Overlays
    el.sleepZzz.setAttribute("opacity", r.zzzAlpha.toFixed(3));
    el.blockedBadge.setAttribute("opacity", r.blockedAlpha.toFixed(3));

    // Debug FK rig overlay (41 joints / 36 bones)
    if (sm.showRig) {
      const toWorld = (pt) => {
        let x = (pt.x - 265) * bSX;
        let y = (pt.y - 320) * bSY;
        const br = degToRad(bodyRotLive);
        let rx = x * Math.cos(br) - y * Math.sin(br) + 265;
        let ry = x * Math.sin(br) + y * Math.cos(br) + 320 + bodyTy;
        x = rx - 256;
        y = ry - 430;
        const rr = degToRad(rootRot);
        rx = (x * Math.cos(rr) - y * Math.sin(rr)) * rootSX + 256 + rootX;
        ry = (x * Math.sin(rr) + y * Math.cos(rr)) * rootSY + 430 + rootY;
        return { x: rx, y: ry };
      };
      const headToWorld = (hx, hy) => {
        const rp = rotPt(hx, hy, 185, 290, finalHeadRot);
        return toWorld({ x: rp.x + headTx, y: rp.y + headTy });
      };
      const earPoint = (root, tip, u, baseDeg, tipDeg, shiftX) => {
        const s = u * u * (3 - 2 * u);
        const p = { x: lerp(root.x, tip.x, u), y: lerp(root.y, tip.y, u) };
        const q = rotPt(p.x, p.y, root.x, root.y, baseDeg + tipDeg * s);
        return headToWorld(q.x + shiftX, q.y);
      };
      const mix = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) });
      const headPt = { x: 185, y: 290 };
      const pelvis = { x: spineHip.x + 2, y: spineHip.y + 16 };
      const spineLower = mix(spineHip, spineMid, 0.5);
      const chest = mix(spineMid, spineNeck, 0.55);
      chest.y -= chestLift * 0.6;
      const neckPt = mix(spineNeck, { x: headPt.x + headTx, y: headPt.y + headTy }, 0.55);

      const W = {
        kuro_root: { x: 256 + rootX, y: 430 + rootY },
        pelvis: toWorld(pelvis),
        spine_hip: toWorld(spineHip),
        spine_lower: toWorld(spineLower),
        spine_mid: toWorld(spineMid),
        chest: toWorld(chest),
        spine_neck: toWorld(spineNeck),
        neck: toWorld(neckPt),
        head_ctrl: headToWorld(185, 290),
        eyes_ctrl: headToWorld(156 + eyeOffsetX + eyeBaseShiftX, 288 + eyeOffsetY),
        eye_l: headToWorld(136 + eyeOffsetX + eyeBaseShiftX, 288 + eyeOffsetY),
        eye_r: headToWorld(176 + eyeOffsetX + eyeBaseShiftX, 290 + eyeOffsetY),
        ear_l_root: earPoint(earLRoot, earLTipPt, 0, follow.earL, follow.earLTip, -F * 12),
        ear_l_mid: earPoint(earLRoot, earLTipPt, 0.55, follow.earL, follow.earLTip, -F * 12),
        ear_l_tip: earPoint(earLRoot, earLTipPt, 1, follow.earL, follow.earLTip, -F * 12),
        ear_r_root: earPoint(earRRoot, earRTipPt, 0, follow.earR, follow.earRTip, -F * 6),
        ear_r_mid: earPoint(earRRoot, earRTipPt, 0.55, follow.earR, follow.earRTip, -F * 6),
        ear_r_tip: earPoint(earRRoot, earRTipPt, 1, follow.earR, follow.earRTip, -F * 6),
        tail_0: toWorld(tailPts[0]),
        tail_1: toWorld(tailPts[1]),
        tail_2: toWorld(tailPts[2]),
        tail_3: toWorld(tailPts[3]),
        tail_4: toWorld(tailPts[4]),
        tail_5: toWorld(tailPts[5]),
        tail_6: toWorld(tailPts[6]),
        sh_fl: toWorld(limbFL.s),
        elbow_fl: toWorld(limbFL.e),
        paw_fl: toWorld(limbFL.t),
        foot_fl: toWorld(limbFL.f),
        sh_fr: toWorld(limbFR.s),
        elbow_fr: toWorld(limbFR.e),
        paw_fr: toWorld(limbFR.t),
        foot_fr: toWorld(limbFR.f),
        sh_bl: toWorld(limbBL.s),
        knee_bl: toWorld(limbBL.e),
        paw_bl: toWorld(limbBL.t),
        foot_bl: toWorld(limbBL.f),
        sh_br: toWorld(limbBR.s),
        knee_br: toWorld(limbBR.e),
        paw_br: toWorld(limbBR.t),
        foot_br: toWorld(limbBR.f),
      };

      for (const b of BONE_DEFS) {
        if (W[b.from] && W[b.to]) setBoneDiamond(boneEls[b.id], W[b.from], W[b.to]);
      }
      for (const j of JOINT_DEFS) {
        const pt = W[j.id];
        if (pt) jointEls[j.id].g.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return {
    el: container,
    setStatus(status) {
      const idx = KURO_STATUSES.indexOf(status);
      if (idx < 0) return;
      sm.mode = "status";
      sm.status = idx;
      sm.statusEnteredAt = performance.now();
      if (status === "done") sm.doneDropTime = performance.now();
      container.dataset.kuroMode = "status";
      container.dataset.kuroStatus = status;
    },
    setPose(pose) {
      if (!POSE_TARGETS[pose]) return;
      sm.mode = "pose";
      sm.poseKey = pose;
      container.dataset.kuroMode = "pose";
      container.dataset.kuroPose = pose;
    },
    setShowRig(show) {
      sm.showRig = Boolean(show);
      el.debugOverlay.setAttribute("opacity", sm.showRig ? "1" : "0");
    },
    setReducedMotion(val) {
      explicitReduced = typeof val === "boolean" ? val : undefined;
    },
    setSize(size) {
      container.style.setProperty("--kuro-size", typeof size === "number" ? `${size}px` : String(size));
    },
    poke() {
      triggerPoke();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (interactive) {
        window.removeEventListener("pointermove", onPointerMove);
        svg.removeEventListener("click", onClick);
        svg.removeEventListener("pointerenter", onPointerEnter);
        svg.removeEventListener("keydown", onKeyDown);
      }
      container.innerHTML = "";
    },
  };
}
