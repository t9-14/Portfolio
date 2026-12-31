import type { StaticImageData } from "next/image";
import medsyncInventory from "../../assets/medsync-inventory.webp";
import register from "../../assets/yiyos-corner-register.png";
import cafeWebsite from "../../assets/yiyos-corner-website.webp";
import loyaltyCustomer from "../../assets/loyalty-release-cover.webp";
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
  status: "In use" | "Live" | "Released" | "Project demo" | "Team prototype" | "Prototype";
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
    category: "Android & customer web app",
    status: "Released",
    filters: ["Android", "Web projects"],
    headline: "One QR card, online or offline.",
    description: "A completed paperless loyalty system for Yiyo’s Corner. The offline-first Android cashier creates and scans cards, records one stamp per customer per Philippine day after a paid order, and redeems ten stamps for an eligible drink. The live customer card shows the same synchronized balance, with no account or download required.",
    role: "I built an offline Android cashier and a live customer card with QR identity, database sync, and duplicate-stamp safeguards.",
    stack: ["JavaScript", "Android WebView", "QR codes", "Supabase / PostgreSQL", "Service worker", "GitHub Pages"],
    image: {
      src: loyaltyCustomer,
      alt: "Current customer and cashier interfaces showing sample stamp progress and daily-limit feedback",
      caption: "Current customer and cashier interfaces captured from synthetic local QA fixtures; no real customer data.",
    },
    notes: [
      { title: "One card, two experiences", body: "The same unique QR identifies the card online and at the counter. Customers can save the card in their browser or download a QR image; there is no signup. Only the cashier can record or redeem stamps." },
      { title: "Offline-first architecture", body: "The standalone Android app keeps the authoritative ledger on one dedicated phone. It synchronizes to a separate Supabase database when connected. Read-only card tokens expose only the corresponding customer's balance; the cashier's private device credential is excluded from public code." },
      { title: "Reward rule and release", body: "A globally unique paid order and one stamp per Philippine calendar day prevent repeat rewards. Ten stamps earn one eligible drink. The signed v1.0.4 APK is released on GitHub; the web card is live. The dedicated café phone has been set up and confirmed working by the owner." },
    ],
    verification: [
      { label: "Real Android phone", result: "Camera scan, offline stamping and reopening, duplicate-order and daily-limit rejection, reward redemption, backup export/restore, and reconnect sync verified on the owner's personal test phone." },
      { label: "Automated and database QA", result: "20 cashier tests and PostgreSQL integration/migration checks passed, including historical preservation, duplicate prevention, and the Manila midnight boundary." },
      { label: "Customer card", result: "Seven customer tests passed, including the revised compact mobile card and reward-ready guidance. The live card displayed the synchronized balance during testing; save, reopen and forget behaviors were verified in the published web app. The revised UI was checked at phone widths from 320 to 430 pixels." },
    ],
    links: [
      { label: "Open the live customer card", href: "https://t9-14.github.io/Yiyos-Loyalty-Online/" },
      { label: "Installable Android release v1.0.4", href: "https://github.com/t9-14/Yiyos-Loyalty-Offline/releases/tag/v1.0.4" },
      { label: "Online customer source", href: "https://github.com/t9-14/Yiyos-Loyalty-Online" },
      { label: "Offline Android source", href: "https://github.com/t9-14/Yiyos-Loyalty-Offline" },
      { label: "Related POS project", href: "/projects/yiyos-corner-pos" },
    ],
  },
];

export const featuredProjects = ["yiyos-corner-pos", "yiyos-loyalty-card", "yiyos-corner-website"].flatMap((slug) => projects.filter((project) => project.slug === slug));
