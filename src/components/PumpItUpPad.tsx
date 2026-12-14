import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type PanelId = "up-left" | "up-right" | "center" | "down-left" | "down-right";

interface PanelConfig {
  id: PanelId;
  label: string;
  keyHint: string;
  ariaLabel: string;
  colorClasses: string;
}

const PANELS: Record<PanelId, PanelConfig> = {
  "up-left": {
    id: "up-left",
    label: "Up-Left",
    keyHint: "q",
    ariaLabel: "Up-left panel",
    colorClasses: "border-crimson/50 bg-crimson/15 text-crimson hover:bg-crimson/25"
  },
  "up-right": {
    id: "up-right",
    label: "Up-Right",
    keyHint: "e",
    ariaLabel: "Up-right panel",
    colorClasses: "border-crimson/50 bg-crimson/15 text-crimson hover:bg-crimson/25"
  },
  center: {
    id: "center",
    label: "Center",
    keyHint: "s",
    ariaLabel: "Center panel",
    colorClasses: "border-gold/55 bg-gold/15 text-gold hover:bg-gold/25"
  },
  "down-left": {
    id: "down-left",
    label: "Down-Left",
    keyHint: "z",
    ariaLabel: "Down-left panel",
    colorClasses: "border-sapphire/50 bg-sapphire/15 text-sapphire hover:bg-sapphire/25"
  },
  "down-right": {
    id: "down-right",
    label: "Down-Right",
    keyHint: "c",
    ariaLabel: "Down-right panel",
    colorClasses: "border-sapphire/50 bg-sapphire/15 text-sapphire hover:bg-sapphire/25"
  }
};

function PanelGlyph({ id }: { id: PanelId }) {
  if (id === "center") {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
        <circle cx="12" cy="12" r="5" />
      </svg>
    );
  }
  const pathMap: Record<Exclude<PanelId, "center">, string> = {
    "up-left": "M17 17L7 7M7 15V7h8",
    "up-right": "M7 17L17 7M9 7h8v8",
    "down-left": "M17 7L7 17M15 17H7V9",
    "down-right": "M7 7l10 10M17 9v8H9"
  };
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={pathMap[id]} />
    </svg>
  );
}

export function PumpItUpPad() {
  const [activePanel, setActivePanel] = useState<PanelId | null>(null);
  const [readout, setReadout] = useState("Tap or press Q E S Z C");
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const triggerPanel = (id: PanelId) => {
    window.clearTimeout(timerRef.current);
    setActivePanel(id);
    setReadout(`Step: ${PANELS[id].label}`);
    timerRef.current = window.setTimeout(() => {
      setActivePanel(null);
    }, 140);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const key = event.key.toLowerCase();
    const match = Object.values(PANELS).find((panel) => panel.keyHint === key);
    if (match) {
      event.preventDefault();
      triggerPanel(match.id);
    }
  };

  const renderPanel = (id: PanelId) => {
    const cfg = PANELS[id];
    const isPressed = activePanel === id;
    return (
      <button
        type="button"
        onClick={() => triggerPanel(id)}
        aria-label={cfg.ariaLabel}
        className={`piu-panel flex h-14 w-full items-center justify-center rounded-lg border ${cfg.colorClasses} ${isPressed ? "is-active" : ""}`}
      >
        <PanelGlyph id={id} />
      </button>
    );
  };

  return (
    <div className="piu-pad-wrap rounded-xl border border-orbit bg-cosmos p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-starlight">Pump It Up 5-Panel Pad</span>
        <span className="tabular-nums text-xs text-lavender" aria-live="polite">
          {readout}
        </span>
      </div>
      <div
        className="mx-auto grid max-w-[216px] grid-cols-3 gap-2"
        role="group"
        aria-label="Interactive Pump It Up 5-panel step pad"
        onKeyDown={handleKeyDown}
      >
        {renderPanel("up-left")}
        <div className="h-14 w-full rounded-lg border border-orbit/60 bg-obsidian" aria-hidden="true" />
        {renderPanel("up-right")}

        <div className="h-14 w-full rounded-lg border border-orbit/60 bg-obsidian" aria-hidden="true" />
        {renderPanel("center")}
        <div className="h-14 w-full rounded-lg border border-orbit/60 bg-obsidian" aria-hidden="true" />

        {renderPanel("down-left")}
        <div className="h-14 w-full rounded-lg border border-orbit/60 bg-obsidian" aria-hidden="true" />
        {renderPanel("down-right")}
      </div>
    </div>
  );
}
