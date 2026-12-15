import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./Button";
import { business, whatsappHref } from "../data/business";

export default function ContactBanner() {
  return (
    <section className="contact-banner">
      <div className="container contact-banner-inner">
        <div>
          <span className="eyebrow">LET'S GET YOU MOVING</span>
          <h2>Need an expert look at your car?</h2>
          <p>Talk to our workshop about your vehicle and the service it needs.</p>
        </div>
        <div className="contact-banner-actions">
          <Button href={whatsappHref()}>Message on WhatsApp</Button>
          <Link className="text-link text-link-light" to="/contact">
            Contact details <ArrowRight size={16} />
          </Link>
          <span className="banner-phone">{business.phone}</span>
        </div>
      </div>
    </section>
  );
}
