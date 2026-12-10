import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as Pill, c as House, d as Check, f as Bus, i as Store, l as Download, m as ArrowRight, o as Package, p as Building2, r as Trash2, s as Menu, t as X, u as Copy } from "../_libs/lucide-react.mjs";
import { i as string, r as object } from "../_libs/zod.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider } from "../_libs/@radix-ui/react-slider+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CmDZ2AJv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		"aria-hidden": true,
		className: cn("size-8", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			className: "fill-current",
			d: "M5.2 26.5V11.4L16 3.2l10.8 8.2v15.1h-6.1V16.8h-9.4v9.7H5.2z"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			className: "fill-primary",
			d: "M13.2 16.8h5.6V26.5h-5.6z"
		})]
	});
}
var CENTER = {
	x: 50,
	y: 46
};
var NODES = [
	{
		id: "shop",
		label: "Shop",
		x: 16,
		y: 22,
		icon: Store,
		blurb: "Hardware and grocers put one link on the order. The driver stops circling the suburb."
	},
	{
		id: "rank",
		label: "Rank",
		x: 84,
		y: 18,
		icon: Bus,
		blurb: "Kombi parcels leave the rank with a link, not a voice note that dies when the airtime does."
	},
	{
		id: "gate",
		label: "Gate",
		x: 14,
		y: 62,
		icon: House,
		blurb: "The resident describes the gate once. Blue metal, third house, hoot twice."
	},
	{
		id: "pharmacy",
		label: "Pharmacy",
		x: 86,
		y: 58,
		icon: Pill,
		blurb: "A cold-chain drop that cannot do a second lap around Epworth still finds the durawall."
	},
	{
		id: "parcel",
		label: "Parcel",
		x: 32,
		y: 78,
		icon: Package,
		blurb: "Bus-rank runners share the same drop. Nobody retypes the landmark."
	},
	{
		id: "desk",
		label: "Desk",
		x: 68,
		y: 78,
		icon: Building2,
		blurb: "A courier desk keeps every gate its riders already opened. No new radios."
	}
];
var REST = "A short code between the person who knows the gate and the person holding the parcel.";
function CoreMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("core flex flex-col items-center justify-center rounded-full border border-line bg-bg text-fg", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-medium tracking-widest text-primary",
			children: "PIN"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-semibold tracking-wide",
			children: "ZA"
		})]
	});
}
function Constellation() {
	const [active, setActive] = (0, import_react.useState)(null);
	const current = NODES.find((node) => node.id === active);
	const blurb = current ? current.blurb : REST;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto w-full max-w-5xl px-4 pb-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreMark, { className: "mx-auto size-20" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 grid grid-cols-3 gap-3",
					children: NODES.map((node) => {
						const Icon = node.icon;
						const on = active === node.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": on,
							onClick: () => setActive(on ? null : node.id),
							className: cn("flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border bg-elev text-fg transition-[scale,border-color,color] duration-150 ease-out active:scale-[0.96]", on ? "border-primary text-primary" : "border-border"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-5",
								strokeWidth: 1.75
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium",
								children: node.label
							})]
						}, node.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto hidden h-80 w-full max-w-4xl md:block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 100 100",
						preserveAspectRatio: "none",
						className: "absolute inset-0 h-full w-full",
						"aria-hidden": true,
						children: NODES.map((node) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: CENTER.x,
							y1: CENTER.y,
							x2: node.x,
							y2: node.y,
							className: "trace-base"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: CENTER.x,
							y1: CENTER.y,
							x2: node.x,
							y2: node.y,
							className: cn("trace", active === node.id && "trace-hot")
						})] }, node.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActive(null),
						className: "absolute z-10 -translate-x-1/2 -translate-y-1/2",
						style: {
							left: `${CENTER.x}%`,
							top: `${CENTER.y}%`
						},
						"aria-label": "Show every lane",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreMark, { className: "size-20" })
					}),
					NODES.map((node) => {
						const Icon = node.icon;
						const on = active === node.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": on,
							onClick: () => setActive(on ? null : node.id),
							className: "absolute z-10 -translate-x-1/2 -translate-y-1/2",
							style: {
								left: `${node.x}%`,
								top: `${node.y}%`
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("flex size-14 items-center justify-center rounded-2xl border bg-elev/90 text-fg backdrop-blur-sm transition-[scale,border-color,color] duration-150 ease-out hover:scale-105 active:scale-[0.96]", on ? "border-primary text-primary" : "border-border hover:border-line"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-5",
									strokeWidth: 1.75
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute top-full left-1/2 mt-1.5 -translate-x-1/2 text-xs font-medium tracking-wide whitespace-nowrap text-muted",
								children: node.label
							})]
						}, node.id);
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-4 min-h-12 max-w-xl text-center text-sm leading-relaxed text-muted md:text-base",
				children: blurb
			})
		]
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-full px-5 font-medium transition-[scale,background-color,border-color,color,box-shadow] duration-150 ease-out active:scale-[0.96] disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-void", {
	variants: {
		variant: {
			primary: "bg-primary text-primary-ink hover:bg-primary/90 min-h-11",
			ghost: "border border-fg/25 bg-transparent text-fg hover:border-fg/55 hover:bg-fg/5 min-h-11",
			quiet: "border border-border bg-surface text-fg hover:border-line min-h-11"
		},
		size: {
			md: "text-sm",
			lg: "min-h-12 px-6 text-base"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
var AREAS = [
	{
		id: "mbr",
		city: "Harare",
		name: "Mbare",
		prefix: "MBR"
	},
	{
		id: "hgf",
		city: "Harare",
		name: "Highfield",
		prefix: "HGF"
	},
	{
		id: "ctg",
		city: "Harare",
		name: "Chitungwiza",
		prefix: "CTG"
	},
	{
		id: "epw",
		city: "Harare",
		name: "Epworth",
		prefix: "EPW"
	},
	{
		id: "dzv",
		city: "Harare",
		name: "Dzivarasekwa",
		prefix: "DZV"
	},
	{
		id: "mbv",
		city: "Harare",
		name: "Mabvuku",
		prefix: "MBV"
	},
	{
		id: "wrp",
		city: "Harare",
		name: "Warren Park",
		prefix: "WRP"
	},
	{
		id: "glv",
		city: "Harare",
		name: "Glen View",
		prefix: "GLV"
	},
	{
		id: "kwd",
		city: "Harare",
		name: "Kuwadzana",
		prefix: "KWD"
	},
	{
		id: "bdr",
		city: "Harare",
		name: "Budiriro",
		prefix: "BDR"
	},
	{
		id: "avn",
		city: "Harare",
		name: "Avondale",
		prefix: "AVN"
	},
	{
		id: "nkl",
		city: "Bulawayo",
		name: "Nkulumane",
		prefix: "NKL"
	},
	{
		id: "mkk",
		city: "Bulawayo",
		name: "Makokoba",
		prefix: "MKK"
	},
	{
		id: "pml",
		city: "Bulawayo",
		name: "Pumula",
		prefix: "PML"
	},
	{
		id: "dng",
		city: "Mutare",
		name: "Dangamvura",
		prefix: "DNG"
	},
	{
		id: "skb",
		city: "Mutare",
		name: "Sakubva",
		prefix: "SKB"
	},
	{
		id: "mkb",
		city: "Gweru",
		name: "Mkoba",
		prefix: "MKB"
	},
	{
		id: "rur",
		city: "Other",
		name: "Growth point / rural",
		prefix: "RUR"
	}
];
var SAMPLES = [
	{
		code: "MBR-7K4Q",
		areaId: "mbr",
		area: "Mbare, Harare",
		stand: "",
		landmark: "Blue metal gate, third house after Mai Rudo's tuckshop on the way to the market.",
		recipient: "Tendai",
		note: "Hoot twice. Do not leave the parcel with the neighbours.",
		createdAt: 0
	},
	{
		code: "NKL-2P8D",
		areaId: "nkl",
		area: "Nkulumane, Bulawayo",
		stand: "4421",
		landmark: "Stand 4421, green durawall, second gate from the corner bottle store.",
		recipient: "Mrs Ncube",
		note: "Call when you turn at the rank. Afternoon only.",
		createdAt: 0
	},
	{
		code: "CTG-9H3L",
		areaId: "ctg",
		area: "Chitungwiza",
		stand: "Unit L",
		landmark: "Unit L, white house with a solar panel and a peach tree. No number on the wall.",
		recipient: "Farai",
		note: "The solar panel is the landmark. Gate is on the lane, not the main road.",
		createdAt: 0
	},
	{
		code: "EPW-4W6N",
		areaId: "epw",
		area: "Epworth, Harare",
		stand: "",
		landmark: "Overspill, just after the borehole, yellow container shop, black gate.",
		recipient: "Mrs Dube",
		note: "If the gate is locked, leave it with Mrs Dube at the container shop.",
		createdAt: 0
	}
];
var dropInput = object({
	areaId: string().min(1, "Choose the area."),
	stand: string().trim().max(48, "Keep the stand number short."),
	landmark: string().trim().min(12, "Describe the gate so a stranger could find it.").max(220, "Keep the landmark under 220 characters."),
	recipient: string().trim().min(2, "Who should the driver ask for?").max(60),
	note: string().trim().max(180, "Keep the driver note under 180 characters.")
});
var STORAGE_KEY = "pinza.drops.v1";
var ARRIVED_KEY = "pinza.arrived.v1";
var DEMO_KEY = "pinza.demos.v1";
var ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function isDrop(value) {
	if (!value || typeof value !== "object") return false;
	const row = value;
	return typeof row.code === "string" && typeof row.area === "string" && typeof row.landmark === "string" && typeof row.recipient === "string";
}
function areaById(id) {
	return AREAS.find((area) => area.id === id);
}
function makeCode(prefix, taken) {
	let code = "";
	do {
		const bytes = /* @__PURE__ */ new Uint8Array(4);
		crypto.getRandomValues(bytes);
		let tail = "";
		for (const byte of bytes) tail += ALPHABET[byte % 32];
		code = `${prefix}-${tail}`;
	} while (taken.has(code));
	return code;
}
function loadDrops() {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter(isDrop).map(normalizeDrop);
	} catch {
		return [];
	}
}
function normalizeDrop(drop) {
	return {
		code: drop.code,
		areaId: drop.areaId ?? "",
		area: drop.area,
		stand: drop.stand ?? "",
		landmark: drop.landmark,
		recipient: drop.recipient,
		note: drop.note ?? "",
		createdAt: drop.createdAt ?? 0
	};
}
function saveDrops(drops) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(drops.slice(0, 40)));
}
function findDrop(code, mine) {
	const key = code.trim().toUpperCase();
	if (!key) return null;
	return mine.find((drop) => drop.code === key) ?? SAMPLES.find((drop) => drop.code === key) ?? null;
}
function encodeDrop(drop) {
	const json = JSON.stringify({
		c: drop.code,
		a: drop.area,
		i: drop.areaId,
		s: drop.stand,
		l: drop.landmark,
		r: drop.recipient,
		n: drop.note
	});
	const bytes = new TextEncoder().encode(json);
	let bin = "";
	for (const byte of bytes) bin += String.fromCharCode(byte);
	return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function decodeDrop(payload) {
	try {
		const b64 = payload.replace(/-/g, "+").replace(/_/g, "/");
		const pad = b64 + "=".repeat((4 - b64.length % 4) % 4);
		const bin = atob(pad);
		const bytes = Uint8Array.from(bin, (char) => char.charCodeAt(0));
		const parsed = JSON.parse(new TextDecoder().decode(bytes));
		if (!parsed || typeof parsed !== "object") return null;
		const row = parsed;
		if (typeof row.c !== "string" || typeof row.l !== "string") return null;
		return {
			code: row.c.slice(0, 12).toUpperCase(),
			areaId: typeof row.i === "string" ? row.i.slice(0, 12) : "",
			area: typeof row.a === "string" ? row.a.slice(0, 80) : "",
			stand: typeof row.s === "string" ? row.s.slice(0, 48) : "",
			landmark: row.l.slice(0, 240),
			recipient: typeof row.r === "string" ? row.r.slice(0, 60) : "",
			note: typeof row.n === "string" ? row.n.slice(0, 180) : "",
			createdAt: 0
		};
	} catch {
		return null;
	}
}
function shareUrl(drop) {
	const url = new URL(window.location.href);
	url.search = "";
	url.hash = `drop=${encodeDrop(drop)}`;
	return url.toString();
}
function readHashDrop() {
	const hash = window.location.hash.replace(/^#/, "");
	if (!hash.includes("drop=")) return {
		status: "none",
		drop: null
	};
	const payload = new URLSearchParams(hash).get("drop");
	if (!payload) return {
		status: "bad",
		drop: null
	};
	const drop = decodeDrop(payload);
	return drop ? {
		status: "ok",
		drop
	} : {
		status: "bad",
		drop: null
	};
}
function loadArrived() {
	if (typeof window === "undefined") return {};
	try {
		const raw = localStorage.getItem(ARRIVED_KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return {};
		return parsed;
	} catch {
		return {};
	}
}
function bumpArrived(code) {
	const map = loadArrived();
	const next = (map[code] ?? 0) + 1;
	map[code] = next;
	localStorage.setItem(ARRIVED_KEY, JSON.stringify(map));
	return next;
}
function saveDemo(request) {
	const existing = loadDemos();
	localStorage.setItem(DEMO_KEY, JSON.stringify([request, ...existing].slice(0, 20)));
}
function loadDemos() {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(DEMO_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function dropsToCsv(drops) {
	const header = [
		"code",
		"area",
		"stand",
		"landmark",
		"recipient",
		"note"
	];
	const lines = drops.map((drop) => [
		drop.code,
		drop.area,
		drop.stand,
		drop.landmark,
		drop.recipient,
		drop.note
	].map((cell) => `"${cell.replaceAll("\"", "\"\"")}"`).join(","));
	return [header.join(","), ...lines].join("\n");
}
var fieldClass$1 = "min-h-12 w-full rounded-2xl border border-border bg-surface px-4 text-base text-fg outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40";
function CopyButton({ value, label }) {
	const [done, setDone] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: buttonVariants({ variant: "quiet" }),
		onClick: async () => {
			try {
				await navigator.clipboard.writeText(value);
				setDone(true);
				window.setTimeout(() => setDone(false), 1600);
			} catch {
				setDone(false);
			}
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "relative size-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: cn("absolute inset-0 size-4 transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)]", done ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-none") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: cn("absolute inset-0 size-4 transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)]", done ? "scale-100 opacity-100 blur-none" : "scale-[0.25] opacity-0 blur-[4px]") })]
		}), done ? "Copied" : label]
	});
}
function DriverCard({ drop, onClear }) {
	const [arrived, setArrived] = (0, import_react.useState)(0);
	const link = (0, import_react.useMemo)(() => typeof window === "undefined" ? "" : shareUrl(drop), [drop]);
	(0, import_react.useEffect)(() => {
		setArrived(loadArrived()[drop.code] ?? 0);
	}, [drop.code]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-3xl border border-border bg-bg/80 p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-widest text-primary uppercase",
				children: "Driver card"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-2 text-3xl font-semibold tracking-wide",
				children: drop.code
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: drop.area
			}),
			drop.stand ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-fg",
				children: ["Stand ", drop.stand]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-lg leading-snug text-fg",
				children: drop.landmark
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted",
				children: [
					"Ask for ",
					drop.recipient,
					"."
				]
			}),
			drop.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-fg",
				children: drop.note
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-5 block text-xs font-medium tracking-wide text-faint uppercase",
				children: ["Link for WhatsApp", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					readOnly: true,
					value: link,
					className: cn(fieldClass$1, "mt-2 text-sm")
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [
					link ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
						value: link,
						label: "Copy link"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
						value: drop.code,
						label: "Copy code"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "primary",
						onClick: () => setArrived(bumpArrived(drop.code)),
						children: "I've arrived"
					}),
					onClear ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: onClear,
						children: "Close"
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 min-h-5 text-sm text-muted",
				role: "status",
				children: arrived > 0 ? `Arrived logged · ${arrived} on this device` : "Opens the gate note. Nothing to install."
			})
		]
	});
}
function Studio() {
	const [mine, setMine] = (0, import_react.useState)([]);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [areaId, setAreaId] = (0, import_react.useState)("mbr");
	const [stand, setStand] = (0, import_react.useState)("");
	const [landmark, setLandmark] = (0, import_react.useState)("");
	const [recipient, setRecipient] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [errors, setErrors] = (0, import_react.useState)({});
	const [query, setQuery] = (0, import_react.useState)("");
	const [found, setFound] = (0, import_react.useState)(null);
	const [miss, setMiss] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setMine(loadDrops());
		setReady(true);
	}, []);
	const cities = (0, import_react.useMemo)(() => [...new Set(AREAS.map((area) => area.city))], []);
	function persist(next) {
		setMine(next);
		saveDrops(next);
	}
	function create(event) {
		event.preventDefault();
		const parsed = dropInput.safeParse({
			areaId,
			stand,
			landmark,
			recipient,
			note
		});
		if (!parsed.success) {
			const next = {};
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
		const drop = {
			code: makeCode(area.prefix, taken),
			areaId: area.id,
			area: `${area.name}, ${area.city}`,
			stand: parsed.data.stand,
			landmark: parsed.data.landmark,
			recipient: parsed.data.recipient,
			note: parsed.data.note,
			createdAt: Date.now()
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
	function lookup(event) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "studio",
		className: "mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:py-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-primary uppercase",
						children: "The desk"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-3xl font-semibold tracking-tight sm:text-4xl",
						children: "Mint a code. Hand the driver a link."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base leading-relaxed text-muted",
						children: "The link carries the landmark, so it opens on any phone. The short code is the label you can say aloud. Gates you create here stay on this device."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: create,
					className: "rounded-3xl border border-border bg-elev p-5 sm:p-6",
					noValidate: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-semibold",
						children: "Describe the gate"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "grid gap-2 text-sm text-muted",
								children: [
									"Area",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										className: fieldClass$1,
										value: areaId,
										onChange: (event) => setAreaId(event.target.value),
										children: cities.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
											label: city,
											children: AREAS.filter((area) => area.city === city).map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: area.id,
												children: area.name
											}, area.id))
										}, city))
									}),
									errors.areaId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary",
										children: errors.areaId
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "grid gap-2 text-sm text-muted",
								children: [
									"Stand or plot",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass$1,
										value: stand,
										maxLength: 48,
										placeholder: "Optional — 4421, Unit L",
										onChange: (event) => setStand(event.target.value)
									}),
									errors.stand ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary",
										children: errors.stand
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "grid gap-2 text-sm text-muted",
								children: [
									"Landmark",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										className: cn(fieldClass$1, "min-h-28 py-3"),
										value: landmark,
										maxLength: 220,
										required: true,
										placeholder: "Blue gate, third house after the tuckshop",
										onChange: (event) => setLandmark(event.target.value)
									}),
									errors.landmark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary",
										children: errors.landmark
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "grid gap-2 text-sm text-muted",
								children: [
									"Ask for",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass$1,
										value: recipient,
										maxLength: 60,
										required: true,
										placeholder: "Tendai",
										onChange: (event) => setRecipient(event.target.value)
									}),
									errors.recipient ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary",
										children: errors.recipient
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "grid gap-2 text-sm text-muted",
								children: [
									"Driver note",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass$1,
										value: note,
										maxLength: 180,
										placeholder: "Hoot twice. Do not leave it next door.",
										onChange: (event) => setNote(event.target.value)
									}),
									errors.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary",
										children: errors.note
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								size: "lg",
								className: "w-full sm:w-auto",
								children: "Create code"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid content-start gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: lookup,
						className: "rounded-3xl border border-border bg-elev p-5 sm:p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-semibold",
								children: "Open a code"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted",
								children: "Samples work on any phone. Your own codes resolve here, and anywhere you send the link."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-col gap-2 sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: cn(fieldClass$1, "uppercase tracking-widest"),
									value: query,
									spellCheck: false,
									"aria-label": "Pinza code",
									placeholder: "MBR-7K4Q",
									onChange: (event) => setQuery(event.target.value.toUpperCase())
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									className: "sm:min-w-28",
									children: "Open"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: SAMPLES.map((sample) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 rounded-full border border-border px-3 text-sm text-muted transition-colors duration-150 hover:border-line hover:text-fg",
									onClick: () => {
										setQuery(sample.code);
										setFound(sample);
										setMiss("");
									},
									children: sample.code
								}, sample.code))
							}),
							miss ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-primary",
								role: "status",
								children: miss
							}) : null
						]
					}), found ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriverCard, {
						drop: found,
						onClear: () => setFound(null)
					}) : null]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-3xl border border-border bg-elev p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-semibold",
						children: "Gates on this device"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "quiet",
						onClick: download,
						disabled: !ready || mine.length === 0,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "Export CSV"]
					})]
				}), mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: "None yet. Create one, or open MBR-7K4Q to see how a driver reads it."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 divide-y divide-border",
					children: mine.map((drop) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center justify-between gap-3 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold tracking-wide",
							children: drop.code
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 max-w-xl text-sm text-muted",
							children: drop.landmark
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "quiet",
								onClick: () => {
									setFound(drop);
									setQuery(drop.code);
									setMiss("");
								},
								children: "Open"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								"aria-label": `Remove ${drop.code}`,
								onClick: () => persist(mine.filter((item) => item.code !== drop.code)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})]
						})]
					}, drop.code))
				})]
			})
		]
	});
}
var PLANS = [
	{
		id: "Gate",
		price: 0,
		kicker: "Residents",
		blurb: "The person at the gate never pays.",
		points: [
			"Unlimited personal codes",
			"A link the driver can open",
			"No app and no account"
		],
		cta: "Create a code",
		demo: false,
		featured: false
	},
	{
		id: "Runner",
		price: 18,
		kicker: "Rank parcels",
		blurb: "One rider and a notebook of regulars.",
		points: [
			"5 people on one seat",
			"Repeat gates stay listed",
			"Arrived log"
		],
		cta: "Book a seat",
		demo: true,
		featured: false
	},
	{
		id: "Counter",
		price: 39,
		kicker: "Shops",
		blurb: "Pharmacies, hardware, grocers. The seat that pays for itself.",
		points: [
			"A link on every order",
			"15 seats",
			"CSV of your gates"
		],
		cta: "Book a demo",
		demo: true,
		featured: true
	},
	{
		id: "Desk",
		price: 89,
		kicker: "Courier desks",
		blurb: "When more than one rider needs the same list.",
		points: [
			"50 seats",
			"Prefixes for your lanes",
			"Export every drop"
		],
		cta: "Talk to us",
		demo: true,
		featured: false
	}
];
function money(value) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		maximumFractionDigits: 0
	}).format(value);
}
function Range({ label, value, min, max, step, display, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "grid gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-baseline justify-between gap-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold text-fg",
				children: display
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider, {
			value: [value],
			min,
			max,
			step,
			onValueChange: (next) => onChange(next[0] ?? min),
			className: "relative flex min-h-11 w-full touch-none items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
				className: "relative h-1 grow rounded-full bg-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full rounded-full bg-primary" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, {
				"aria-label": label,
				className: "relative block size-11 rounded-full bg-transparent before:absolute before:top-1/2 before:left-1/2 before:size-5 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:border-2 before:border-primary before:bg-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
			})]
		})]
	});
}
function Pricing({ onDemo }) {
	const [annual, setAnnual] = (0, import_react.useState)(false);
	const [drops, setDrops] = (0, import_react.useState)(80);
	const [miss, setMiss] = (0, import_react.useState)(25);
	const [cost, setCost] = (0, import_react.useState)(4);
	const failed = drops * 4.3 * (miss / 100);
	const waste = failed * cost;
	const seat = annual ? 33 : 39;
	const kept = Math.max(0, waste - seat);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "pricing",
		className: "mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:py-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-primary uppercase",
						children: "Pricing"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-3xl font-semibold tracking-tight sm:text-4xl",
						children: "Charge the counter, not the gate."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base leading-relaxed text-muted",
						children: "Residents stay free. The shop that already pays for a second trip is the customer. Prices in US dollars. Two months free on a yearly seat."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "switch",
					"aria-checked": annual,
					onClick: () => setAnnual((value) => !value),
					className: cn("relative h-8 w-14 rounded-full border transition-colors duration-150", annual ? "border-primary bg-primary" : "border-border bg-surface"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("absolute top-0.5 left-0.5 size-6 rounded-full transition-transform duration-150", annual ? "translate-x-7 bg-primary-ink" : "translate-x-0 bg-fg") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Bill yearly"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted",
					children: annual ? "Yearly" : "Monthly"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-8 rounded-3xl border border-border bg-elev p-5 sm:p-8 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-semibold",
							children: "Your numbers, not ours"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: "An example miss rate for a busy counter. Slide it until it looks like your week."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Range, {
							label: "Drops a week",
							value: drops,
							min: 10,
							max: 300,
							step: 5,
							display: String(drops),
							onChange: setDrops
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Range, {
							label: "Missed the first time",
							value: miss,
							min: 5,
							max: 60,
							step: 1,
							display: `${miss}%`,
							onChange: setMiss
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Range, {
							label: "Cost of a wasted trip",
							value: cost,
							min: 1,
							max: 15,
							step: 1,
							display: money(cost),
							onChange: setCost
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-center rounded-3xl border border-border bg-bg p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Wasted on second trips, per month"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-5xl font-semibold tracking-tight",
							children: money(waste)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 h-2 overflow-hidden rounded-full bg-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full bg-primary transition-[width] duration-150",
								style: { width: `${Math.min(100, seat / Math.max(waste, seat) * 100)}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm text-muted",
							children: [
								"Orange bar is a Counter seat at ",
								money(seat),
								" a month, against that waste."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-base text-fg",
							children: [
								"This example keeps ",
								money(kept),
								" after the seat. About ",
								Math.max(1, Math.round(failed)),
								" ",
								"missed drops a month at these settings."
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4",
				children: PLANS.map((plan) => {
					const price = plan.price === 0 ? 0 : annual ? Math.round(plan.price * 10 / 12) : plan.price;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: cn("flex flex-col rounded-3xl border bg-elev p-5", plan.featured ? "glow-ring border-primary" : "border-border"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium tracking-widest text-primary uppercase",
								children: plan.kicker
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 text-xl font-semibold",
								children: plan.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-3xl font-semibold tracking-tight",
								children: [money(price), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base font-medium text-muted",
									children: " /mo"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 min-h-12 text-sm leading-relaxed text-muted",
								children: plan.blurb
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 grid flex-1 gap-2 text-sm text-fg",
								children: plan.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-2 size-1.5 shrink-0 rounded-full bg-primary",
										"aria-hidden": true
									}), point]
								}, point))
							}),
							plan.demo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "mt-6 w-full",
								variant: plan.featured ? "primary" : "ghost",
								onClick: () => onDemo(plan.id),
								children: plan.cta
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#studio",
								className: cn(buttonVariants({ variant: "ghost" }), "mt-6 w-full"),
								children: plan.cta
							})
						]
					}, plan.id);
				})
			})
		]
	});
}
var fieldClass = "min-h-12 w-full rounded-2xl border border-border bg-surface px-4 text-base text-fg outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40";
var CITIES = [
	"Harare",
	"Bulawayo",
	"Mutare",
	"Gweru",
	"Other"
];
var MOVES = [
	"Pharmacy",
	"Hardware",
	"Groceries",
	"Parcels",
	"Clinic dispensary",
	"Other"
];
function DemoDialog({ open, plan, onOpenChange }) {
	const [name, setName] = (0, import_react.useState)("");
	const [business, setBusiness] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("Harare");
	const [moves, setMoves] = (0, import_react.useState)("Pharmacy");
	const [error, setError] = (0, import_react.useState)("");
	const [ref, setRef] = (0, import_react.useState)("");
	function reset() {
		setError("");
		setRef("");
	}
	function submit(event) {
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
			createdAt: Date.now()
		});
		setRef(id);
		setError("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (next) => {
			if (!next) reset();
			onOpenChange(next);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-void/75 backdrop-blur-sm" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "fixed top-1/2 left-1/2 z-50 w-[min(100%-2rem,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border bg-elev p-6 text-fg shadow-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "text-xl font-semibold",
					children: [
						"Book a ",
						plan,
						" demo"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: "Fifteen minutes on how a counter would attach a Pinza link to an order. It stays on this device. Nothing is emailed."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					className: "flex size-11 items-center justify-center rounded-full border border-border text-fg hover:border-line",
					"aria-label": "Close",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}), ref ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				role: "status",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Request kept"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-2xl font-semibold tracking-wide",
						children: ref
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: [
							business,
							" in ",
							city,
							", ",
							moves.toLowerCase(),
							", ",
							plan,
							" seat. Create a real gate code in the desk while you wait."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-5",
						onClick: () => onOpenChange(false),
						children: "Done"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "mt-6 grid gap-4",
				noValidate: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-2 text-sm text-muted",
						children: ["Your name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: name,
							onChange: (event) => setName(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-2 text-sm text-muted",
						children: ["Business", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							value: business,
							onChange: (event) => setBusiness(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-2 text-sm text-muted",
						children: ["City", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: fieldClass,
							value: city,
							onChange: (event) => setCity(event.target.value),
							children: CITIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-2 text-sm text-muted",
						children: ["What moves", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: fieldClass,
							value: moves,
							onChange: (event) => setMoves(event.target.value),
							children: MOVES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))
						})]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-primary",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						size: "lg",
						children: "Save request"
					})
				]
			})]
		})] })
	});
}
var NAV = [
	{
		href: "#why",
		label: "Why Pinza"
	},
	{
		href: "#how",
		label: "How it works"
	},
	{
		href: "#studio",
		label: "Product"
	},
	{
		href: "#pricing",
		label: "Pricing"
	}
];
var WAYS = [
	{
		title: "Voice note",
		body: "The landmark lives in a WhatsApp audio the driver cannot replay once the airtime is gone."
	},
	{
		title: "A map pin",
		body: "The pin lands on the road, or the wrong stand. It never says hoot twice or ask for Tendai."
	},
	{
		title: "A Pinza link",
		body: "Gate, stand, and note travel with the parcel. The driver opens them before leaving the rank."
	}
];
var STEPS = [
	{
		n: "01",
		title: "Describe the gate once",
		body: "Landmark, stand if there is one, and what the driver should do. A sentence is enough."
	},
	{
		n: "02",
		title: "Mint the code",
		body: "Pinza makes a short label and a link. The link holds the note, so no directory of homes sits on a server."
	},
	{
		n: "03",
		title: "The driver opens it",
		body: "Any phone, no install. They mark arrived. You stop paying for the second loop around the suburb."
	}
];
function HomePage() {
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [demoOpen, setDemoOpen] = (0, import_react.useState)(false);
	const [plan, setPlan] = (0, import_react.useState)("Counter");
	const [incoming, setIncoming] = (0, import_react.useState)(null);
	const [badLink, setBadLink] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const read = () => {
			const next = readHashDrop();
			setIncoming(next.drop);
			setBadLink(next.status === "bad");
		};
		read();
		window.addEventListener("hashchange", read);
		return () => window.removeEventListener("hashchange", read);
	}, []);
	function openDemo(next) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen bg-void text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "vignette",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip",
				href: "#studio",
				children: "Skip to the code desk"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex min-h-screen flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute inset-0 overflow-hidden",
						"aria-hidden": true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "beam absolute -top-10 right-0 h-[78%] w-[62%]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "floor absolute inset-x-0 bottom-0 h-3/5" }),
							[
								18,
								36,
								62,
								78
							].map((left, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "streak absolute bottom-0 h-2/5",
								style: {
									left: `${left}%`,
									animationDelay: `${index * .7}s`
								}
							}, left))
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 flex items-center justify-between gap-3 border-b border-border/80 px-4 sm:px-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#why",
							className: "inline-flex min-h-11 items-center gap-2 text-xs text-muted hover:text-fg sm:text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Unmarked stands are why the driver calls three times."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sm:hidden",
									children: "Unmarked stands. One link."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3.5 shrink-0" })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#pricing",
							className: "inline-flex min-h-11 items-center text-xs text-muted hover:text-fg sm:text-sm",
							children: "USD pricing"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "sticky top-0 z-30 border-b border-border/70 bg-void/75 backdrop-blur-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center justify-between gap-3 px-4 py-2 sm:px-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#top",
									className: "inline-flex min-h-11 items-center gap-2 text-fg",
									id: "top",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden text-sm font-semibold tracking-widest sm:inline",
										children: "PINZA"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
									className: "absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex",
									children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: item.href,
										className: "inline-flex min-h-11 items-center px-3 text-sm text-muted hover:text-fg",
										children: item.label
									}, item.href))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: cn(buttonVariants({ variant: "ghost" }), "hidden sm:inline-flex"),
											onClick: () => openDemo("Counter"),
											children: "Contact us"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#studio",
											className: buttonVariants({ variant: "primary" }),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sm:hidden",
												children: "Start"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden sm:inline",
												children: "Start free"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "inline-flex size-11 items-center justify-center rounded-full border border-border text-fg md:hidden",
											"aria-expanded": menu,
											"aria-label": menu ? "Close menu" : "Open menu",
											onClick: () => setMenu((value) => !value),
											children: menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-4" })
										})
									]
								})
							]
						}), menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border px-4 py-2 md:hidden",
							children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.href,
								className: "flex min-h-11 items-center text-base text-fg",
								onClick: () => setMenu(false),
								children: item.label
							}, item.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "flex min-h-11 items-center text-base text-fg",
								onClick: () => openDemo("Counter"),
								children: "Contact us"
							})]
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative z-10 flex flex-1 flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-14 text-center sm:px-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "stagger-item inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 px-3 py-1 text-xs font-medium tracking-wide text-muted",
									style: { animationDelay: "40ms" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "size-1.5 rounded-full bg-primary",
										"aria-hidden": true
									}), "Harare · Bulawayo · Mutare"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl",
									children: [
										"Delivery",
										"at",
										"the",
										"gate."
									].map((word, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "stagger-item mr-2 inline-block",
										style: { animationDelay: `${120 + index * 80}ms` },
										children: word
									}, word))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "stagger-item mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg",
									style: { animationDelay: "460ms" },
									children: "High-density suburbs rarely have a street number a driver can follow. Pinza turns the landmark, the stand, and the gate note into a link that opens the right durawall."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "stagger-item mt-8 flex flex-wrap items-center justify-center gap-3",
									style: { animationDelay: "560ms" },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#studio",
										className: buttonVariants({
											variant: "primary",
											size: "lg"
										}),
										children: "Get started"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: buttonVariants({
											variant: "ghost",
											size: "lg"
										}),
										onClick: () => openDemo("Counter"),
										children: "Book a demo"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "stagger-item mt-8 text-xs tracking-wide text-faint sm:text-sm",
									style: { animationDelay: "680ms" },
									children: "Pharmacies · Hardware · Grocers · Rank runners · Clinic dispensaries"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Constellation, {})]
					})
				]
			}),
			badLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto w-full max-w-3xl px-4 pt-10 sm:px-6",
				role: "status",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-3xl border border-border bg-elev px-5 py-4 text-sm text-muted",
					children: "That link is damaged. Ask the sender for a fresh one, or open a sample code below."
				})
			}) : null,
			incoming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "driver",
				className: "mx-auto w-full max-w-3xl px-4 pt-10 sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriverCard, {
					drop: incoming,
					onClear: clearLink
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "why",
				className: "mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:py-28",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium tracking-widest text-primary uppercase",
							children: "Why Pinza"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 text-3xl font-semibold tracking-tight sm:text-4xl",
							children: "Street numbers are a public work. A gate note is not."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-base leading-relaxed text-muted",
							children: "Grids, tap water, and hospitals take ministries. Last-mile addressing does not. Shops already lose fuel on the second loop. They will pay a seat to stop."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-4 md:grid-cols-3",
					children: WAYS.map((way, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: cn("rounded-3xl border p-6", index === 2 ? "glow-ring border-primary bg-elev" : "border-border bg-elev"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-semibold",
							children: way.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted",
							children: way.body
						})]
					}, way.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "how",
				className: "mx-auto w-full max-w-6xl px-4 pb-4 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-primary uppercase",
						children: "How it works"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-3xl font-semibold tracking-tight sm:text-4xl",
						children: "Nothing to install at the gate."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-10 grid gap-4 md:grid-cols-3",
					children: STEPS.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-3xl border border-border bg-elev p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium tracking-widest text-primary",
								children: step.n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-lg font-semibold",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted",
								children: step.body
							})
						]
					}, step.n))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pricing, { onDemo: openDemo }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-hidden rounded-3xl border border-border bg-elev px-6 py-12 text-center sm:px-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-3xl font-semibold tracking-tight sm:text-4xl",
							children: "Give the next parcel a code."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted",
							children: "Free for the household. A monthly seat for the counter that is tired of circling."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap items-center justify-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#studio",
								className: buttonVariants({
									variant: "primary",
									size: "lg"
								}),
								children: "Get started"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: buttonVariants({
									variant: "ghost",
									size: "lg"
								}),
								onClick: () => openDemo("Counter"),
								children: "Book a demo"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border px-4 py-10 sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-7" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold tracking-widest",
								children: "PINZA"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted",
							children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.href,
								className: "hover:text-fg",
								children: item.label
							}, item.href))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-faint",
							children: "Codes for gates without street numbers."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoDialog, {
				open: demoOpen,
				plan,
				onOpenChange: setDemoOpen
			})
		]
	});
}
var SplitComponent = HomePage;
//#endregion
export { SplitComponent as component };
