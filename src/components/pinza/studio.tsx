import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Check, Copy, Download, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  AREAS,
  SAMPLES,
  bumpArrived,
  dropInput,
  dropsToCsv,
  findDrop,
  loadArrived,
  loadDrops,
  makeCode,
  saveDrops,
  shareUrl,
  areaById,
  type Drop,
} from "@/lib/drops";

const fieldClass =
  "min-h-12 w-full rounded-2xl border border-border bg-surface px-4 text-base text-fg outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      className={buttonVariants({ variant: "quiet" })}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          window.setTimeout(() => setDone(false), 1600);
        } catch {
          setDone(false);
        }
      }}
    >
      <span className="relative size-4">
        <Copy
          className={cn(
            "absolute inset-0 size-4 transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
            done ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-none",
          )}
        />
        <Check
          className={cn(
            "absolute inset-0 size-4 transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
            done ? "scale-100 opacity-100 blur-none" : "scale-[0.25] opacity-0 blur-[4px]",
          )}
        />
      </span>
      {done ? "Copied" : label}
    </button>
  );
}

export function DriverCard({
  drop,
  onClear,
}: {
  drop: Drop;
  onClear?: () => void;
}) {
  const [arrived, setArrived] = useState(0);
  const link = useMemo(() => (typeof window === "undefined" ? "" : shareUrl(drop)), [drop]);

  useEffect(() => {
    setArrived(loadArrived()[drop.code] ?? 0);
  }, [drop.code]);

  return (
    <article className="rounded-3xl border border-border bg-bg/80 p-5 sm:p-6">
      <p className="text-xs font-medium tracking-widest text-primary uppercase">Driver card</p>
      <h3 className="mt-2 text-3xl font-semibold tracking-wide">{drop.code}</h3>
      <p className="mt-1 text-sm text-muted">{drop.area}</p>
      {drop.stand ? <p className="mt-3 text-sm text-fg">Stand {drop.stand}</p> : null}
      <p className="mt-3 text-lg leading-snug text-fg">{drop.landmark}</p>
      <p className="mt-3 text-sm text-muted">Ask for {drop.recipient}.</p>
      {drop.note ? <p className="mt-2 text-sm text-fg">{drop.note}</p> : null}
      <label className="mt-5 block text-xs font-medium tracking-wide text-faint uppercase">
        Link for WhatsApp
        <input readOnly value={link} className={cn(fieldClass, "mt-2 text-sm")} />
      </label>
      <div className="mt-4 flex flex-wrap gap-2">
        {link ? <CopyButton value={link} label="Copy link" /> : null}
        <CopyButton value={drop.code} label="Copy code" />
        <Button
          variant="primary"
          onClick={() => setArrived(bumpArrived(drop.code))}
        >
          I've arrived
        </Button>
        {onClear ? (
          <Button variant="ghost" onClick={onClear}>
            Close
          </Button>
        ) : null}
      </div>
      <p className="mt-3 min-h-5 text-sm text-muted" role="status">
        {arrived > 0 ? `Arrived logged · ${arrived} on this device` : "Opens the gate note. Nothing to install."}
      </p>
    </article>
  );
}

export function Studio() {
  const [mine, setMine] = useState<Drop[]>([]);
  const [ready, setReady] = useState(false);
  const [areaId, setAreaId] = useState("mbr");
  const [stand, setStand] = useState("");
  const [landmark, setLandmark] = useState("");
  const [recipient, setRecipient] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<Drop | null>(null);
  const [miss, setMiss] = useState("");

  useEffect(() => {
    setMine(loadDrops());
    setReady(true);
  }, []);

  const cities = useMemo(() => [...new Set(AREAS.map((area) => area.city))], []);

  function persist(next: Drop[]) {
    setMine(next);
    saveDrops(next);
  }

  function create(event: FormEvent) {
    event.preventDefault();
    const parsed = dropInput.safeParse({ areaId, stand, landmark, recipient, note });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    const area = areaById(parsed.data.areaId);
    if (!area) {
      setErrors({ areaId: "Choose the area." });
      return;
    }
    const taken = new Set([...mine, ...SAMPLES].map((drop) => drop.code));
    const drop: Drop = {
      code: makeCode(area.prefix, taken),
      areaId: area.id,
      area: `${area.name}, ${area.city}`,
      stand: parsed.data.stand,
      landmark: parsed.data.landmark,
      recipient: parsed.data.recipient,
      note: parsed.data.note,
      createdAt: Date.now(),
    };
    persist([drop, ...mine]);
    setFound(drop);
    setQuery(drop.code);
    setMiss("");
    setLandmark("");
    setRecipient("");
    setNote("");
    setStand("");
  }

  function lookup(event: FormEvent) {
    event.preventDefault();
    const drop = findDrop(query, mine);
    setFound(drop);
    setMiss(drop ? "" : "No gate under that code. Try a sample, or open the full link.");
  }

  function download() {
    const blob = new Blob([dropsToCsv(mine)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "pinza-gates.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section id="studio" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest text-primary uppercase">The desk</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Mint a code. Hand the driver a link.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted">
          The link carries the landmark, so it opens on any phone. The short code is the label
          you can say aloud. Gates you create here stay on this device.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <form onSubmit={create} className="rounded-3xl border border-border bg-elev p-5 sm:p-6" noValidate>
          <h3 className="text-lg font-semibold">Describe the gate</h3>
          <div className="mt-5 grid gap-4">
            <label className="grid gap-2 text-sm text-muted">
              Area
              <select
                className={fieldClass}
                value={areaId}
                onChange={(event) => setAreaId(event.target.value)}
              >
                {cities.map((city) => (
                  <optgroup key={city} label={city}>
                    {AREAS.filter((area) => area.city === city).map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              {errors.areaId ? <span className="text-primary">{errors.areaId}</span> : null}
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Stand or plot
              <input
                className={fieldClass}
                value={stand}
                maxLength={48}
                placeholder="Optional — 4421, Unit L"
                onChange={(event) => setStand(event.target.value)}
              />
              {errors.stand ? <span className="text-primary">{errors.stand}</span> : null}
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Landmark
              <textarea
                className={cn(fieldClass, "min-h-28 py-3")}
                value={landmark}
                maxLength={220}
                required
                placeholder="Blue gate, third house after the tuckshop"
                onChange={(event) => setLandmark(event.target.value)}
              />
              {errors.landmark ? <span className="text-primary">{errors.landmark}</span> : null}
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Ask for
              <input
                className={fieldClass}
                value={recipient}
                maxLength={60}
                required
                placeholder="Tendai"
                onChange={(event) => setRecipient(event.target.value)}
              />
              {errors.recipient ? <span className="text-primary">{errors.recipient}</span> : null}
            </label>
            <label className="grid gap-2 text-sm text-muted">
              Driver note
              <input
                className={fieldClass}
                value={note}
                maxLength={180}
                placeholder="Hoot twice. Do not leave it next door."
                onChange={(event) => setNote(event.target.value)}
              />
              {errors.note ? <span className="text-primary">{errors.note}</span> : null}
            </label>
            <Button type="submit" size="lg" className="w-full sm:w-auto">
              Create code
            </Button>
          </div>
        </form>

        <div className="grid content-start gap-6">
          <form onSubmit={lookup} className="rounded-3xl border border-border bg-elev p-5 sm:p-6">
            <h3 className="text-lg font-semibold">Open a code</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Samples work on any phone. Your own codes resolve here, and anywhere you send the link.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input
                className={cn(fieldClass, "uppercase tracking-widest")}
                value={query}
                spellCheck={false}
                aria-label="Pinza code"
                placeholder="MBR-7K4Q"
                onChange={(event) => setQuery(event.target.value.toUpperCase())}
              />
              <Button type="submit" className="sm:min-w-28">
                Open
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {SAMPLES.map((sample) => (
                <button
                  key={sample.code}
                  type="button"
                  className="min-h-11 rounded-full border border-border px-3 text-sm text-muted transition-colors duration-150 hover:border-line hover:text-fg"
                  onClick={() => {
                    setQuery(sample.code);
                    setFound(sample);
                    setMiss("");
                  }}
                >
                  {sample.code}
                </button>
              ))}
            </div>
            {miss ? (
              <p className="mt-3 text-sm text-primary" role="status">
                {miss}
              </p>
            ) : null}
          </form>

          {found ? <DriverCard drop={found} onClear={() => setFound(null)} /> : null}
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-border bg-elev p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">Gates on this device</h3>
          <Button variant="quiet" onClick={download} disabled={!ready || mine.length === 0}>
            <Download className="size-4" />
            Export CSV
          </Button>
        </div>
        {mine.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            None yet. Create one, or open MBR-7K4Q to see how a driver reads it.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {mine.map((drop) => (
              <li key={drop.code} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="font-semibold tracking-wide">{drop.code}</p>
                  <p className="mt-1 max-w-xl text-sm text-muted">{drop.landmark}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="quiet"
                    onClick={() => {
                      setFound(drop);
                      setQuery(drop.code);
                      setMiss("");
                    }}
                  >
                    Open
                  </Button>
                  <Button
                    variant="ghost"
                    aria-label={`Remove ${drop.code}`}
                    onClick={() => persist(mine.filter((item) => item.code !== drop.code))}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
