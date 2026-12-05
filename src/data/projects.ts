import type { StaticImageData } from "next/image";
import medsyncInventory from "../../assets/medsync-inventory.webp";
import register from "../../assets/yiyos-corner-register.png";
import cafeWebsite from "../../assets/yiyos-corner-website.webp";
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
  filters: readonly Exclude<(typeof filters)[number], "All">[];
  headline?: string;
  description: string;
  role: string;
  stack?: readonly string[];
  image: ProjectImage;
  links?: readonly { label: string; href: string }[];
  notes?: readonly { title: string; body: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "yiyos-corner-pos",
    name: "Yiyo’s Corner POS",
    category: "Android & web",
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
      { title: "Requesting stock from another center", body: "I updated the request form to show available batches from the selected source center. Staff can choose a batch and enter a quantity, then track the request while it awaits review." },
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
    filters: ["Web projects"],
    headline: "A mobile-friendly menu and shop guide for a neighborhood café.",
    description: "The customer-facing site brings together a searchable menu, drink photos, opening hours, and pickup and delivery information.",
    role: "I built the customer-facing site and searchable menu.",
    image: {
      src: cafeWebsite,
      alt: "Yiyo’s Corner homepage with a blue banner, café branding, and a View menu button",
      caption: "The live café homepage, with a direct link to the menu.",
    },
    links: [
      { label: "Visit the live café website", href: "https://yiyos-corner.netlify.app/" },
      { label: "Website source code", href: "https://github.com/t9-14/Yiyos-Website" },
      { label: "Related POS project", href: "/projects/yiyos-corner-pos" },
    ],
  },
  {
    slug: "coopguard",
    name: "CoopGuard",
    category: "UI/UX, branding & pitch design",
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
];

export const featuredProjects = projects.slice(0, 2);
