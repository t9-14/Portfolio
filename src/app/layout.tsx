import type { Metadata } from "next";
import type { ReactNode } from "react";
import PointerLight from "@/components/pointer-light";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/geist-mono";
import "lenis/dist/lenis.css";
import "./globals.css";

const description = "Justin Malate’s developer portfolio, featuring web apps, Android projects, and the work behind them.";

export const metadata: Metadata = {
  title: { default: "Justin Malate | Developer", template: "%s | Justin Malate" },
  description,
  openGraph: { title: "Justin Malate | Developer", description, type: "website" },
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
