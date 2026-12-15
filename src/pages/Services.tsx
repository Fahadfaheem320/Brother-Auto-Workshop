import { ArrowRight, Check, ClipboardCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ContactBanner from "../components/ContactBanner";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/Motion";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title="The right care for every drive."
        description="From AC repair and engine tuning to electronic diagnosis, explore practical automotive support in one place."
        image="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section all-services-section">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="AUTOMOTIVE CARE" title="Services built around your car." description="Tell us what you are experiencing. We can help you choose the most relevant inspection or repair." />
            <div className="service-intro-aside"><ClipboardCheck size={21} /><span>Clear recommendations<br />before parts are changed</span></div>
          </div>
          <div className="service-grid all-service-grid">
            {services.map((service, index) => <ServiceCard key={service.title} service={service} index={index} />)}
          </div>
        </div>
      </section>
      <section className="service-note-band">
        <div className="container service-note-inner">
          <div><span className="eyebrow">SPECIALIST SYSTEMS</span><h2>Driving a hybrid or EFI vehicle?</h2><p>Explore the dedicated services for advanced vehicle systems and hybrid battery care.</p></div>
          <div className="service-note-links"><Link to="/efi-hybrid">EFI & hybrid services <ArrowRight size={16} /></Link><Link to="/specialized-services">Specialized services <ArrowRight size={16} /></Link></div>
        </div>
      </section>
      <section className="section service-approach">
        <div className="container service-approach-inner">
          <Reveal><div><span className="eyebrow">A THOUGHTFUL FIRST STEP</span><h2>Start with a conversation.</h2><p>Every vehicle and concern is different. Share a few details and we’ll help you work out what to check next.</p></div></Reveal>
          <div className="service-approach-points">{["Describe the symptoms you noticed", "Get a relevant diagnostic or inspection", "Discuss the repair before work proceeds"].map((item) => <Reveal key={item}><span><Check size={16} />{item}</span></Reveal>)}</div>
          <Button to="/contact">Talk to the workshop</Button>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
