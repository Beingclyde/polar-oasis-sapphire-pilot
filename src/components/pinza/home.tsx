import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Mark } from "@/components/pinza/mark";
import { Constellation } from "@/components/pinza/constellation";
import { DriverCard, Studio } from "@/components/pinza/studio";
import { Pricing } from "@/components/pinza/pricing";
import { DemoDialog } from "@/components/pinza/demo-dialog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { readHashDrop, type Drop } from "@/lib/drops";

const NAV = [
  { href: "#why", label: "Why Pinza" },
  { href: "#how", label: "How it works" },
  { href: "#studio", label: "Product" },
  { href: "#pricing", label: "Pricing" },
];

const WAYS = [
  {
    title: "Voice note",
    body: "The landmark lives in a WhatsApp audio the driver cannot replay once the airtime is gone.",
  },
  {
    title: "A map pin",
    body: "The pin lands on the road, or the wrong stand. It never says hoot twice or ask for Tendai.",
  },
  {
    title: "A Pinza link",
    body: "Gate, stand, and note travel with the parcel. The driver opens them before leaving the rank.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Describe the gate once",
    body: "Landmark, stand if there is one, and what the driver should do. A sentence is enough.",
  },
  {
    n: "02",
    title: "Mint the code",
    body: "Pinza makes a short label and a link. The link holds the note, so no directory of homes sits on a server.",
  },
  {
    n: "03",
    title: "The driver opens it",
    body: "Any phone, no install. They mark arrived. You stop paying for the second loop around the suburb.",
  },
];

export function HomePage() {
  const [menu, setMenu] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [plan, setPlan] = useState("Counter");
  const [incoming, setIncoming] = useState<Drop | null>(null);
  const [badLink, setBadLink] = useState(false);

  useEffect(() => {
    const read = () => {
      const next = readHashDrop();
      setIncoming(next.drop);
      setBadLink(next.status === "bad");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  function openDemo(next: string) {
    setPlan(next);
    setDemoOpen(true);
    setMenu(false);
  }

  function clearLink() {
    const url = new URL(window.location.href);
    url.hash = "";
    window.history.replaceState(null, "", `${url.pathname}${url.search}`);
    setIncoming(null);
    setBadLink(false);
  }

  return (
    <div className="relative min-h-screen bg-void text-fg">
      <div className="vignette" aria-hidden />
      <a className="skip" href="#studio">
        Skip to the code desk
      </a>

      <div className="relative flex min-h-screen flex-col">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="beam absolute -top-10 right-0 h-[78%] w-[62%]" />
          <div className="floor absolute inset-x-0 bottom-0 h-3/5" />
          {[18, 36, 62, 78].map((left, index) => (
            <span
              key={left}
              className="streak absolute bottom-0 h-2/5"
              style={{ left: `${left}%`, animationDelay: `${index * 0.7}s` }}
            />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between gap-3 border-b border-border/80 px-4 sm:px-6">
          <a href="#why" className="inline-flex min-h-11 items-center gap-2 text-xs text-muted hover:text-fg sm:text-sm">
            <span className="hidden sm:inline">Unmarked stands are why the driver calls three times.</span>
            <span className="sm:hidden">Unmarked stands. One link.</span>
            <ArrowRight className="size-3.5 shrink-0" />
          </a>
          <a href="#pricing" className="inline-flex min-h-11 items-center text-xs text-muted hover:text-fg sm:text-sm">
            USD pricing
          </a>
        </div>

        <header className="sticky top-0 z-30 border-b border-border/70 bg-void/75 backdrop-blur-md">
          <div className="relative flex items-center justify-between gap-3 px-4 py-2 sm:px-6">
            <a href="#top" className="inline-flex min-h-11 items-center gap-2 text-fg" id="top">
              <Mark />
              <span className="hidden text-sm font-semibold tracking-widest sm:inline">PINZA</span>
            </a>
            <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center px-3 text-sm text-muted hover:text-fg"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={cn(buttonVariants({ variant: "ghost" }), "hidden sm:inline-flex")}
                onClick={() => openDemo("Counter")}
              >
                Contact us
              </button>
              <a href="#studio" className={buttonVariants({ variant: "primary" })}>
                <span className="sm:hidden">Start</span>
                <span className="hidden sm:inline">Start free</span>
              </a>
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full border border-border text-fg md:hidden"
                aria-expanded={menu}
                aria-label={menu ? "Close menu" : "Open menu"}
                onClick={() => setMenu((value) => !value)}
              >
                {menu ? <X className="size-4" /> : <Menu className="size-4" />}
              </button>
            </div>
          </div>
          {menu ? (
            <div className="border-t border-border px-4 py-2 md:hidden">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex min-h-11 items-center text-base text-fg"
                  onClick={() => setMenu(false)}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                className="flex min-h-11 items-center text-base text-fg"
                onClick={() => openDemo("Counter")}
              >
                Contact us
              </button>
            </div>
          ) : null}
        </header>

        <section className="relative z-10 flex flex-1 flex-col">
          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-14 text-center sm:px-6">
            <p
              className="stagger-item inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 px-3 py-1 text-xs font-medium tracking-wide text-muted"
              style={{ animationDelay: "40ms" }}
            >
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              Harare · Bulawayo · Mutare
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              {["Delivery", "at", "the", "gate."].map((word, index) => (
                <span
                  key={word}
                  className="stagger-item mr-2 inline-block"
                  style={{ animationDelay: `${120 + index * 80}ms` }}
                >
                  {word}
                </span>
              ))}
            </h1>
            <p
              className="stagger-item mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: "460ms" }}
            >
              High-density suburbs rarely have a street number a driver can follow. Pinza turns the
              landmark, the stand, and the gate note into a link that opens the right durawall.
            </p>
            <div
              className="stagger-item mt-8 flex flex-wrap items-center justify-center gap-3"
              style={{ animationDelay: "560ms" }}
            >
              <a href="#studio" className={buttonVariants({ variant: "primary", size: "lg" })}>
                Get started
              </a>
              <button
                type="button"
                className={buttonVariants({ variant: "ghost", size: "lg" })}
                onClick={() => openDemo("Counter")}
              >
                Book a demo
              </button>
            </div>
            <p
              className="stagger-item mt-8 text-xs tracking-wide text-faint sm:text-sm"
              style={{ animationDelay: "680ms" }}
            >
              Pharmacies · Hardware · Grocers · Rank runners · Clinic dispensaries
            </p>
          </div>
          <Constellation />
        </section>
      </div>

      {badLink ? (
        <div className="mx-auto w-full max-w-3xl px-4 pt-10 sm:px-6" role="status">
          <p className="rounded-3xl border border-border bg-elev px-5 py-4 text-sm text-muted">
            That link is damaged. Ask the sender for a fresh one, or open a sample code below.
          </p>
        </div>
      ) : null}

      {incoming ? (
        <div id="driver" className="mx-auto w-full max-w-3xl px-4 pt-10 sm:px-6">
          <DriverCard drop={incoming} onClear={clearLink} />
        </div>
      ) : null}

      <section id="why" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-primary uppercase">Why Pinza</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Street numbers are a public work. A gate note is not.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Grids, tap water, and hospitals take ministries. Last-mile addressing does not. Shops
            already lose fuel on the second loop. They will pay a seat to stop.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {WAYS.map((way, index) => (
            <article
              key={way.title}
              className={cn(
                "rounded-3xl border p-6",
                index === 2 ? "glow-ring border-primary bg-elev" : "border-border bg-elev",
              )}
            >
              <h3 className="text-lg font-semibold">{way.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{way.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto w-full max-w-6xl px-4 pb-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-primary uppercase">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Nothing to install at the gate.
          </h2>
        </div>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.n} className="rounded-3xl border border-border bg-elev p-6">
              <p className="text-sm font-medium tracking-widest text-primary">{step.n}</p>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <Studio />
      <Pricing onDemo={openDemo} />

      <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-elev px-6 py-12 text-center sm:px-10">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Give the next parcel a code.</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
            Free for the household. A monthly seat for the counter that is tired of circling.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#studio" className={buttonVariants({ variant: "primary", size: "lg" })}>
              Get started
            </a>
            <button
              type="button"
              className={buttonVariants({ variant: "ghost", size: "lg" })}
              onClick={() => openDemo("Counter")}
            >
              Book a demo
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Mark className="size-7" />
            <span className="text-sm font-semibold tracking-widest">PINZA</span>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-fg">
                {item.label}
              </a>
            ))}
          </nav>
          <p className="text-sm text-faint">Codes for gates without street numbers.</p>
        </div>
      </footer>

      <DemoDialog open={demoOpen} plan={plan} onOpenChange={setDemoOpen} />
    </div>
  );
}
