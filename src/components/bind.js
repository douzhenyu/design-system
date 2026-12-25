/** Idempotent mount helper: one binding per element key; destroy clears it. */
export function bindOnce(el, key, setup) {
  if (!el) return { destroy() {} };
  const slot = "__dsBind_" + key;
  if (el[slot]) return el[slot];
  const cleanups = [];
  const api = setup({
    on(target, type, fn, opts) {
      if (!target) return;
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn, opts));
    },
    track(fn) {
      cleanups.push(fn);
    },
  }) || {};
  const userDestroy = api.destroy;
  api.destroy = () => {
    try { userDestroy?.(); } catch {}
    while (cleanups.length) {
      try { cleanups.pop()(); } catch {}
    }
    delete el[slot];
  };
  el[slot] = api;
  return api;
}
