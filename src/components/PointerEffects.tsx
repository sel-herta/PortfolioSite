import { useEffect, useRef } from "react";

export function PointerEffects() {
  const spark = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;

    function move(event: PointerEvent) {
      if (reduced.matches || event.pointerType === "touch") return;
      root.style.setProperty("--x", event.clientX + "px");
      root.style.setProperty("--y", event.clientY + "px");
    }

    function clear() {
      root.style.removeProperty("--x");
      root.style.removeProperty("--y");
    }

    function twinkle(event: PointerEvent) {
      if (reduced.matches || event.button !== 0) return;
      const star = spark.current;
      if (!star) return;
      star.style.left = event.clientX + "px";
      star.style.top = event.clientY + "px";
      star.animate([
        { opacity: 0.85, transform: "scale(.55)" },
        { opacity: 0.9, transform: "scale(1)", offset: 0.25 },
        { opacity: 0, transform: "scale(.25)" }
      ], { duration: 320, easing: "ease-out" });
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", twinkle);
    root.addEventListener("pointerleave", clear);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", twinkle);
      root.removeEventListener("pointerleave", clear);
      clear();
    };
  }, []);
  return (
    <svg ref={spark} aria-hidden="true" viewBox="-12 -12 24 24"
      className="pointer-events-none fixed z-50 -m-3 h-6 w-6 opacity-0" fill="#f3d493">
      <path d="M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12" />
    </svg>
  );
}
