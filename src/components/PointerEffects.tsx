import { useEffect } from "react";

export function PointerEffects() {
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

    function burst(event: PointerEvent) {
      if (reduced.matches || event.button !== 0) return;
      const colors = ["#f3d493", "#ef90c4", "#8ebeff", "#c7a8ff"];
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI / 4;
        const distance = i % 2 ? 50 : 32;
        const spark = document.createElement("i");
        spark.className = "step-spark";
        spark.style.left = event.clientX - 6 + "px";
        spark.style.top = event.clientY - 6 + "px";
        spark.style.background = colors[i % colors.length];
        document.body.append(spark);
        const animation = spark.animate([
          { transform: "scale(.4)", opacity: 1 },
          { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`, opacity: 0 }
        ], { duration: 540, easing: "ease-out" });
        animation.onfinish = () => spark.remove();
      }
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", burst);
    root.addEventListener("pointerleave", clear);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", burst);
      root.removeEventListener("pointerleave", clear);
      clear();
    };
  }, []);
  return null;
}
