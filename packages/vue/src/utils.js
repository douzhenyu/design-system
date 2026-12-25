import { computed, onBeforeUnmount, onMounted, ref, unref, watch } from "vue";

export function cx(...parts) {
  return parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
}

export function useControllable(props, emit, propName, defaultName, eventName) {
  const inner = ref(props[defaultName]);
  const isControlled = computed(() => props[propName] !== undefined);
  const value = computed(() => (isControlled.value ? props[propName] : inner.value));
  function setValue(next) {
    if (!isControlled.value) inner.value = next;
    emit(eventName, next);
    if (eventName === "update:modelValue") {
      /* already emitted */
    } else if (propName === "modelValue" || props.modelValue !== undefined) {
      emit("update:modelValue", next);
    }
  }
  watch(() => props[defaultName], (v) => {
    if (!isControlled.value && v !== undefined) inner.value = v;
  });
  return { value, setValue, isControlled };
}

/** Mount core script; destroy on unmount. */
export function useDsMount(elRef, mountFn) {
  let api = null;
  onMounted(() => {
    const el = unref(elRef);
    if (!el || typeof mountFn !== "function") return;
    api = mountFn(el);
  });
  onBeforeUnmount(() => {
    api?.destroy?.();
    api = null;
  });
}

export function omit(obj, keys) {
  const out = { ...obj };
  for (const k of keys) delete out[k];
  return out;
}
