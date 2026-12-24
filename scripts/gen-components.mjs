import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const compDir = path.join(root, "src/components");
const raw = fs.readFileSync(path.join(compDir, "_preview-raw.css"), "utf8");
const extras = JSON.parse(fs.readFileSync(path.join(__dirname, "extras.json"), "utf8"));
const map = JSON.parse(fs.readFileSync(path.join(__dirname, "component-map.json"), "utf8"));

function ruleBlocks(css) {
  const blocks = [];
  let i = 0;
  const n = css.length;
  while (i < n) {
    while (i < n && /\s/.test(css[i])) i++;
    if (i >= n) break;
    if (css.startsWith("/*", i)) {
      const end = css.indexOf("*/", i + 2);
      i = end < 0 ? n : end + 2;
      continue;
    }
    if (css.startsWith("@keyframes", i) || css.startsWith("@media", i)) {
      let depth = 0; let j = i;
      for (; j < n; j++) {
        if (css[j] === "{") depth++;
        else if (css[j] === "}") { depth--; if (depth === 0) { j++; break; } }
      }
      blocks.push(css.slice(i, j).trim());
      i = j;
      continue;
    }
    const open = css.indexOf("{", i);
    if (open < 0) break;
    let depth = 0; let j = open;
    for (; j < n; j++) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") { depth--; if (depth === 0) { j++; break; } }
    }
    blocks.push(css.slice(i, j).trim());
    i = j;
  }
  return blocks;
}

const sharedNeedles = [
  ".ds {", ".ds button", ".ds input", ".ds, .ds *", ".ds .ds-focus", ".ds .ds-led",
  ".ds .ds-cglow", ".ds.ds-reduced .ds-led", ".ds.ds-reduced .ds-cglow",
  ".ds .ds-mono", ".ds input::placeholder", "@keyframes ds-breath", "@keyframes ds-comp",
  ".ds .ds-chase",
];

const blocks = ruleBlocks(raw);
console.log("parsed blocks", blocks.length);

function matchNeedles(block, needles) {
  const brace = block.indexOf("{");
  const sel = brace >= 0 ? block.slice(0, brace + 1) : block;
  return needles.some((n) => sel.includes(n) || (block.startsWith("@") && block.includes(n)));
}

const used = new Set();
const shared = [];
blocks.forEach((b, idx) => {
  if (matchNeedles(b, sharedNeedles) || b.startsWith("@keyframes ds-breath") || b.startsWith("@keyframes ds-comp") || b.startsWith("@keyframes ds-skel") || b.startsWith("@keyframes ds-indet")) {
    // skel/indet keyframes go to progress; breath/comp to shared
    if (b.includes("ds-skel") || b.includes("ds-indet") || b.includes("ds-caret") || b.includes("ds-fadein")) return;
    shared.push(b);
    used.add(idx);
  }
});

fs.writeFileSync(path.join(compDir, "_shared.css"),
  "/* Shared: host, focus, LED, breath glow, reduced motion */\n" + shared.join("\n\n") + "\n");

for (const [name, needles] of map) {
  const matched = [];
  blocks.forEach((b, idx) => {
    if (used.has(idx)) return;
    if (matchNeedles(b, needles)) {
      matched.push(b);
      used.add(idx);
    }
  });
  // Also catch keyframes tied to component
  if (name === "streaming-text") {
    blocks.forEach((b, idx) => {
      if (used.has(idx)) return;
      if (b.startsWith("@keyframes ds-caret") || b.startsWith("@keyframes ds-fadein")) {
        matched.push(b); used.add(idx);
      }
    });
  }
  if (name === "progress") {
    blocks.forEach((b, idx) => {
      if (used.has(idx)) return;
      if (b.startsWith("@keyframes ds-skel") || b.startsWith("@keyframes ds-indet") || b.startsWith("@keyframes ds-spin") === false && (b.includes("ds-skel") || b.includes("ds-indet"))) {
        matched.push(b); used.add(idx);
      }
    });
  }
  let body = matched.join("\n\n");
  const extra = (extras[name] || "").trim();
  if (extra) body = (body ? body + "\n\n" : "") + extra;
  if (!body) body = "/* " + name + " — no preview rules; see extras */";
  fs.writeFileSync(path.join(compDir, name + ".css"),
    "/* " + name + " — reference styles from preview + layout extras */\n" + body.trim() + "\n");
}

const names = map.map((x) => x[0]);
const indexCss = ["/* Component bundle */", '@import "./_shared.css";']
  .concat(names.map((n) => '@import "./' + n + '.css";'))
  .join("\n") + "\n";
fs.writeFileSync(path.join(compDir, "index.css"), indexCss);

const leftover = blocks.filter((_, i) => !used.has(i));
console.log("wrote", names.length, "components; shared rules", shared.length, "leftover", leftover.length);
leftover.slice(0, 20).forEach((b) => console.log(" leftover:", b.slice(0, 80).replace(/\n/g, " ")));

// sanity
const otp = fs.readFileSync(path.join(compDir, "one-time-code.css"), "utf8");
console.log("otp has height 40?", otp.includes("height: 40px"));
console.log("otp has ds-ok input?", otp.includes("ds-ok input"));
console.log("otp has height 48?", otp.includes("height: 48px"));
const date = fs.readFileSync(path.join(compDir, "date-picker.css"), "utf8");
console.log("date has radius 999?", date.includes("border-radius: 999px"));
console.log("date has padding: 12px?", date.includes("padding: 12px"));
console.log("date has color.selected for pressed?", date.includes("aria-pressed") && date.includes("var(--primary)"));
const msg = fs.readFileSync(path.join(compDir, "message-bubble.css"), "utf8");
console.log("msg radius 20?", msg.includes("border-radius: 20px"));
console.log("msg radius 16?", msg.includes("border-radius: 16px"));
