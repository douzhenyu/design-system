import { mountSlider } from '../src/components/slider.js';
import { mountDrawer } from '../src/components/drawer.js';
import { mountToolbar } from '../src/components/toolbar.js';

const root = document.documentElement;
const body = document.body;

const themeToggle = document.getElementById('themeToggle');
const reducedToggle = document.getElementById('reducedToggle');

themeToggle?.addEventListener('change', () => {
  root.setAttribute('data-theme', themeToggle.checked ? 'light' : 'dark');
});

reducedToggle?.addEventListener('change', () => {
  body.classList.toggle('ds-reduced', reducedToggle.checked);
});

// Card toggle
document.querySelectorAll('[data-card-toggle]').forEach((el) => {
  el.addEventListener('click', () => {
    const on = el.getAttribute('aria-pressed') === 'true';
    el.setAttribute('aria-pressed', on ? 'false' : 'true');
    el.classList.toggle('ds-selected', !on);
  });
});

// Dialog
document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const stage = btn.closest('.ex-stage');
    const rootEl = stage?.querySelector('[data-dialog-root]');
    if (rootEl) rootEl.hidden = false;
  });
});
document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const rootEl = btn.closest('[data-dialog-root]');
    if (rootEl) rootEl.hidden = true;
  });
});

// Switch
document.querySelectorAll('[data-switch]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-checked') === 'true';
    btn.setAttribute('aria-checked', on ? 'false' : 'true');
    btn.style.background = on ? 'var(--color-ledOff)' : 'var(--color-primary)';
    const knob = btn.firstElementChild;
    if (knob) {
      knob.style.left = on ? '3px' : '21px';
      knob.style.background = on ? 'var(--color-ledOn)' : 'var(--color-onPrimary)';
    }
  });
});

// Segmented
document.querySelectorAll('[data-seg]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const group = btn.parentElement;
    group.querySelectorAll('[data-seg]').forEach((b) => {
      const active = b === btn;
      b.setAttribute('aria-checked', active ? 'true' : 'false');
      b.style.background = active ? 'var(--color-primary)' : 'transparent';
      b.style.color = active ? 'var(--color-onPrimary)' : 'var(--color-textSecondary)';
    });
  });
});

// Number field
document.querySelectorAll('[data-numfield]').forEach((field) => {
  const input = field.querySelector('input');
  field.querySelector('[data-num-dec]')?.addEventListener('click', () => {
    input.value = String(Math.max(0, Number(input.value || 0) - 1));
  });
  field.querySelector('[data-num-inc]')?.addEventListener('click', () => {
    input.value = String(Number(input.value || 0) + 1);
  });
});

// Accordion
document.querySelectorAll('.ds-acc-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    const panel = item.querySelector('.ds-acc-panel');
    if (open && panel) panel.remove();
    if (!open && !panel) {
      const p = document.createElement('div');
      p.className = 'ds-acc-panel';
      p.textContent = '展开内容';
      item.appendChild(p);
    }
    const caret = btn.querySelector('span:last-child');
    if (caret) caret.textContent = open ? '▾' : '▴';
  });
});

// Mount interactive refs
document.querySelectorAll('[data-slider-root]').forEach((el) => mountSlider(el, { value: 40 }));
document.querySelectorAll('[data-drawer-host]').forEach((el) => mountDrawer(el));
document.querySelectorAll('[data-toolbar]').forEach((el) => mountToolbar(el));

console.info('[design-system] examples ready');
