export function qs(sel, el = document) { return el.querySelector(sel); }
export function qsa(sel, el = document) { return [...el.querySelectorAll(sel)]; }

export function led(kind) {
  const span = document.createElement("span");
  span.className = "ds-led" + (kind ? " ds-led-" + kind : " ds-led-off");
  span.setAttribute("aria-hidden", "true");
  return span;
}

export function ledHTML(kind) {
  return '<span class="ds-led ds-led-' + (kind || "off") + '" aria-hidden="true"></span>';
}

export function ledStrip(lit, count = 12, currentKind) {
  const wrap = document.createElement("span");
  wrap.className = "ds-led-strip";
  for (let i = 0; i < count; i++) {
    let k = "off";
    if (i < lit) k = "on";
    if (currentKind && i === lit) k = currentKind;
    wrap.appendChild(led(k));
  }
  return wrap;
}

export function ledStripHTML(lit, count = 12, currentKind) {
  let h = '<span class="ds-led-strip">';
  for (let i = 0; i < count; i++) {
    let k = "off";
    if (i < lit) k = "on";
    if (currentKind && i === lit) k = currentKind;
    h += ledHTML(k);
  }
  return h + "</span>";
}
