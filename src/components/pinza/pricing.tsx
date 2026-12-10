import { useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const PLANS = [
  {
    id: "Gate",
    price: 0,
    kicker: "Residents",
    blurb: "The person at the gate never pays.",
    points: ["Unlimited personal codes", "A link the driver can open", "No app and no account"],
    cta: "Create a code",
    demo: false,
    featured: false,
  },
  {
    id: "Runner",
    price: 18,
    kicker: "Rank parcels",
    blurb: "One rider and a notebook of regulars.",
    points: ["5 people on one seat", "Repeat gates stay listed", "Arrived log"],
    cta: "Book a seat",
    demo: true,
    featured: false,
  },
  {
    id: "Counter",
    price: 39,
    kicker: "Shops",
    blurb: "Pharmacies, hardware, grocers. The seat that pays for itself.",
    points: ["A link on every order", "15 seats", "CSV of your gates"],
    cta: "Book a demo",
    demo: true,
    featured: true,
  },
  {
    id: "Desk",
    price: 89,
    kicker: "Courier desks",
    blurb: "When more than one rider needs the same list.",
    points: ["50 seats", "Prefixes for your lanes", "Export every drop"],
    cta: "Talk to us",
    demo: true,
    featured: false,
  },
] as const;

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function Range({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="grid gap-3">
      <span className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-muted">{label}</span>
        <span className="font-semibold text-fg">{display}</span>
      </span>
      <Slider.Root
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(next) => onChange(next[0] ?? min)}
        className="relative flex min-h-11 w-full touch-none items-center"
      >
        <Slider.Track className="relative h-1 grow rounded-full bg-border">
          <Slider.Range className="absolute h-full rounded-full bg-primary" />
        </Slider.Track>
        <Slider.Thumb
          aria-label={label}
          className="relative block size-11 rounded-full bg-transparent before:absolute before:top-1/2 before:left-1/2 before:size-5 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:border-2 before:border-primary before:bg-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
      </Slider.Root>
    </label>
  );
}

export function Pricing({ onDemo }: { onDemo: (plan: string) => void }) {
  const [annual, setAnnual] = useState(false);
  const [drops, setDrops] = useState(80);
  const [miss, setMiss] = useState(25);
  const [cost, setCost] = useState(4);

  const failed = drops * 4.3 * (miss / 100);
  const waste = failed * cost;
  const seat = annual ? 33 : 39;
  const kept = Math.max(0, waste - seat);

  return (
    <section id="pricing" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest text-primary uppercase">Pricing</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Charge the counter, not the gate.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Residents stay free. The shop that already pays for a second trip is the customer.
          Prices in US dollars. Two months free on a yearly seat.
        </p>
      </div>

      <div className="mt-8 flex items-center gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          onClick={() => setAnnual((value) => !value)}
          className={cn(
            "relative h-8 w-14 rounded-full border transition-colors duration-150",
            annual ? "border-primary bg-primary" : "border-border bg-surface",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 left-0.5 size-6 rounded-full transition-transform duration-150",
              annual ? "translate-x-7 bg-primary-ink" : "translate-x-0 bg-fg",
            )}
          />
          <span className="sr-only">Bill yearly</span>
        </button>
        <span className="text-sm text-muted">{annual ? "Yearly" : "Monthly"}</span>
      </div>

      <div className="mt-8 grid gap-8 rounded-3xl border border-border bg-elev p-5 sm:p-8 lg:grid-cols-2">
        <div className="grid gap-6">
          <div>
            <h3 className="text-lg font-semibold">Your numbers, not ours</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              An example miss rate for a busy counter. Slide it until it looks like your week.
            </p>
          </div>
          <Range
            label="Drops a week"
            value={drops}
            min={10}
            max={300}
            step={5}
            display={String(drops)}
            onChange={setDrops}
          />
          <Range
            label="Missed the first time"
            value={miss}
            min={5}
            max={60}
            step={1}
            display={`${miss}%`}
            onChange={setMiss}
          />
          <Range
            label="Cost of a wasted trip"
            value={cost}
            min={1}
            max={15}
            step={1}
            display={money(cost)}
            onChange={setCost}
          />
        </div>
        <div className="flex flex-col justify-center rounded-3xl border border-border bg-bg p-6">
          <p className="text-sm text-muted">Wasted on second trips, per month</p>
          <p className="mt-2 text-5xl font-semibold tracking-tight">{money(waste)}</p>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-150"
              style={{ width: `${Math.min(100, (seat / Math.max(waste, seat)) * 100)}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-muted">
            Orange bar is a Counter seat at {money(seat)} a month, against that waste.
          </p>
          <p className="mt-4 text-base text-fg">
            This example keeps {money(kept)} after the seat. About {Math.max(1, Math.round(failed))}
            {" "}missed drops a month at these settings.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((plan) => {
          const price = plan.price === 0 ? 0 : annual ? Math.round((plan.price * 10) / 12) : plan.price;
          return (
            <article
              key={plan.id}
              className={cn(
                "flex flex-col rounded-3xl border bg-elev p-5",
                plan.featured ? "glow-ring border-primary" : "border-border",
              )}
            >
              <p className="text-xs font-medium tracking-widest text-primary uppercase">{plan.kicker}</p>
              <h3 className="mt-2 text-xl font-semibold">{plan.id}</h3>
              <p className="mt-3 text-3xl font-semibold tracking-tight">
                {money(price)}
                <span className="text-base font-medium text-muted"> /mo</span>
              </p>
              <p className="mt-3 min-h-12 text-sm leading-relaxed text-muted">{plan.blurb}</p>
              <ul className="mt-4 grid flex-1 gap-2 text-sm text-fg">
                {plan.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              {plan.demo ? (
                <Button
                  className="mt-6 w-full"
                  variant={plan.featured ? "primary" : "ghost"}
                  onClick={() => onDemo(plan.id)}
                >
                  {plan.cta}
                </Button>
              ) : (
                <a href="#studio" className={cn(buttonVariants({ variant: "ghost" }), "mt-6 w-full")}>
                  {plan.cta}
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
