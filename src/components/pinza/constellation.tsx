import { useState } from "react";
import { Building2, Bus, House, Package, Pill, Store, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  icon: LucideIcon;
  blurb: string;
};

const CENTER = { x: 50, y: 46 };

const NODES: Node[] = [
  {
    id: "shop",
    label: "Shop",
    x: 16,
    y: 22,
    icon: Store,
    blurb: "Hardware and grocers put one link on the order. The driver stops circling the suburb.",
  },
  {
    id: "rank",
    label: "Rank",
    x: 84,
    y: 18,
    icon: Bus,
    blurb: "Kombi parcels leave the rank with a link, not a voice note that dies when the airtime does.",
  },
  {
    id: "gate",
    label: "Gate",
    x: 14,
    y: 62,
    icon: House,
    blurb: "The resident describes the gate once. Blue metal, third house, hoot twice.",
  },
  {
    id: "pharmacy",
    label: "Pharmacy",
    x: 86,
    y: 58,
    icon: Pill,
    blurb: "A cold-chain drop that cannot do a second lap around Epworth still finds the durawall.",
  },
  {
    id: "parcel",
    label: "Parcel",
    x: 32,
    y: 78,
    icon: Package,
    blurb: "Bus-rank runners share the same drop. Nobody retypes the landmark.",
  },
  {
    id: "desk",
    label: "Desk",
    x: 68,
    y: 78,
    icon: Building2,
    blurb: "A courier desk keeps every gate its riders already opened. No new radios.",
  },
];

const REST =
  "A short code between the person who knows the gate and the person holding the parcel.";

function CoreMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "core flex flex-col items-center justify-center rounded-full border border-line bg-bg text-fg",
        className,
      )}
    >
      <span className="text-xs font-medium tracking-widest text-primary">PIN</span>
      <span className="text-sm font-semibold tracking-wide">ZA</span>
    </span>
  );
}

export function Constellation() {
  const [active, setActive] = useState<string | null>(null);
  const current = NODES.find((node) => node.id === active);
  const blurb = current ? current.blurb : REST;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-10 sm:px-6">
      <div className="md:hidden">
        <CoreMark className="mx-auto size-20" />
        <div className="mt-5 grid grid-cols-3 gap-3">
          {NODES.map((node) => {
            const Icon = node.icon;
            const on = active === node.id;
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(on ? null : node.id)}
                className={cn(
                  "flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border bg-elev text-fg transition-[scale,border-color,color] duration-150 ease-out active:scale-[0.96]",
                  on ? "border-primary text-primary" : "border-border",
                )}
              >
                <Icon className="size-5" strokeWidth={1.75} />
                <span className="text-xs font-medium">{node.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative mx-auto hidden h-80 w-full max-w-4xl md:block">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          {NODES.map((node) => (
            <g key={node.id}>
              <line x1={CENTER.x} y1={CENTER.y} x2={node.x} y2={node.y} className="trace-base" />
              <line
                x1={CENTER.x}
                y1={CENTER.y}
                x2={node.x}
                y2={node.y}
                className={cn("trace", active === node.id && "trace-hot")}
              />
            </g>
          ))}
        </svg>

        <button
          type="button"
          onClick={() => setActive(null)}
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${CENTER.x}%`, top: `${CENTER.y}%` }}
          aria-label="Show every lane"
        >
          <CoreMark className="size-20" />
        </button>

        {NODES.map((node) => {
          const Icon = node.icon;
          const on = active === node.id;
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(on ? null : node.id)}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <span
                className={cn(
                  "flex size-14 items-center justify-center rounded-2xl border bg-elev/90 text-fg backdrop-blur-sm transition-[scale,border-color,color] duration-150 ease-out hover:scale-105 active:scale-[0.96]",
                  on ? "border-primary text-primary" : "border-border hover:border-line",
                )}
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="absolute top-full left-1/2 mt-1.5 -translate-x-1/2 text-xs font-medium tracking-wide whitespace-nowrap text-muted">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mx-auto mt-4 min-h-12 max-w-xl text-center text-sm leading-relaxed text-muted md:text-base">
        {blurb}
      </p>
    </div>
  );
}
