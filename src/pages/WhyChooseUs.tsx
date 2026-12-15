import { ArrowRight, BadgeCheck, BatteryCharging, Check, CircleDollarSign, HeartHandshake, ScanLine, ShieldCheck, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ContactBanner from "../components/ContactBanner";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/Motion";
import SectionHeading from "../components/SectionHeading";

const reasons = [
  { icon: BatteryCharging, title: "EFI & hybrid focus", copy: "Specialist attention for the electronic and hybrid systems in modern vehicles." },
  { icon: ScanLine, title: "Diagnostics before decisions", copy: "Use checks and diagnostic information to guide the next repair step." },
  { icon: BadgeCheck, title: "Quality-minded workmanship", copy: "We aim to approach each inspection and repair with care and attention to detail." },
  { icon: ShieldCheck, title: "Parts with a purpose", copy: "Recommendations should relate to a clear finding—not guesswork or habit." },
  { icon: CircleDollarSign, title: "Practical service approach", copy: "We understand value matters and look for sensible options for your vehicle." },
  { icon: Wrench, title: "No unnecessary replacements", copy: "Our promise: Sasta + Best Kaam, No Fazool Parts Change." },
  { icon: HeartHandshake, title: "Customer-first conversations", copy: "We listen, explain what we find and keep you involved in the service decision." },
];

export default function WhyChooseUs() {
  return (
    <>
      <PageHero
        eyebrow="WHY BROTHER EFI & HYBRID"
        title="Expert care. Straightforward advice."
        description="A local workshop for modern vehicle expertise and practical service you can feel good about."
        image="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section reasons-section">
        <div className="container">
          <div className="section-topline"><SectionHeading eyebrow="THE WAY WE WORK" title="Trust is built one decision at a time." description="Discover what guides the care and recommendations we provide at our Charsadda workshop." /><span className="reason-highlight"><BadgeCheck size={18} />Premium <i>•</i> Trusted <i>•</i> Expert</span></div>
          <div className="reasons-grid">
            {reasons.map(({ icon: Icon, title, copy }, index) => <Reveal key={title} delay={(index % 3) * 0.06}><article className="reason-card"><span className="reason-card-number">0{index + 1}</span><span className="reason-icon"><Icon size={22} /></span><h3>{title}</h3><p>{copy}</p></article></Reveal>)}
          </div>
        </div>
      </section>
      <section className="section dark-section promise-section">
        <div className="container promise-layout">
          <Reveal><div><span className="eyebrow">OUR BRAND PROMISE</span><h2>“Sasta + Best Kaam,<br /><em>No Fazool Parts Change.</em>”</h2><p>We believe good service means making the right checks, explaining the findings and keeping parts recommendations focused on what the vehicle needs.</p><Button to="/about" variant="outline">Meet the workshop</Button></div></Reveal>
          <div className="promise-points">{["Check first, recommend second", "Discuss repair options clearly", "Focus on the vehicle's needs"].map((item, index) => <Reveal key={item} delay={index * 0.09}><div className="promise-point"><span>0{index + 1}</span><Check size={16} /><strong>{item}</strong></div></Reveal>)}</div>
        </div>
      </section>
      <section className="section local-section">
        <div className="container local-card">
          <div><span className="eyebrow">LOCAL AND READY TO HELP</span><h2>Looking for a workshop in Charsadda?</h2><p>We’re at Qazi Khel Bridge. Get in touch to ask about your vehicle before making the trip.</p><Link className="text-link" to="/contact">Find contact details <ArrowRight size={15} /></Link></div>
          <div className="local-stamp"><span>B</span><small>BROTHER<br />EFI & HYBRID<br />AUTO WORKSHOP</small></div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
