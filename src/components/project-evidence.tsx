import stockRequest from "../../assets/medsync-stock-request-demo.webp";
import mobileMenu from "../../assets/yiyos-corner-mobile-menu.webp";
import mobileHero from "../../assets/yiyos-corner-mobile-hero.webp";
import loyaltyCustomer from "../../assets/loyalty-customer-v1.webp";
import loyaltyCashier from "../../assets/loyalty-cashier-v1.webp";
import CaseScreens, { type CaseScreen } from "./case-screens";

const evidence: Readonly<Record<string, { title: string; text: string; screens: readonly CaseScreen[]; portrait?: boolean } | undefined>> = {
  medsync: {
    title: "Request stock from another center",
    text: "I changed the form so it loads available batches from the selected source center. Switching centers clears the old batch selection before staff enter a quantity.",
    screens: [{
      image: stockRequest,
      alt: "MedSync redistribution form with a fictional source center, a sample batch, and a requested quantity",
      caption: "Sample data: the stock-request form after a source center and one of its available batches are selected.",
    }],
  },
  "yiyos-corner-website": {
    title: "Finding a drink on mobile",
    text: "The four drink names fit on the first screen. Selecting a featured drink or searching by natural wording shows the appropriate sizes and prices, followed by a pickup inquiry action.",
    portrait: true,
    screens: [{
      image: mobileHero,
      alt: "Mobile signature hero with Dirty Matcha price, concentric circles and four clickable drink names",
      caption: "390 px phone-sized viewport of the tested release copy.",
    }, {
      image: mobileMenu,
      alt: "Mobile menu search for iced mocha with one result and prices plus a Messenger action",
      caption: "The tested release copy filtered to “iced mocha” on mobile.",
    }],
  },
  "yiyos-loyalty-card": {
    title: "Cashier-controlled stamps and redemptions",
    text: "The cashier scans a customer QR and records a paid order. The app preserves the ledger when offline and refuses both reused order numbers and extra stamps on the same Philippine calendar day.",
    portrait: true,
    screens: [{
      image: loyaltyCustomer,
      alt: "Current customer card showing four of ten sample stamps, private QR, save and refresh options",
      caption: "Current web card with a synthetic QA response and disposable QR; no real customer data.",
    }, {
      image: loyaltyCashier,
      alt: "Current cashier counter with blue and yellow branding, ten stamp spaces, paid order controls, and visible daily limit rejection",
      caption: "Current Android cashier web UI captured from a disposable local QA fixture, with the daily limit warning visible. No real customer data.",
    }],
  },
};

export default function ProjectEvidence({ slug }: { slug: string }) {
  const item = evidence[slug];
  if (!item) return null;

  return (
    <section className="case-work case-section" aria-labelledby="evidence-title">
      <div className="case-section-heading">
        <h2 id="evidence-title">{item.title}</h2>
        <p>{item.text}</p>
      </div>
      <CaseScreens screens={item.screens} portrait={item.portrait} />
    </section>
  );
}
