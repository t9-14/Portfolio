import stockRequest from "../../assets/medsync-stock-request-demo.webp";
import mobileMenu from "../../assets/yiyos-corner-mobile-menu.webp";
import CaseScreens, { type CaseScreen } from "./case-screens";

const evidence: Readonly<Record<string, { title: string; text: string; screen: CaseScreen; portrait?: boolean } | undefined>> = {
  medsync: {
    title: "Request stock from another center",
    text: "I changed the form so it loads available batches from the selected source center. Switching centers clears the old batch selection before staff enter a quantity.",
    screen: {
      image: stockRequest,
      alt: "MedSync redistribution form with a fictional source center, a sample batch, and a requested quantity",
      caption: "Sample data: the stock-request form after a source center and one of its available batches are selected.",
    },
  },
  "yiyos-corner-website": {
    title: "Finding a drink on mobile",
    text: "Visitors can browse by category or search by name. Matching results show the drink photo, sizes, and prices without opening a separate page.",
    portrait: true,
    screen: {
      image: mobileMenu,
      alt: "Yiyo’s mobile menu showing categories and one result for mocha, with the drink photo, sizes, and prices",
      caption: "The live menu filtered to “mocha” on a phone-sized screen.",
    },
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
      <CaseScreens screens={[item.screen]} portrait={item.portrait} />
    </section>
  );
}
