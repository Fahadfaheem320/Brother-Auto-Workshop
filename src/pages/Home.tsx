import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, BadgeCheck, BatteryCharging, Check, ChevronRight, MapPin, Sparkles, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ContactBanner from "../components/ContactBanner";
import { Reveal } from "../components/Motion";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { business, whatsappHref } from "../data/business";
import { services } from "../data/services";

const specialties = [
  { icon: BatteryCharging, title: "EFI & hybrid expertise", copy: "Focused support for modern electronic and hybrid vehicle systems.", to: "/efi-hybrid" },
  { icon: Sparkles, title: "Diagnostics that inform", copy: "A proper check helps guide the next step before work begins.", to: "/specialized-services" },
  { icon: Wrench, title: "Honest workshop care", copy: "Practical recommendations, with no unnecessary parts changes.", to: "/why-choose-us" },
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-grid" />
        <div className="container home-hero-inner">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.78 }}>
            <div className="hero-kicker"><span className="kicker-line" />{business.tagline}</div>
            <h1>Expert EFI &<br /><em>Hybrid</em> Auto Care</h1>
            <p className="hero-lead">Premium automotive solutions, backed by trusted expertise and a practical approach to every repair.</p>
            <div className="hero-actions">
              <Button to="/services">Explore our services</Button>
              <Button href={whatsappHref()} variant="outline">Contact our team</Button>
            </div>
            <div className="hero-proof">
              <span><BadgeCheck size={17} />EFI & hybrid specialist</span>
              <span><MapPin size={16} />Charsadda, Pakistan</span>
            </div>
          </motion.div>
          <motion.div
            className="hero-vehicle-card"
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
          >
            <span className="vehicle-card-overline">YOUR CAR, OUR CARE</span>
            <h2>Precision in every detail.</h2>
            <div className="hero-car-image-wrap">
              <img src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=90" alt="Modern white sedan ready for expert workshop care" />
            </div>
            <div className="vehicle-card-foot"><span>EFI <i>•</i> HYBRID <i>•</i> MECHANICAL</span><Link to="/about" aria-label="Discover our workshop"><ArrowRight size={17} /></Link></div>
          </motion.div>
          <a className="hero-scroll" href="#workshop-services"><span>Scroll to discover</span><ArrowDown size={16} /></a>
        </div>
        <div className="hero-side-label">QAZI KHEL BRIDGE · CHARSADDA</div>
      </section>

      <section className="brand-strip">
        <div className="container brand-strip-inner">
          <span>THE WORKSHOP FOR</span>
          <strong>EFI DIAGNOSTICS</strong><i />
          <strong>HYBRID SYSTEMS</strong><i />
          <strong>EVERYDAY AUTO CARE</strong>
        </div>
      </section>

      <section className="section services-preview" id="workshop-services">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="WHAT WE DO" title="Complete care. Specialist knowledge." description="From a routine check to complex hybrid diagnostics, get practical help for the car you depend on." />
            <Link className="text-link section-all-link" to="/services">All services <ArrowRight size={16} /></Link>
          </div>
          <div className="service-grid home-service-grid">
            {services.slice(0, 4).map((service, index) => <ServiceCard key={service.title} service={service} index={index} />)}
          </div>
        </div>
      </section>

      <section className="section dark-section home-specialty">
        <div className="container specialty-layout">
          <Reveal className="specialty-image-wrap">
            <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1100&q=90" alt="High-voltage hybrid vehicle battery technology" loading="lazy" />
            <div className="image-caption"><span className="caption-dot" />SPECIALIST HYBRID CARE</div>
            <div className="image-index">01 <span>/</span> 03</div>
          </Reveal>
          <div className="specialty-copy">
            <Reveal>
              <SectionHeading eyebrow="ADVANCED VEHICLES, UNDERSTOOD" title="Hybrid know-how for the road ahead." description="Modern vehicles need more than guesswork. We pay close attention to EFI, hybrid batteries and the systems behind the dashboard lights." light />
            </Reveal>
            <div className="specialty-list">
              {["Hybrid battery inspection", "EFI and system diagnosis", "Clear, repair-first recommendations"].map((item) => (
                <Reveal key={item}><div className="specialty-list-item"><Check size={16} />{item}</div></Reveal>
              ))}
            </div>
            <Button to="/efi-hybrid" variant="outline">Explore EFI & hybrid</Button>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="THE BROTHER APPROACH" title="Good work starts with good advice." description="A dependable visit should leave you clearer about your car, its condition and what genuinely needs attention." />
            <Link className="text-link section-all-link" to="/why-choose-us">Why choose us <ArrowRight size={16} /></Link>
          </div>
          <div className="value-grid">
            {specialties.map(({ icon: Icon, title, copy, to }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <Link to={to} className="value-card">
                  <span className="value-icon"><Icon size={22} /></span>
                  <h3>{title}</h3><p>{copy}</p>
                  <span className="value-arrow"><ChevronRight size={17} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="parts-band">
        <div className="container parts-band-inner">
          <div><span className="eyebrow">PARTS WITH PURPOSE</span><h2>“No Fazool Parts Change.”</h2><p>We focus on the right repair and parts that fit the job, not unnecessary replacements.</p></div>
          <Button to="/specialized-services" variant="light">Explore parts & specialties</Button>
        </div>
      </section>

      <section className="section visit-section">
        <div className="container visit-card">
          <div className="visit-copy"><span className="eyebrow">YOUR LOCAL WORKSHOP</span><h2>Expert attention, close to home.</h2><p>Find Brother EFI & Hybrid Auto Workshop at Qazi Khel Bridge in Charsadda. Get in touch before your visit.</p><Button to="/contact">Plan your visit</Button></div>
          <div className="visit-address"><span className="address-icon"><MapPin size={21} /></span><div><span>VISIT US</span><strong>{business.location}</strong><a href="https://maps.google.com/?q=Qazi+Khel+Bridge+Charsadda+Pakistan" target="_blank" rel="noreferrer">Open in Google Maps <ArrowRight size={15} /></a></div></div>
          <div className="visit-checks"><span><Check size={15} />EFI & hybrid support</span><span><Check size={15} />Clear recommendations</span></div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
