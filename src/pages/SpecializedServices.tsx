import { ArrowRight, BatteryCharging, Check, CircuitBoard, Disc3, PackageCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ContactBanner from "../components/ContactBanner";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/Motion";
import SectionHeading from "../components/SectionHeading";

const offerings = [
  {
    icon: BatteryCharging,
    title: "Hybrid battery",
    label: "INSPECT · CHECK · REPAIR",
    copy: "Hybrid battery checks help you understand battery condition and possible next steps.",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=85",
    list: ["Battery inspection", "Cell checking", "Repair assessment", "Replacement guidance"],
  },
  {
    icon: Disc3,
    title: "ABS system",
    label: "BRAKING · DIAGNOSTICS",
    copy: "We can inspect ABS warnings and braking-system concerns to help identify the cause.",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=85",
    list: ["ABS diagnosis", "ABS repair assessment", "ABS motor service", "Brake system inspection"],
  },
  {
    icon: CircuitBoard,
    title: "Computer diagnosis",
    label: "SCAN · UNDERSTAND · ADVISE",
    copy: "Diagnostic scans and vehicle-system checks to help make fault information more useful.",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=85",
    list: ["Advanced car scanner", "Fault-code checking", "ECU diagnostics", "Vehicle system inspection"],
  },
];

const parts = ["Spark plugs", "Fuel injectors", "Brake pads", "Batteries", "Air filters", "Engine oil", "Sensors", "Alternators"];

export default function SpecializedServices() {
  return (
    <>
      <PageHero
        eyebrow="SPECIALIZED SERVICES"
        title="The details make a difference."
        description="Dedicated attention for hybrid batteries, ABS, computer diagnosis and the parts that keep your vehicle working."
        image="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section specialty-services-page">
        <div className="container">
          <SectionHeading eyebrow="SPECIALIST CARE" title="Focused help for important systems." description="Learn more about selected services and get in touch to discuss your vehicle." />
          <div className="offering-list">
            {offerings.map(({ icon: Icon, title, label, copy, image, list }, index) => (
              <Reveal key={title}>
                <article className={`offering-row${index % 2 ? " offering-row-reverse" : ""}`}>
                  <div className="offering-image"><img src={image} alt="" loading="lazy" /><span>{label}</span></div>
                  <div className="offering-content"><span className="offering-icon"><Icon size={22} /></span><h2>{title}</h2><p>{copy}</p><ul>{list.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul><Link to="/contact" className="text-link">Ask about {title.toLowerCase()} <ArrowRight size={15} /></Link></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="parts-section">
        <div className="container parts-layout">
          <div className="parts-copy"><span className="eyebrow">PARTS THAT FIT THE JOB</span><h2>Genuine parts, chosen with care.</h2><p>We can help with common vehicle components and service parts. Availability depends on your vehicle and the item needed—ask us before you visit.</p><Button to="/contact">Ask about a part</Button></div>
          <div className="parts-catalog">{parts.map((part, index) => <Reveal key={part} delay={(index % 4) * 0.04}><div className="part-item"><span><PackageCheck size={20} /></span><strong>{part}</strong><ArrowRight size={15} /></div></Reveal>)}</div>
        </div>
      </section>
      <section className="section parts-promise"><div className="container parts-promise-inner"><Sparkles size={22} /><div><strong>“Sasta + Best Kaam, No Fazool Parts Change.”</strong><span>Clear advice and parts recommendations with a reason behind them.</span></div><Link to="/why-choose-us">Our approach <ArrowRight size={15} /></Link></div></section>
      <ContactBanner />
    </>
  );
}
