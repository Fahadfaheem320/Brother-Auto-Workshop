import { ArrowRight, BatteryCharging, Check, Cpu, Gauge, ScanLine, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import ContactBanner from "../components/ContactBanner";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/Motion";
import SectionHeading from "../components/SectionHeading";

const hybridItems = [
  { icon: ScanLine, title: "EFI diagnosis & repair", copy: "Investigating electronic fuel-injection concerns with diagnostic checks and a careful inspection." },
  { icon: BatteryCharging, title: "Hybrid battery checks", copy: "Battery condition and system checks to help identify possible hybrid battery concerns." },
  { icon: Gauge, title: "Hybrid system diagnostics", copy: "Reviewing hybrid system warnings and related vehicle information to guide repair decisions." },
  { icon: Cpu, title: "ECU diagnostics", copy: "Electronic control unit fault-code checks and system-level inspection." },
  { icon: Zap, title: "Hybrid battery repair", copy: "Assessment of battery-related issues and repair options where appropriate." },
  { icon: Shield, title: "Hybrid battery replacement", copy: "Replacement guidance based on the vehicle and its battery condition." },
];

export default function EfiHybrid() {
  return (
    <>
      <PageHero
        eyebrow="EFI & HYBRID SPECIALIST"
        title="Advanced systems. Thoughtful diagnosis."
        description="Specialist attention for EFI vehicles and hybrid systems, with clear steps from the first scan to the repair."
        image="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section hybrid-intro">
        <div className="container hybrid-intro-grid">
          <Reveal><SectionHeading eyebrow="READY FOR THE NEXT GENERATION" title="Complex technology deserves careful attention." description="Hybrid and EFI vehicles combine mechanical parts with electronic controls. A thoughtful diagnostic process helps make sense of the warning lights and symptoms." /></Reveal>
          <Reveal delay={0.1}><div className="hybrid-visual"><img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1100&q=90" alt="Hybrid vehicle battery and electrical system" /><span><BatteryCharging size={20} />HYBRID SYSTEM CARE</span></div></Reveal>
        </div>
      </section>
      <section className="section dark-section hybrid-services">
        <div className="container">
          <SectionHeading eyebrow="SPECIALIST SUPPORT" title="A considered approach to modern vehicles." description="Explore the EFI and hybrid services available at our Charsadda workshop." light />
          <div className="hybrid-service-grid">
            {hybridItems.map(({ icon: Icon, title, copy }, index) => <Reveal key={title} delay={(index % 3) * 0.06}><article className="hybrid-service-card"><span className="hybrid-service-icon"><Icon size={22} /></span><span className="hybrid-service-number">0{index + 1}</span><h3>{title}</h3><p>{copy}</p><Link to="/contact">Ask about this service <ArrowRight size={15} /></Link></article></Reveal>)}
          </div>
        </div>
      </section>
      <section className="section diagnostic-flow-section">
        <div className="container">
          <SectionHeading eyebrow="HOW WE HELP" title="Understand the issue before the repair." description="A clear process can make a complicated dashboard warning feel more manageable." centered />
          <div className="diagnostic-flow">
            {[
              ["01", "Tell us what changed", "Share the warning lights, symptoms or recent changes you have noticed."],
              ["02", "Check the system", "We use diagnostic information and inspection to help narrow down the concern."],
              ["03", "Discuss next steps", "Review the findings and suitable repair options before proceeding."],
            ].map(([number, title, copy], index) => <Reveal key={number} delay={index * 0.1}><article className="flow-card"><span>{number}</span><h3>{title}</h3><p>{copy}</p></article></Reveal>)}
          </div>
          <div className="hybrid-note"><Check size={17} />No unnecessary parts changes. We focus on checks that inform the right next step.</div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
