import type { StaticImageData } from "next/image";
import medsyncInventory from "../../assets/medsync-inventory.webp";
import register from "../../assets/yiyos-corner-register.png";
import cafeWebsite from "../../assets/yiyos-corner-website.webp";
import loyaltyCustomer from "../../assets/loyalty-customer-demo.webp";
import coopguardPrototype from "../../assets/coopguard/software-prototype.webp";

export const filters = ["All", "Web projects", "Android", "UI/UX"] as const;

type ProjectImage = {
  src: StaticImageData;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  status: "In use" | "Live" | "Project demo" | "Team prototype" | "Prototype";
  filters: readonly Exclude<(typeof filters)[number], "All">[];
  headline?: string;
  description: string;
  role: string;
  stack?: readonly string[];
  image: ProjectImage;
  links?: readonly { label: string; href: string }[];
  notes?: readonly { title: string; body: string }[];
  verification?: readonly { label: string; result: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "yiyos-corner-pos",
    name: "Yiyo’s Corner POS",
    category: "Android & web",
    status: "In use",
    filters: ["Android", "Web projects"],
    headline: "An offline register that keeps stock in step with checkout.",
    description: "A point of sale for a small shop and café. It links checkout to recipes and ingredient stock, and records sales and expenses.",
    role: "I connected checkout to recipes so each sale updates ingredient stock.",
    stack: ["JavaScript", "Tailwind CSS", "Vite", "Capacitor"],
    image: {
      src: register,
      alt: "Dark Yiyo’s Corner register screen with menu search, product category tiles, and inventory navigation",
      caption: "Register screen with menu search and category tiles.",
    },
    notes: [
      { title: "The problem", body: "A sale records what the customer bought, but the shop also needs to know what ingredients it used. Those quantities can change with the drink size." },
      { title: "Why the register works offline", body: "I built the Android version for phones and tablets so checkout can continue when the connection drops. Records stay on the device, with a JSON export and restore option for backups." },
    ],
    links: [
      { label: "POS source code", href: "https://github.com/t9-14/Yiyos-POS" },
      { label: "Café website project", href: "/projects/yiyos-corner-website" },
    ],
  },
  {
    slug: "medsync",
    name: "MedSync",
    category: "Inventory web app",
    status: "Project demo",
    filters: ["Web projects"],
    headline: "An inventory workspace for health centers.",
    description: "MedSync gives staff, managers, and administrators separate dashboard routes for working with medicine inventory. The web interface and API live in separate repositories.",
    role: "I worked on the staff dashboard and the flow for requesting stock from another health center.",
    stack: ["Next.js", "TypeScript", "NestJS", "Supabase"],
    image: {
      src: medsyncInventory,
      alt: "MedSync inventory dashboard with sample medicine batches, upcoming expirations, and a pending redistribution request",
      caption: "Staff dashboard with sample data. Staff can check stock by batch, spot upcoming expirations, and see pending requests between centers.",
    },
    notes: [
      { title: "Dashboard routes by role", body: "The Next.js app separates the staff, manager, and administrator dashboards. The NestJS backend is maintained separately from the interface." },
    ],
    links: [
      { label: "Frontend source code", href: "https://github.com/t9-14/Frontend_MedSync" },
      { label: "Redistribution workflow changes", href: "https://github.com/t9-14/Frontend_MedSync/commit/2061a32" },
      { label: "API source code", href: "https://github.com/t9-14/Backend_MedSync" },
    ],
  },
  {
    slug: "yiyos-corner-website",
    name: "Yiyo’s Corner Website",
    category: "Café website",
    status: "Live",
    filters: ["Web projects"],
    headline: "A responsive, interactive digital menu for a real neighborhood café.",
    description: "The live café website brings together 35 menu items, an interactive four-drink showcase, searchable prices and sizes, opening hours, and pickup information. The refresh preserves the café’s identity while making it easier to find a drink on a phone.",
    role: "I built the customer-facing site and refined the drink selection, responsive layout, menu search, and pickup flow.",
    stack: ["HTML", "CSS", "JavaScript", "GitHub", "Netlify"],
    image: {
      src: cafeWebsite,
      alt: "Current Yiyo’s Corner homepage with a green Dirty Matcha showcase, concentric rings, drink selectors, and sizes and prices",
      caption: "The live December 31, 2026 release: signature drinks, pricing, and menu access.",
    },
    notes: [
      { title: "Interaction design", body: "A shared title region keeps the layout steady when switching between drinks. The cup, color theme, and copy transition together, while pricing stays tied to the menu data." },
      { title: "Customer journey", body: "Selecting a featured drink leads to its specific menu result. Search matches natural wording such as “iced mocha.” On small screens the drink selectors remain visible before the Explore Menu button." },
      { title: "Delivery", body: "The approved update was tested in a GitHub release branch, verified on a Netlify deploy preview, merged into main, and checked on the live site." },
    ],
    verification: [
      { label: "Drink navigation", result: "All four featured drinks opened their matching menu record with the correct sizes and prices." },
      { label: "Responsive layout", result: "Checked 360×640, 390×650, and 390×844 viewports. Product selectors remained on the first mobile screen." },
      { label: "Search and regression", result: "Natural-language searches returned the expected items; all 35 original products and their prices were preserved. Six search regression checks passed." },
    ],
    links: [
      { label: "Visit the live café website", href: "https://yiyos-corner.netlify.app/" },
      { label: "Website source code", href: "https://github.com/t9-14/Yiyos-Website" },
      { label: "Release pull request and QA notes", href: "https://github.com/t9-14/Yiyos-Website/pull/1" },
      { label: "Related POS project", href: "/projects/yiyos-corner-pos" },
    ],
  },
  {
    slug: "coopguard",
    name: "CoopGuard",
    category: "UI/UX, branding & pitch design",
    status: "Team prototype",
    filters: ["UI/UX"],
    headline: "Designing around the decisions people make on a poultry farm.",
    description: "CoopGuard is a team prototype for poultry monitoring. The concept combines farm conditions and flock sounds to surface early warnings. My focus was the interface, the visual identity, and how we presented the project.",
    role: "I worked on the app’s UI/UX, visual identity, and pitch decks.",
    image: {
      src: coopguardPrototype,
      alt: "CoopGuard pitch slide showing the farmer, technician, and administrator interfaces side by side",
      caption: "Software prototype slide from the latest CoopGuard pitch deck.",
    },
  },
  {
    slug: "yiyos-loyalty-card",
    name: "Yiyo’s Loyalty Card",
    category: "Android & web prototype",
    status: "Prototype",
    filters: ["Android", "Web projects"],
    headline: "Paperless loyalty stamps that can work on one offline cashier device.",
    description: "Two separate prototypes explore a phone-only loyalty experience. Customers carry a saved QR card; a cashier looks up the card and awards a stamp only after a paid order. The online customer card shows sample progress, and the offline cashier pilot keeps test records locally.",
    role: "I developed the prototype around a low-friction customer QR and a cashier-controlled stamp workflow.",
    stack: ["JavaScript", "QR codes", "Service worker", "Local storage", "Android test build"],
    image: {
      src: loyaltyCustomer,
      alt: "Customer loyalty prototype with blue and yellow branding, four of five sample stamps, and a sample QR",
      caption: "Customer-only preview with illustrative progress. This is not connected to a real balance or a live rewards program.",
    },
    notes: [
      { title: "Separation of roles", body: "The QR identifies the card, while staff record the paid order. The customer preview cannot award stamps." },
      { title: "Offline-first experiment", body: "The browser cashier pilot stores cards and pretend order records locally. A separate Android test build adds backup, restore, and redemption flows." },
      { title: "What still needs testing", body: "The two apps do not share balances yet. Physical-phone camera and backup checks, staff access, reliable syncing, and actual reward rules remain prerequisites for launch." },
    ],
    verification: [
      { label: "Browser ledger", result: "Local tests passed for unique card issuance, no stamp on lookup, duplicate-order refusal, persistence after reopening and recovery from failed writes." },
      { label: "Android test build", result: "Nine software tests passed, including redemption, backup validation and failure handling. Physical device checks remain pending." },
    ],
    links: [
      { label: "Online customer prototype source", href: "https://github.com/t9-14/Yiyos-Loyalty-Online" },
      { label: "Offline browser cashier prototype source", href: "https://github.com/t9-14/Yiyos-Loyalty-Offline" },
      { label: "Related POS project", href: "/projects/yiyos-corner-pos" },
    ],
  },
];

export const featuredProjects = projects.filter(({ slug }) => ["yiyos-corner-pos", "yiyos-corner-website"].includes(slug));
