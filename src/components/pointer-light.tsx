"use client";

import { useEffect, useRef } from "react";

export default function PointerLight() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const light = layer.current;
    if (!light) return;
    const preference = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

    const hide = () => light.removeAttribute("data-active");
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !preference.matches) {
        hide();
        return;
      }
      light.style.setProperty("--light-x", `${event.clientX}px`);
      light.style.setProperty("--light-y", `${event.clientY}px`);
      light.setAttribute("data-active", "");
    };
    const leave = (event: PointerEvent) => {
      if (event.relatedTarget === null) hide();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("blur", hide);
    preference.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", hide);
      preference.removeEventListener("change", hide);
    };
  }, []);

  return <div className="pointer-light" ref={layer} aria-hidden="true" />;
}
