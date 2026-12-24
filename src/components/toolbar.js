export function mountToolbar(root) {
  root.querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pressed = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", pressed ? "false" : "true");
    });
  });
  root.querySelectorAll("[data-radio-group]").forEach((group) => {
    const buttons = [...group.querySelectorAll("button")];
    buttons.forEach((btn) => btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
    }));
  });
}
