import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Service } from "../data/services";

export default function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const Icon = service.icon;
  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay: (index % 4) * 0.07 }}
      whileHover={{ y: -7 }}
    >
      <Link to="/contact" className="service-card-link" aria-label={`Ask about ${service.title}`}>
        <div className="service-card-image">
          <img src={service.image} alt="" loading="lazy" />
          <span className="service-card-category">{service.category}</span>
        </div>
        <div className="service-card-content">
          <span className="service-icon"><Icon size={20} strokeWidth={1.7} /></span>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <span className="text-link">Learn more <ArrowUpRight size={15} /></span>
        </div>
      </Link>
    </motion.article>
  );
}
