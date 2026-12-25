import { bindOnce } from "./bind.js";

export function mountToolbar(root) {
  return bindOnce(root, "toolbar", ({ on }) => {
  root.querySelectorAll("[data-toggle]").forEach((btn) => {
    on(btn, "click", () => {
      const pressed = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", pressed ? "false" : "true");
    });
  });
  root.querySelectorAll("[data-radio-group]").forEach((group) => {
    const buttons = [...group.querySelectorAll("button")];
    buttons.forEach((btn) => on(btn, "click", () => {
      buttons.forEach((b) => {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
    }));
  });
  return {};
  });
}
