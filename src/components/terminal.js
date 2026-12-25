import { bindOnce } from "./bind.js";
/**
 * Terminal / Log — follow the newest line, pause following when the user scrolls up.
 * See components/terminal.md.
 */
import { icon } from "./icons.js";

const STATE_TEXT = { idle: "等待", running: "运行中", done: "已完成", error: "出错" };
const STATE_LED = { idle: "ds-led-off", running: "ds-led-info", done: "ds-led-success", error: "ds-led-alert" };
const LEVEL_TEXT = { info: "INFO", run: "RUN", ok: "OK", warn: "WARN", error: "ERROR", log: "LOG" };

function reduced(root) {
  return document.documentElement.classList.contains("ds-reduced")
    || root?.closest?.(".ds")?.classList.contains("ds-reduced")
    || window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
}

function atBottom(body) {
  return body.scrollHeight - body.scrollTop - body.clientHeight <= 4;
}

export function mountTerminal(root) {
  return bindOnce(root, "mountTerminal", ({ track }) => {
  const __dsAc = new AbortController();
  track(() => __dsAc.abort());

  const body = root.querySelector(".ds-term-body");
  const lines = root.querySelector("[data-term-lines]");
  const followBtn = root.querySelector("[data-term-follow]");
  const latestBtn = root.querySelector("[data-term-latest]");
  const followLabel = root.querySelector("[data-term-follow-label]");
  const countEl = root.querySelector("[data-term-count]");
  const stateText = root.querySelector("[data-term-state-text]");
  const led = root.querySelector("[data-term-led]");
  const empty = root.querySelector(".ds-term-empty");
  if (empty && !empty.querySelector("svg")) {
    const box = empty.querySelector(".ds-term-empty-icon") || empty;
    box.appendChild(icon("terminal", 18));
  }
  let following = root.getAttribute("data-follow") !== "paused";

  function count() {
    return lines ? lines.querySelectorAll(".ds-term-line").length : 0;
  }

  function syncEmpty() {
    root.classList.toggle("is-empty", count() === 0);
  }

  function scrollToLatest() {
    if (!body) return;
    body.scrollTop = body.scrollHeight;
  }

  function renderFollow() {
    root.setAttribute("data-follow", following ? "on" : "paused");
    followBtn?.setAttribute("aria-pressed", following ? "true" : "false");
    if (followLabel) followLabel.textContent = following ? "跟随最新" : "已暂停跟随";
    if (latestBtn) latestBtn.hidden = following;
    if (countEl) countEl.textContent = count() + " 行";
  }

  function setFollowing(on, { scroll = true } = {}) {
    following = on;
    if (on && scroll) scrollToLatest();
    renderFollow();
  }

  function placeCaret() {
    lines?.querySelectorAll(".ds-term-caret").forEach((c) => c.remove());
    if (root.getAttribute("data-state") !== "running" || !lines) return;
    const last = lines.querySelector(".ds-term-line:last-child .ds-term-text") || lines.querySelector(".ds-term-line:last-child");
    if (!last) return;
    const caret = document.createElement("span");
    caret.className = "ds-term-caret";
    caret.setAttribute("aria-hidden", "true");
    last.appendChild(caret);
  }

  function makeLine(line) {
    const data = typeof line === "string" ? { text: line } : (line || {});
    const el = document.createElement("div");
    el.className = "ds-term-line";
    if (data.level) el.setAttribute("data-level", data.level);
    if (data.time) {
      const t = document.createElement("span");
      t.className = "ds-term-time";
      t.textContent = data.time;
      el.appendChild(t);
    }
    if (data.level) {
      const lv = document.createElement("span");
      lv.className = "ds-term-level";
      lv.textContent = LEVEL_TEXT[data.level] || String(data.level).toUpperCase();
      el.appendChild(lv);
    }
    if (data.prompt) {
      const p = document.createElement("span");
      p.className = "ds-term-prompt";
      p.textContent = data.prompt;
      el.appendChild(p);
    }
    const text = document.createElement("span");
    text.className = "ds-term-text";
    text.textContent = data.text ?? "";
    el.appendChild(text);
    return el;
  }

  function append(line) {
    if (!lines) return null;
    const el = makeLine(line);
    if (!reduced(root)) el.classList.add("ds-term-new");
    lines.appendChild(el);
    syncEmpty();
    placeCaret();
    if (following) scrollToLatest();
    renderFollow();
    return el;
  }

  function setState(state) {
    if (!STATE_TEXT[state]) return;
    root.setAttribute("data-state", state);
    if (stateText) stateText.textContent = STATE_TEXT[state];
    if (led) led.className = "ds-led " + STATE_LED[state];
    placeCaret();
  }

  function clear() {
    if (lines) lines.textContent = "";
    syncEmpty();
    renderFollow();
  }

  followBtn?.addEventListener("click", () => setFollowing(!following), { signal: __dsAc.signal });
  latestBtn?.addEventListener("click", () => {
    setFollowing(true);
    body?.focus({ preventScroll: true });
  }, { signal: __dsAc.signal });
  body?.addEventListener("scroll", () => {
    if (atBottom(body)) {
      if (!following) setFollowing(true, { scroll: false });
    } else if (following) {
      setFollowing(false, { scroll: false });
    }
  }, { signal: __dsAc.signal });

  if (body && !body.hasAttribute("tabindex")) body.tabIndex = 0;
  syncEmpty();
  placeCaret();
  if (following) scrollToLatest();
  renderFollow();

  return {
    append,
    setState,
    clear,
    follow: () => setFollowing(true),
    unfollow: () => setFollowing(false, { scroll: false }),
    isFollowing: () => following,
  };
  });
}
