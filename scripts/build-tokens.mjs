#!/usr/bin/env node
/**
 * Build dist/tokens.css and dist/tokens.js from tokens/base.json + tokens/themes.json.
 * Re-running produces identical output (stable key order).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const base = JSON.parse(fs.readFileSync(path.join(root, "tokens/base.json"), "utf8"));
const themesDoc = JSON.parse(fs.readFileSync(path.join(root, "tokens/themes.json"), "utf8"));

/** @param {string} tokenPath dotted path like color.primary or space.3 */
function toCssVar(tokenPath) {
  return "--" + tokenPath.replace(/\./g, "-");
}

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgba(hex, a) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function gradientFromDot(dot) {
  const stops = (dot.spreadStops || [])
    .map((s) => `${rgba(dot.color, s.opacity)} ${Math.round(s.offset * 100)}%`)
    .join(", ");
  return `radial-gradient(circle, ${stops})`;
}

/** Flatten base.json into CSS custom properties (non-color). */
function flattenBase(obj, prefix, out) {
  for (const key of Object.keys(obj).sort()) {
    const val = obj[key];
    const path = prefix ? prefix + "." + key : key;
    if (val !== null && typeof val === "object" && !Array.isArray(val)) {
      // Skip pure notes; still flatten numeric/string leaves
      flattenBase(val, path, out);
    } else if (typeof val === "number" || typeof val === "boolean") {
      out[path] = val;
    } else if (typeof val === "string") {
      // Skip long prose notes; keep short machine-usable strings
      if (
        path.endsWith(".note") ||
        path.endsWith(".rule") ||
        path.endsWith(".implementation") ||
        path.endsWith(".scope") ||
        path.endsWith(".staticWhiteGlow") ||
        path.endsWith(".interruptibleNote") ||
        path.endsWith(".keyframes") ||
        path === "meta.note" ||
        path === "meta.direction" ||
        path === "meta.platform" ||
        path.endsWith(".curve") ||
        (path.endsWith(".easing") && path.includes("motion.") && path !== "glow.breath.easing") ||
        path === "glow.breath.iteration" ||
        Array.isArray(obj.animates)
      ) {
        // keep selected usable ones below
      }
      if (
        path.startsWith("font.") ||
        path.startsWith("focusRing.") ||
        path.startsWith("tooltipDelay.") ||
        path.startsWith("led.") ||
        path.startsWith("radius.") ||
        path.startsWith("space.") ||
        path.startsWith("motion.") ||
        path.startsWith("glow.breath.") ||
        path.startsWith("shadow.") ||
        path.startsWith("borderWidth.") ||
        path.startsWith("zIndex.")
      ) {
        if (
          !path.endsWith(".note") &&
          !path.endsWith(".curve") &&
          !path.endsWith(".rule") &&
          path !== "glow.breath.keyframes" &&
          path !== "glow.breath.iteration" &&
          path !== "motion.interruptibleNote" &&
          path !== "motion.reducedMotion" &&
          path !== "font.numeric.note" &&
          path !== "font.mono.note" &&
          path !== "radius.note" &&
          path !== "led.note" &&
          path !== "focusRing.note" &&
          path !== "tooltipDelay.note" &&
          path !== "glow.breath.note"
        ) {
          out[path] = val;
        }
      }
    } else if (Array.isArray(val)) {
      // skip animates arrays etc.
    }
  }
}

function emitLength(path, val) {
  if (typeof val !== "number") return String(val);
  if (
    path.startsWith("space.") ||
    path.startsWith("radius.") ||
    path.startsWith("led.dotSize") ||
    path.startsWith("led.gap") ||
    path.startsWith("focusRing.width") ||
    path.startsWith("focusRing.offset") ||
    path.startsWith("font.size.")
  ) {
    // font.size.caption.size etc.
    if (path.includes("lineHeight") || path.endsWith(".size") || path.startsWith("space.") || path.startsWith("radius.") || path.startsWith("led.") || path.startsWith("focusRing.")) {
      if (path.includes("weight") || path.includes("stripCount") || path.includes("pressScale") || path.includes("stiffness") || path.includes("damping")) {
        return String(val);
      }
      return val + "px";
    }
  }
  if (path.endsWith("durationMs") || path.endsWith("Ms") || path.includes("Delay") || path.includes("initialMs") || path.includes("resetMs") || path.includes("leaveGraceMs") || path.includes("groupSwitchMs")) {
    return val + "ms";
  }
  return String(val);
}

function themeBlock(modeName, theme) {
  const lines = [];
  const keys = Object.keys(theme).sort();
  for (const key of keys) {
    const val = theme[key];
    if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
      lines.push(`  ${toCssVar(key)}: ${val};`);
    } else if (val && typeof val === "object") {
      // nested glow.* objects
      for (const sub of Object.keys(val).sort()) {
        const sv = val[sub];
        if (typeof sv === "string" || typeof sv === "number" || typeof sv === "boolean") {
          lines.push(`  ${toCssVar(key + "." + sub)}: ${sv};`);
        } else if (sv && typeof sv === "object" && !Array.isArray(sv)) {
          for (const sub2 of Object.keys(sv).sort()) {
            const sv2 = sv[sub2];
            if (typeof sv2 === "string" || typeof sv2 === "number" || typeof sv2 === "boolean") {
              lines.push(`  ${toCssVar(key + "." + sub + "." + sub2)}: ${sv2};`);
            }
          }
        } else if (Array.isArray(sv) && sub === "spreadStops") {
          // emit as generated gradient helper below
        }
      }
      // Generated helpers for dots/components
      if (key.endsWith("Dot") && val.color && val.spreadStops) {
        lines.push(`  ${toCssVar(key + ".gradient")}: ${gradientFromDot(val)};`);
      }
    }
  }
  // Convenience aliases used by components (map short names → token vars)
  // Components must still prefer --color-* ; aliases keep preview CSS portability.
  const alias = [
    ["--primary", "--color-primary"],
    ["--primaryPressed", "--color-primaryPressed"],
    ["--primarySoft", "--color-primarySoft"],
    ["--onPrimary", "--color-onPrimary"],
    ["--selected", "--color-selected"],
    ["--accent", "--color-accent"],
    ["--focus", "--color-focus"],
    ["--bg", "--color-bg"],
    ["--surface", "--color-surface"],
    ["--surfaceMuted", "--color-surfaceMuted"],
    ["--text", "--color-text"],
    ["--textSecondary", "--color-textSecondary"],
    ["--border", "--color-border"],
    ["--inputBorder", "--color-inputBorder"],
    ["--controlBorder", "--color-controlBorder"],
    ["--disabledBg", "--color-disabledBg"],
    ["--disabledText", "--color-disabledText"],
    ["--ledOn", "--color-ledOn"],
    ["--ledOff", "--color-ledOff"],
    ["--ledAlert", "--color-ledAlert"],
    ["--ledSuccess", "--color-ledSuccess"],
    ["--ledInfo", "--color-ledInfo"],
    ["--danger", "--color-danger"],
    ["--dangerText", "--color-dangerText"],
    ["--dangerSoft", "--color-dangerSoft"],
    ["--success", "--color-success"],
    ["--successText", "--color-successText"],
    ["--successSoft", "--color-successSoft"],
    ["--info", "--color-info"],
    ["--infoText", "--color-infoText"],
    ["--infoSoft", "--color-infoSoft"],
    ["--warning", "--color-warning"],
    ["--warningSoft", "--color-warningSoft"],
    ["--ledGlow", "--glow-ledOn"],
    ["--dotGlow", "--glow-alertDot-gradient"],
    ["--dotGlowSuccess", "--glow-successDot-gradient"],
    ["--dotGlowInfo", "--glow-infoDot-gradient"],
    ["--dotMin", "--glow-alertDot-spreadMin"],
    ["--dotMax", "--glow-alertDot-spreadMax"],
    ["--dotOpMin", "--glow-alertDot-opacityMin"],
    ["--dotOpMax", "--glow-alertDot-opacityMax"],
    ["--dotMid", "--glow-alertDot-reducedMotion-spread"],
    ["--dotOpMid", "--glow-alertDot-reducedMotion-opacity"],
    ["--compShadow", "--glow-alertComponent-shadow"],
    ["--compShadowSuccess", "--glow-successComponent-shadow"],
    ["--compShadowInfo", "--glow-infoComponent-shadow"],
    ["--compOpMin", "--glow-alertComponent-opacityMin"],
    ["--compOpMax", "--glow-alertComponent-opacityMax"],
    ["--compOpMid", "--glow-alertComponent-reducedMotion-opacity"],
    ["--inputBg", "--color-surface"],
    ["--scrim", "--color-scrim"],
    ["--scrimSoft", "--color-scrimSoft"],
    ["--kuroInk", "--color-kuroInk"],
    ["--kuroEye", "--color-kuroEye"],
  ];
  for (const [short, long] of alias) {
    lines.push(`  ${short}: var(${long});`);
  }
  // track: dark uses surface, light uses surfaceMuted (no color.track token)
  const track = modeName === "light" ? "var(--color-surfaceMuted)" : "var(--color-surface)";
  lines.push(`  --track: ${track};`);
  return lines.join("\n");
}

// ---- base vars ----
const baseFlat = {};
flattenBase(base, "", baseFlat);
// Manually ensure important numeric tokens
const baseLines = [];
const orderedBase = Object.keys(baseFlat).sort();
for (const k of orderedBase) {
  if (k.startsWith("meta.")) continue;
  let v = baseFlat[k];
  if (typeof v === "number") {
    if (k.startsWith("space.") || (k.startsWith("radius.") && k !== "radius.nested.min" && typeof baseFlat[k] === "number") || k === "radius.nested.min" || k === "led.dotSize" || k === "led.gap" || k === "focusRing.width" || k === "focusRing.offset" || k.startsWith("borderWidth.")) {
      v = v + "px";
    } else if (k.includes("durationMs") || k.endsWith("Ms")) {
      v = v + "ms";
    } else if (k.startsWith("font.size.") && (k.endsWith(".size") || k.endsWith(".lineHeight"))) {
      v = v + "px";
    }
  }
  if (k.startsWith("layout.") && typeof v === "number" && !k.startsWith("layout.grid.columns")) {
    v = v + "px";
  }
  if (k === "focusRing.color") v = "var(--color-focus)";
  baseLines.push(`  ${toCssVar(k)}: ${v};`);
}

for (const [shortZ, longZ] of [
  ["--z-sticky", "--zIndex-sticky"],
  ["--z-overlay", "--zIndex-overlay"],
  ["--z-popover", "--zIndex-popover"],
  ["--z-modal", "--zIndex-modal"],
  ["--z-skipLink", "--zIndex-skipLink"],
]) {
  baseLines.push(`  ${shortZ}: var(${longZ});`);
}

const dark = themesDoc.themes.dark;
const light = themesDoc.themes.light;

const css = `/* Generated by scripts/build-tokens.mjs — do not edit by hand */
/* Source: tokens/base.json + tokens/themes.json */

:root {
  color-scheme: dark;
${baseLines.join("\n")}
${themeBlock("dark", dark)}
}

[data-theme="light"] {
  color-scheme: light;
${themeBlock("light", light)}
}

/* Breath keyframes — opacity + scale from theme tokens */
@keyframes ds-breath-dot {
  0%, 100% { opacity: var(--glow-alertDot-opacityMin); transform: scale(var(--glow-alertDot-spreadMin)); }
  50% { opacity: var(--glow-alertDot-opacityMax); transform: scale(var(--glow-alertDot-spreadMax)); }
}

@keyframes ds-breath-comp {
  0%, 100% { opacity: var(--glow-alertComponent-opacityMin); }
  50% { opacity: var(--glow-alertComponent-opacityMax); }
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --ds-breath-play-state: paused;
  }
}
`;

const jsExport = {
  meta: base.meta,
  defaultTheme: themesDoc.default,
  modes: themesDoc.modes,
  base: baseFlat,
  themes: {
    dark: flattenTheme(dark),
    light: flattenTheme(light),
  },
};

function flattenTheme(theme) {
  const out = {};
  for (const key of Object.keys(theme).sort()) {
    const val = theme[key];
    if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
      out[key] = val;
    } else if (val && typeof val === "object") {
      for (const sub of Object.keys(val).sort()) {
        const sv = val[sub];
        if (typeof sv === "string" || typeof sv === "number" || typeof sv === "boolean") {
          out[key + "." + sub] = sv;
        } else if (Array.isArray(sv)) {
          out[key + "." + sub] = sv;
        } else if (sv && typeof sv === "object") {
          for (const sub2 of Object.keys(sv).sort()) {
            out[key + "." + sub + "." + sub2] = sv[sub2];
          }
        }
      }
      if (key.endsWith("Dot") && val.color && val.spreadStops) {
        out[key + ".gradient"] = gradientFromDot(val);
      }
    }
  }
  return out;
}

const dist = path.join(root, "dist");
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, "tokens.css"), css);
fs.writeFileSync(
  path.join(dist, "tokens.js"),
  "/* Generated by scripts/build-tokens.mjs — do not edit by hand */\n" +
    "export const tokens = " +
    JSON.stringify(jsExport, null, 2) +
    ";\nexport default tokens;\n"
);

console.log("Wrote dist/tokens.css and dist/tokens.js");
