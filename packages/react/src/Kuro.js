import { createElement as h, useEffect, useRef } from "react";
import { mountKuro } from "../../../src/components/kuro.js";
import { cx } from "./utils.js";

export function Kuro({
  status = "idle",
  pose = null,
  size = 160,
  showRig = false,
  interactive = true,
  reducedMotion,
  ariaLabel = "Kuro 角色",
  className,
  ...rest
}) {
  const hostRef = useRef(null);
  const apiRef = useRef(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return undefined;
    const api = mountKuro(el, { status, pose, size, showRig, interactive, reducedMotion, ariaLabel });
    apiRef.current = api;
    return () => {
      apiRef.current = null;
      api.destroy();
    };
  }, [interactive, ariaLabel]);

  useEffect(() => {
    if (pose) apiRef.current?.setPose(pose);
    else if (status) apiRef.current?.setStatus(status);
  }, [status, pose]);

  useEffect(() => { apiRef.current?.setShowRig(showRig); }, [showRig]);
  useEffect(() => { apiRef.current?.setSize(size); }, [size]);
  useEffect(() => { apiRef.current?.setReducedMotion(reducedMotion); }, [reducedMotion]);

  return h("div", { ...rest, ref: hostRef, className: cx("ds-kuro", className) });
}
