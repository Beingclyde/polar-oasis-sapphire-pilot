import { useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { saveDemo } from "@/lib/drops";

const fieldClass =
  "min-h-12 w-full rounded-2xl border border-border bg-surface px-4 text-base text-fg outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40";

const CITIES = ["Harare", "Bulawayo", "Mutare", "Gweru", "Other"];
const MOVES = ["Pharmacy", "Hardware", "Groceries", "Parcels", "Clinic dispensary", "Other"];

export function DemoDialog({
  open,
  plan,
  onOpenChange,
}: {
  open: boolean;
  plan: string;
  onOpenChange: (open: boolean) => void;
}) {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [city, setCity] = useState("Harare");
  const [moves, setMoves] = useState("Pharmacy");
  const [error, setError] = useState("");
  const [ref, setRef] = useState("");

  function reset() {
    setError("");
    setRef("");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2 || business.trim().length < 2) {
      setError("Add your name and the business.");
      return;
    }
    const id = `PZ-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    saveDemo({
      id,
      name: name.trim(),
      business: business.trim(),
      city,
      plan,
      moves,
      createdAt: Date.now(),
    });
    setRef(id);
    setError("");
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) reset();
        onOpenChange(next);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-void/75 backdrop-blur-sm" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[min(100%-2rem,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border bg-elev p-6 text-fg shadow-none">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-xl font-semibold">Book a {plan} demo</Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-relaxed text-muted">
                Fifteen minutes on how a counter would attach a Pinza link to an order. It stays on
                this device. Nothing is emailed.
              </Dialog.Description>
            </div>
            <Dialog.Close className="flex size-11 items-center justify-center rounded-full border border-border text-fg hover:border-line" aria-label="Close">
              <X className="size-4" />
            </Dialog.Close>
          </div>

          {ref ? (
            <div className="mt-6" role="status">
              <p className="text-sm text-muted">Request kept</p>
              <p className="mt-1 text-2xl font-semibold tracking-wide">{ref}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {business} in {city}, {moves.toLowerCase()}, {plan} seat. Create a real gate code
                in the desk while you wait.
              </p>
              <Button className="mt-5" onClick={() => onOpenChange(false)}>
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 grid gap-4" noValidate>
              <label className="grid gap-2 text-sm text-muted">
                Your name
                <input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} />
              </label>
              <label className="grid gap-2 text-sm text-muted">
                Business
                <input
                  className={fieldClass}
                  value={business}
                  onChange={(event) => setBusiness(event.target.value)}
                />
              </label>
              <label className="grid gap-2 text-sm text-muted">
                City
                <select className={fieldClass} value={city} onChange={(event) => setCity(event.target.value)}>
                  {CITIES.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm text-muted">
                What moves
                <select className={fieldClass} value={moves} onChange={(event) => setMoves(event.target.value)}>
                  {MOVES.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              {error ? <p className="text-sm text-primary">{error}</p> : null}
              <Button type="submit" size="lg">
                Save request
              </Button>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
