/** Slider: value from track left edge; thumb has pointer-events:none so it never blocks press. */
export function mountSlider(root, { value = 40, min = 0, max = 100, disabled = false, onChange } = {}) {
  const track = root.querySelector("[data-slider-track]");
  const fill = root.querySelector("[data-slider-fill]");
  const thumb = root.querySelector("[data-slider-thumb]");
  const readout = root.querySelector("[data-slider-value]");
  let v = value;
  let dragging = false;
  let clicked = false;
  const reduced = () => document.documentElement.classList.contains("ds-reduced") || root.closest(".ds")?.classList.contains("ds-reduced");

  function pctFromClientX(clientX) {
    const r = track.getBoundingClientRect();
    // Thumb is 18px; map using track usable width so thumb center aligns.
    // Click uses track geometry; thumb does not capture pointer.
    const ratio = (clientX - r.left - 9) / Math.max(1, r.width - 18);
    return Math.round(Math.min(max, Math.max(min, min + ratio * (max - min))));
  }

  function render(animate) {
    const p = ((v - min) / (max - min)) * 100;
    const left = "calc(" + p + "% - " + (p * 0.18) + "px)";
    const width = "calc(" + p + "% + " + (9 - p * 0.18) + "px)";
    const move = !dragging && !reduced() && animate;
    const trans = move ? "left 220ms cubic-bezier(0.4, 0, 0.2, 1), width 220ms cubic-bezier(0.4, 0, 0.2, 1)" : "none";
    fill.style.width = width;
    fill.style.transition = trans;
    thumb.style.left = left;
    thumb.style.transition = trans;
    thumb.setAttribute("aria-valuenow", String(v));
    if (readout) readout.textContent = v + "%";
  }

  function setValue(nv, animate) {
    v = nv;
    render(animate);
    onChange?.(v);
  }

  if (!disabled) {
    track.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      clicked = true;
      dragging = true;
      setValue(pctFromClientX(e.clientX), true);
      const move = (ev) => { clicked = false; setValue(pctFromClientX(ev.clientX), false); };
      const up = () => {
        dragging = false;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    });
    thumb.tabIndex = 0;
    thumb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setValue(Math.min(max, v + 1), false); }
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setValue(Math.max(min, v - 1), false); }
    });
  }
  render(false);
  return { setValue, getValue: () => v };
}
