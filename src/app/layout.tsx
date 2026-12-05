import type { Metadata } from "next";
import type { ReactNode } from "react";
import PointerLight from "@/components/pointer-light";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/geist-mono";
import "lenis/dist/lenis.css";
import "./globals.css";

const description = "Justin Malate’s developer portfolio, featuring web apps, Android projects, and the work behind them.";
const title = "Justin Malate | Developer";
const shareImage = {
  url: "/portfolio-preview.jpg",
  width: 1200,
  height: 630,
  alt: "Justin Malate, full-stack developer, beside a copper wireframe sculpture.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://jm-portfolio-delta.vercel.app"),
  title: { default: title, template: "%s | Justin Malate" },
  description,
  openGraph: { title, description, type: "website", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
        <PointerLight />
      </body>
    </html>
  );
}
