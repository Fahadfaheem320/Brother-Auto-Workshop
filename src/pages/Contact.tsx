import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Clock3, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import Button from "../components/Button";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/Motion";
import { business, whatsappHref } from "../data/business";

export default function Contact() {
  const [whatsappMessage, setWhatsappMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const inquiry = `Assalam-o-Alaikum! I would like to inquire about your automotive services.\n\nName: ${name}\nPhone: ${phone}\nSubject: ${subject}\nMessage: ${message}`;
    setWhatsappMessage(whatsappHref(inquiry));
  };

  return (
    <>
      <PageHero
        eyebrow="CONTACT THE WORKSHOP"
        title="Let’s talk about your car."
        description="Ask a question, plan a visit or share what your vehicle is doing. We’ll help you find the next step."
        image="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="contact-main-section">
        <div className="container contact-main-grid">
          <div className="contact-details">
            <Reveal><span className="eyebrow">WE'RE HERE TO HELP</span><h2>Get in touch with Brother.</h2><p>Reach out directly or send a few details using the form. Your message opens in WhatsApp so you can review it before sending.</p></Reveal>
            <div className="contact-info-list">
              <Reveal><a className="contact-info-card" href={`tel:${business.phoneLink}`}><span className="contact-info-icon"><Phone size={20} /></span><span><small>CALL THE WORKSHOP</small><strong>{business.phone}</strong><i>Tap to call <ArrowRight size={14} /></i></span></a></Reveal>
              <Reveal delay={0.06}><a className="contact-info-card" href={whatsappHref()} target="_blank" rel="noreferrer"><span className="contact-info-icon"><MessageCircle size={20} /></span><span><small>WHATSAPP</small><strong>{business.phone}</strong><i>Start a conversation <ArrowRight size={14} /></i></span></a></Reveal>
              <Reveal delay={0.12}><a className="contact-info-card" href="https://maps.google.com/?q=Qazi+Khel+Bridge+Charsadda+Pakistan" target="_blank" rel="noreferrer"><span className="contact-info-icon"><MapPin size={20} /></span><span><small>WORKSHOP LOCATION</small><strong>{business.location}</strong><i>Get directions <ArrowRight size={14} /></i></span></a></Reveal>
              <Reveal delay={0.18}><a className="contact-info-card" href="tel:+923179904292"><span className="contact-info-icon"><Phone size={20} /></span><span><small>ELECTRICIAN · YASIR ALI</small><strong>0317-9904292</strong><i>Tap to call <ArrowRight size={14} /></i></span></a></Reveal>
              <Reveal delay={0.24}><a className="contact-info-card" href="tel:+923038408948"><span className="contact-info-icon"><Phone size={20} /></span><span><small>MECHANIC · NOMAN JAN</small><strong>03038408948</strong><i>Tap to call <ArrowRight size={14} /></i></span></a></Reveal>
            </div>
            <div className="contact-note"><Clock3 size={18} /><span><strong>Planning a visit?</strong> Please call or message first to check in with the workshop.</span></div>
          </div>
          <Reveal className="contact-form-wrap">
            <div className="contact-form-heading"><span className="eyebrow">SEND AN INQUIRY</span><h2>How can we help?</h2><p>Fill in the details below to prepare a WhatsApp message.</p></div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>Your name<input type="text" name="name" placeholder="e.g. Ahmad Khan" autoComplete="name" required maxLength={80} /></label>
                <label>Phone number<input type="tel" name="phone" placeholder="03179904292" autoComplete="tel" pattern="[+]?[0-9]{7,15}" title="Enter 7 to 15 digits, optionally prefixed with +" required /></label>
              </div>
              <label>What can we help with?
                <select name="subject" defaultValue="" required>
                  <option value="" disabled>Select a service</option>
                  <option>EFI & hybrid services</option>
                  <option>Car AC or mechanical repair</option>
                  <option>Computer diagnosis</option>
                  <option>Parts inquiry</option>
                  <option>Other vehicle concern</option>
                </select>
              </label>
              <label>Tell us a little more<textarea name="message" rows={4} placeholder="Share your vehicle model and what you have noticed..." required maxLength={1200} /></label>
              {whatsappMessage ? (
                <div className="form-success" role="status"><CheckCircle2 size={19} /><span>Your inquiry is ready. Review and send it in WhatsApp.</span><a href={whatsappMessage} target="_blank" rel="noreferrer">Open WhatsApp <ArrowRight size={15} /></a></div>
              ) : (
                <button className="button button-gold form-submit" type="submit"><span>Prepare WhatsApp message</span><Send size={16} /></button>
              )}
              <small className="form-privacy">Your message is not sent until you review and press send in WhatsApp.</small>
            </form>
          </Reveal>
        </div>
      </section>
      <section className="contact-map-section">
        <div className="container"><div className="map-heading"><div><span className="eyebrow">FIND THE WORKSHOP</span><h2>Visit us in Charsadda.</h2></div><Button href="https://maps.google.com/?q=Qazi+Khel+Bridge+Charsadda+Pakistan" variant="outline">Open directions</Button></div></div>
        <div className="map-frame"><iframe title="Map showing Qazi Khel Bridge, Charsadda" src="https://maps.google.com/maps?q=Qazi%20Khel%20Bridge%2C%20Charsadda%2C%20Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      </section>
    </>
  );
}
