import { ArrowRight } from "lucide-react";
import checkout from "../../assets/yiyos-corner-checkout-demo.webp";
import inventory from "../../assets/yiyos-corner-inventory-demo.webp";
import CaseScreens from "./case-screens";

const steps = [
  { title: "Choose a size", text: "The cashier adds a drink and selects its size." },
  { title: "Look up the recipe", text: "The register uses the ingredient quantities saved for that size." },
  { title: "Complete the sale", text: "An order can be held and resumed. Stock is deducted only when the sale is completed." },
  { title: "Update stock", text: "The register deducts the linked ingredients from the inventory counts." },
];

const screens = [
  { image: checkout, alt: "POS checkout with one 16-ounce caramel macchiato and the Complete Sale button", caption: "Sample order: one 16 oz caramel macchiato, ready to complete." },
  { image: inventory, alt: "POS inventory after the completed sale, showing 850 mL of fresh milk and a confirmation that five stock items were deducted", caption: "After the sample sale: the app deducted five linked stock items. Fresh milk went from 1,000 mL to 850 mL." },
];

export default function PosCheckoutFlow() {
  return (
    <section className="case-work case-section" aria-labelledby="pos-checkout-title">
      <div className="case-section-heading">
        <h2 id="pos-checkout-title">From checkout to stock</h2>
        <p>I tied ingredient quantities to the drink size so the cashier doesn’t have to enter the same information twice.</p>
      </div>
      <ol className="checkout-flow" role="list">
        {steps.map(({ title, text }, index) => (
          <li key={title}>
            <div className="checkout-step-label mono"><span>0{index + 1}</span>{index < steps.length - 1 && <ArrowRight size={17} aria-hidden="true" />}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <CaseScreens screens={screens} />
    </section>
  );
}
