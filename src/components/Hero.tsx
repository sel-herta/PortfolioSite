import { useEffect, useRef } from "react";
import type { NavLinkItem } from "../../shared/portfolio";
import { ArrowUpRightIcon } from "./Icons";
import { Navigation } from "./Header";

function StepField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointerX = -500;
    let pointerY = -500;

    function move(event: PointerEvent) {
      pointerX = event.clientX;
      pointerY = event.clientY;
    }

    function leave() {
      pointerX = pointerY = -500;
    }

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const scale = Math.min(window.devicePixelRatio, 2);
      if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        ctx.font = '12px "Space Mono", monospace';
      }
      ctx.clearRect(0, 0, width, height);
      const t = reduced.matches ? 0 : performance.now() / 8500;
      for (let y = 10; y < height; y += 19) {
        for (let x = 7; x < width; x += 16) {
          const dx = x - width / 2;
          const dy = y - height / 2;
          const proximity = reduced.matches ? 0 : Math.max(0, 1 - Math.hypot(x - pointerX, y - pointerY) / 145);
          const wave = Math.sin(dx / 180 + t) * 54 + Math.sin(dx / 78 - t) * 15;
          const orbit = Math.hypot(dx * 0.55, dy + wave + proximity * 35);
          const band = Math.cos(orbit / 19 + Math.sin(y / 130 + t));
          if (band < 0.63) continue;
          const beat = (x * 7 + y * 13) % 23;
          ctx.globalAlpha = (band - 0.63) * (0.52 + proximity);
          ctx.fillStyle = beat === 0 ? "#f3d493" : dy < 0 ? "#c49bf4" : "#88bafa";
          ctx.fillText(beat === 0 ? "✦" : beat < 5 ? (dx * dy > 0 ? "╲" : "╱") : "·", x, y);
        }
      }
    };

    const refresh = () => {
      window.clearInterval(frame);
      draw();
      if (!reduced.matches) frame = window.setInterval(draw, 64);
    };
    refresh();
    reduced.addEventListener("change", refresh);
    window.addEventListener("resize", draw);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.clearInterval(frame);
      reduced.removeEventListener("change", refresh);
      window.removeEventListener("resize", draw);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}

interface HeroProps {
  name: string;
  links: NavLinkItem[];
  onOpenResume: () => void;
}

export function Hero({ name, links, onOpenResume }: HeroProps) {
  return (
    <section className="landing" aria-labelledby="hero-title">
      <StepField />
      <div className="landing-copy">
        <h1 id="hero-title">{name}<img src="/step.svg" width="58" height="58" alt="" /></h1>
        <p>hey, i’m william. i study computer science at Oregon State and interned at AWS. i focus on backend systems and infrastructure, and play competitive Pump It Up.</p>
        <Navigation links={links} />
        <button className="resume-link mt-5" onClick={onOpenResume} type="button">
          resume <ArrowUpRightIcon />
        </button>
      </div>
    </section>
  );
}
