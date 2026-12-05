import Image from "next/image";
import farmer from "../../assets/coopguard/farmer.webp";
import technician from "../../assets/coopguard/technician.webp";
import admin from "../../assets/coopguard/admin.webp";
import emblem from "../../assets/coopguard/emblem.webp";
import wordmark from "../../assets/coopguard/wordmark.webp";
import earlyPitch from "../../assets/coopguard/pitch-early.webp";
import currentPitch from "../../assets/coopguard/pitch-current.webp";

const workflows = [
  { title: "Farmer", image: farmer, alt: "Farm overview mockup with a high-temperature alert and readings below it", caption: "The mockup puts the alert and suggested action above the readings, so the farmer can see what needs attention without scanning every number." },
  { title: "Technician", image: technician, alt: "Device pairing mockup with a farm hub, sensor nodes, and a QR scan control", caption: "Pair the hub and sensor nodes during setup and check their status." },
  { title: "Administrator", image: admin, alt: "Farm registration mockup showing fields for the farm name and address", caption: "Register a farm and prepare owner access before installation." },
];

export default function CoopGuardWork() {
  return (
    <div className="case-work">
      <section className="case-section" aria-labelledby="case-workflows">
        <div className="case-section-heading">
          <h2 id="case-workflows">Three roles, three workflows</h2>
          <p>The mobile mockups separate day-to-day monitoring from device installation and farm registration.</p>
        </div>
        <div className="case-workflows">
          {workflows.map((item) => (
            <figure className="case-workflow" key={item.title}>
              <Image src={item.image} alt={item.alt} sizes="(max-width: 680px) 62vw, 220px" />
              <figcaption><h3>{item.title}</h3><p>{item.caption}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="case-section" aria-labelledby="case-identity">
        <div className="case-section-heading">
          <h2 id="case-identity">Logo and motion</h2>
          <p>I made versions of the mark for different uses: a full wordmark, a standalone emblem, and a short animation. The signal arcs connect the chicken silhouette to the monitoring concept.</p>
        </div>
        <div className="case-brand-grid">
          <figure>
            <div className="case-brand-art"><Image src={wordmark} alt="Green CoopGuard wordmark with a chicken silhouette and signal arcs" sizes="(max-width: 680px) 85vw, 450px" /></div>
            <figcaption className="mono">Full wordmark</figcaption>
          </figure>
          <figure>
            <div className="case-brand-art case-emblem"><Image src={emblem} alt="Standalone CoopGuard chicken-and-signal emblem" sizes="(max-width: 680px) 60vw, 240px" /></div>
            <figcaption className="mono">Standalone emblem</figcaption>
          </figure>
          <figure>
            <video className="case-video" controls playsInline preload="none" poster={emblem.src} width={1000} height={1000} aria-label="Play the CoopGuard logo animation">
              <source src="/coopguard/logo-motion.webm" type="video/webm" />
              Video playback is unavailable in this browser.
            </video>
            <figcaption className="mono">Animated emblem / Signal arcs pulse outward</figcaption>
          </figure>
        </div>
      </section>

      <section className="case-section" aria-labelledby="case-pitch">
        <div className="case-section-heading">
          <h2 id="case-pitch">How the pitch changed</h2>
          <p>The early solution slide led with sensors and hardware. The latest version leads with the app screens, showing what a farmer would see before explaining what happens behind the scenes.</p>
        </div>
        <div className="case-pitch-grid">
          <figure>
            <Image src={earlyPitch} alt="Early solution slide highlighting sensors, a hub, and phone mockups on a white background" sizes="(max-width: 680px) 94vw, 610px" />
            <figcaption className="mono">Earlier pitch / Solution slide</figcaption>
          </figure>
          <figure>
            <Image src={currentPitch} alt="Latest solution slide placing interface mockups at the center of a green layout" sizes="(max-width: 680px) 94vw, 610px" />
            <figcaption className="mono">Latest pitch / Solution slide</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
