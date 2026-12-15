import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "../components/Brand";
import { business, navigation, whatsappHref } from "../data/business";

export default function Footer() {
  const quickLinks = navigation.filter((item) => ["/about", "/services", "/efi-hybrid", "/gallery", "/contact"].includes(item.to));
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Brand />
            <p>Thoughtful automotive care, specialist EFI and hybrid attention, and practical advice for every visit.</p>
            <a className="footer-whatsapp" href={whatsappHref()} target="_blank" rel="noreferrer">
              <span>Talk to our workshop</span><ArrowUpRight size={16} />
            </a>
          </div>
          <div className="footer-links">
            <h3>Explore</h3>
            {quickLinks.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          </div>
          <div className="footer-links">
            <h3>Our services</h3>
            <Link to="/services">Car AC & mechanical</Link>
            <Link to="/efi-hybrid">EFI & hybrid care</Link>
            <Link to="/specialized-services">ABS & battery</Link>
            <Link to="/services">Computer diagnosis</Link>
            <Link to="/specialized-services">Genuine parts</Link>
          </div>
          <div className="footer-contact">
            <h3>Visit or call</h3>
            <a href={`tel:${business.phoneLink}`}><Phone size={17} />{business.phone}</a>
            <span><MapPin size={17} />{business.location}</span>
            <a className="footer-map-link" href="https://maps.google.com/?q=Qazi+Khel+Bridge+Charsadda+Pakistan" target="_blank" rel="noreferrer">
              Get directions <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Brother EFI and Hybrid Auto Workshop. All Rights Reserved.</span>
          <span>Premium <i>•</i> Trusted <i>•</i> Expert</span>
        </div>
      </div>
    </footer>
  );
}
