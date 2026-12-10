import { z } from "zod";

export type Drop = {
  code: string;
  areaId: string;
  area: string;
  stand: string;
  landmark: string;
  recipient: string;
  note: string;
  createdAt: number;
};

export type Area = {
  id: string;
  city: string;
  name: string;
  prefix: string;
};

export const AREAS: Area[] = [
  { id: "mbr", city: "Harare", name: "Mbare", prefix: "MBR" },
  { id: "hgf", city: "Harare", name: "Highfield", prefix: "HGF" },
  { id: "ctg", city: "Harare", name: "Chitungwiza", prefix: "CTG" },
  { id: "epw", city: "Harare", name: "Epworth", prefix: "EPW" },
  { id: "dzv", city: "Harare", name: "Dzivarasekwa", prefix: "DZV" },
  { id: "mbv", city: "Harare", name: "Mabvuku", prefix: "MBV" },
  { id: "wrp", city: "Harare", name: "Warren Park", prefix: "WRP" },
  { id: "glv", city: "Harare", name: "Glen View", prefix: "GLV" },
  { id: "kwd", city: "Harare", name: "Kuwadzana", prefix: "KWD" },
  { id: "bdr", city: "Harare", name: "Budiriro", prefix: "BDR" },
  { id: "avn", city: "Harare", name: "Avondale", prefix: "AVN" },
  { id: "nkl", city: "Bulawayo", name: "Nkulumane", prefix: "NKL" },
  { id: "mkk", city: "Bulawayo", name: "Makokoba", prefix: "MKK" },
  { id: "pml", city: "Bulawayo", name: "Pumula", prefix: "PML" },
  { id: "dng", city: "Mutare", name: "Dangamvura", prefix: "DNG" },
  { id: "skb", city: "Mutare", name: "Sakubva", prefix: "SKB" },
  { id: "mkb", city: "Gweru", name: "Mkoba", prefix: "MKB" },
  { id: "rur", city: "Other", name: "Growth point / rural", prefix: "RUR" },
];

export const SAMPLES: Drop[] = [
  {
    code: "MBR-7K4Q",
    areaId: "mbr",
    area: "Mbare, Harare",
    stand: "",
    landmark: "Blue metal gate, third house after Mai Rudo's tuckshop on the way to the market.",
    recipient: "Tendai",
    note: "Hoot twice. Do not leave the parcel with the neighbours.",
    createdAt: 0,
  },
  {
    code: "NKL-2P8D",
    areaId: "nkl",
    area: "Nkulumane, Bulawayo",
    stand: "4421",
    landmark: "Stand 4421, green durawall, second gate from the corner bottle store.",
    recipient: "Mrs Ncube",
    note: "Call when you turn at the rank. Afternoon only.",
    createdAt: 0,
  },
  {
    code: "CTG-9H3L",
    areaId: "ctg",
    area: "Chitungwiza",
    stand: "Unit L",
    landmark: "Unit L, white house with a solar panel and a peach tree. No number on the wall.",
    recipient: "Farai",
    note: "The solar panel is the landmark. Gate is on the lane, not the main road.",
    createdAt: 0,
  },
  {
    code: "EPW-4W6N",
    areaId: "epw",
    area: "Epworth, Harare",
    stand: "",
    landmark: "Overspill, just after the borehole, yellow container shop, black gate.",
    recipient: "Mrs Dube",
    note: "If the gate is locked, leave it with Mrs Dube at the container shop.",
    createdAt: 0,
  },
];

export const dropInput = z.object({
  areaId: z.string().min(1, "Choose the area."),
  stand: z.string().trim().max(48, "Keep the stand number short."),
  landmark: z
    .string()
    .trim()
    .min(12, "Describe the gate so a stranger could find it.")
    .max(220, "Keep the landmark under 220 characters."),
  recipient: z.string().trim().min(2, "Who should the driver ask for?").max(60),
  note: z.string().trim().max(180, "Keep the driver note under 180 characters."),
});

export type DropInput = z.infer<typeof dropInput>;

const STORAGE_KEY = "pinza.drops.v1";
const ARRIVED_KEY = "pinza.arrived.v1";
const DEMO_KEY = "pinza.demos.v1";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function isDrop(value: unknown): value is Drop {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.code === "string" &&
    typeof row.area === "string" &&
    typeof row.landmark === "string" &&
    typeof row.recipient === "string"
  );
}

export function areaById(id: string): Area | undefined {
  return AREAS.find((area) => area.id === id);
}

export function makeCode(prefix: string, taken: Set<string>): string {
  let code = "";
  do {
    const bytes = new Uint8Array(4);
    crypto.getRandomValues(bytes);
    let tail = "";
    for (const byte of bytes) tail += ALPHABET[byte % ALPHABET.length];
    code = `${prefix}-${tail}`;
  } while (taken.has(code));
  return code;
}

export function loadDrops(): Drop[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isDrop).map(normalizeDrop);
  } catch {
    return [];
  }
}

function normalizeDrop(drop: Drop): Drop {
  return {
    code: drop.code,
    areaId: drop.areaId ?? "",
    area: drop.area,
    stand: drop.stand ?? "",
    landmark: drop.landmark,
    recipient: drop.recipient,
    note: drop.note ?? "",
    createdAt: drop.createdAt ?? 0,
  };
}

export function saveDrops(drops: Drop[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drops.slice(0, 40)));
}

export function findDrop(code: string, mine: Drop[]): Drop | null {
  const key = code.trim().toUpperCase();
  if (!key) return null;
  return mine.find((drop) => drop.code === key) ?? SAMPLES.find((drop) => drop.code === key) ?? null;
}

export function encodeDrop(drop: Drop): string {
  const json = JSON.stringify({
    c: drop.code,
    a: drop.area,
    i: drop.areaId,
    s: drop.stand,
    l: drop.landmark,
    r: drop.recipient,
    n: drop.note,
  });
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  for (const byte of bytes) bin += String.fromCharCode(byte);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export function decodeDrop(payload: string): Drop | null {
  try {
    const b64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
    const bin = atob(pad);
    const bytes = Uint8Array.from(bin, (char) => char.charCodeAt(0));
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || typeof parsed !== "object") return null;
    const row = parsed as Record<string, unknown>;
    if (typeof row.c !== "string" || typeof row.l !== "string") return null;
    return {
      code: row.c.slice(0, 12).toUpperCase(),
      areaId: typeof row.i === "string" ? row.i.slice(0, 12) : "",
      area: typeof row.a === "string" ? row.a.slice(0, 80) : "",
      stand: typeof row.s === "string" ? row.s.slice(0, 48) : "",
      landmark: row.l.slice(0, 240),
      recipient: typeof row.r === "string" ? row.r.slice(0, 60) : "",
      note: typeof row.n === "string" ? row.n.slice(0, 180) : "",
      createdAt: 0,
    };
  } catch {
    return null;
  }
}

export function shareUrl(drop: Drop): string {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = `drop=${encodeDrop(drop)}`;
  return url.toString();
}

export function readHashDrop(): { status: "none" | "ok" | "bad"; drop: Drop | null } {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash.includes("drop=")) return { status: "none", drop: null };
  const payload = new URLSearchParams(hash).get("drop");
  if (!payload) return { status: "bad", drop: null };
  const drop = decodeDrop(payload);
  return drop ? { status: "ok", drop } : { status: "bad", drop: null };
}

export function loadArrived(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(ARRIVED_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as Record<string, number>;
  } catch {
    return {};
  }
}

export function bumpArrived(code: string): number {
  const map = loadArrived();
  const next = (map[code] ?? 0) + 1;
  map[code] = next;
  localStorage.setItem(ARRIVED_KEY, JSON.stringify(map));
  return next;
}

export type DemoRequest = {
  id: string;
  name: string;
  business: string;
  city: string;
  plan: string;
  moves: string;
  createdAt: number;
};

export function saveDemo(request: DemoRequest) {
  const existing = loadDemos();
  localStorage.setItem(DEMO_KEY, JSON.stringify([request, ...existing].slice(0, 20)));
}

export function loadDemos(): DemoRequest[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DemoRequest[]) : [];
  } catch {
    return [];
  }
}

export function dropsToCsv(drops: Drop[]): string {
  const header = ["code", "area", "stand", "landmark", "recipient", "note"];
  const lines = drops.map((drop) =>
    [drop.code, drop.area, drop.stand, drop.landmark, drop.recipient, drop.note]
      .map((cell) => `"${cell.replaceAll('"', '""')}"`)
      .join(","),
  );
  return [header.join(","), ...lines].join("\n");
}
