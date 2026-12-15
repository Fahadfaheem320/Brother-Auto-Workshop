import { ArrowRight, BadgeCheck, Check, Compass, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ContactBanner from "../components/ContactBanner";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/Motion";
import SectionHeading from "../components/SectionHeading";

const principles = [
  { icon: Compass, title: "Understand first", copy: "We begin by listening to what you have noticed and checking the vehicle before suggesting next steps." },
  { icon: BadgeCheck, title: "Work with care", copy: "Our focus is thoughtful service for EFI, hybrid and everyday mechanical concerns." },
  { icon: HeartHandshake, title: "Keep it straightforward", copy: "We value clear conversations, practical options and a customer-first workshop experience." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT THE WORKSHOP"
        title="A better kind of car care."
        description="Local service, specialist attention and a straightforward approach to keeping your vehicle moving."
        image="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section story-section">
        <div className="container story-grid">
          <Reveal className="story-image">
            <img src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1200&q=90" alt="Automotive workshop prepared for vehicle service" />
            <div className="story-image-note"><span className="story-note-mark">B</span><span>Brother EFI & Hybrid<br /><small>Charsadda, Pakistan</small></span></div>
          </Reveal>
          <div className="story-copy">
            <Reveal>
              <span className="eyebrow">YOUR CAR, OUR CARE</span>
              <h2>Modern vehicle expertise, with a personal touch.</h2>
              <p>Brother EFI and Hybrid Auto Workshop is a local automotive workshop at Qazi Khel Bridge, Charsadda. Our work spans EFI and hybrid systems, computer diagnosis, AC service, tuning and mechanical repair.</p>
              <p>We believe a good repair starts with careful checks and an honest conversation. Our aim is to help drivers understand what their car needs and avoid changing parts without a clear reason.</p>
              <Button to="/services">See what we service</Button>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section dark-section mission-section">
        <div className="container">
          <div className="mission-heading"><SectionHeading eyebrow="WHAT GUIDES OUR WORK" title="Quality is in the way we care." description="Our promise is simple: thoughtful automotive work, useful advice and respect for your time and vehicle." light centered /></div>
          <div className="mission-grid">
            <Reveal><article className="mission-card"><span>01</span><ShieldCheck size={25} /><h3>Our mission</h3><p>To provide dependable automotive service that helps drivers make confident decisions about their vehicles.</p></article></Reveal>
            <Reveal delay={0.1}><article className="mission-card"><span>02</span><Sparkles size={25} /><h3>Our vision</h3><p>To be a trusted local choice for EFI, hybrid and everyday vehicle care in the Charsadda community.</p></article></Reveal>
            <Reveal delay={0.2}><article className="mission-card"><span>03</span><HeartHandshake size={25} /><h3>Our commitment</h3><p>Listen carefully, check thoroughly and recommend only work that has a clear purpose.</p></article></Reveal>
          </div>
        </div>
      </section>
      <section className="section approach-section">
        <div className="container">
          <div className="section-topline"><SectionHeading eyebrow="HOW WE APPROACH EACH VISIT" title="Care you can understand." description="Professional service should feel considered from the first conversation through the final check." /></div>
          <div className="approach-grid">{principles.map(({ icon: Icon, title, copy }, index) => <Reveal key={title} delay={index * 0.08}><article className="approach-card"><span className="approach-icon"><Icon size={22} /></span><h3>{title}</h3><p>{copy}</p></article></Reveal>)}</div>
          <div className="about-promise"><Check size={18} /><span><strong>Sasta + Best Kaam.</strong> No Fazool Parts Change.</span><Link to="/why-choose-us">Our values <ArrowRight size={15} /></Link></div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
