import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import PageHero from "../components/PageHero";
import { Reveal } from "../components/Motion";
import SectionHeading from "../components/SectionHeading";
import { galleryItems } from "../data/services";

const categories = ["All", ...Array.from(new Set(galleryItems.map((item) => item.category)))];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const items = galleryItems
    .map((item, index) => ({ ...item, originalIndex: index }))
    .filter((item) => activeCategory === "All" || item.category === activeCategory);
  const current = activeImage === null ? null : galleryItems[activeImage];

  useEffect(() => {
    if (activeImage === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowRight") setActiveImage((index) => index === null ? null : (index + 1) % galleryItems.length);
      if (event.key === "ArrowLeft") setActiveImage((index) => index === null ? null : (index - 1 + galleryItems.length) % galleryItems.length);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeImage]);

  return (
    <>
      <PageHero
        eyebrow="WORKSHOP GALLERY"
        title="A closer look at automotive care."
        description="Explore the vehicles, equipment and automotive details that inspire our work."
        image="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=2000&q=90"
      />
      <section className="section gallery-section">
        <div className="container">
          <div className="section-topline"><SectionHeading eyebrow="IN AND AROUND THE WORKSHOP" title="Built around the details." description="A visual collection of automotive technology and workshop inspiration." /><span className="gallery-count">{items.length.toString().padStart(2, "0")} <i>IMAGES</i></span></div>
          <div className="gallery-filters" role="group" aria-label="Filter gallery by category">
            {categories.map((category) => <button key={category} type="button" className={activeCategory === category ? "gallery-filter active" : "gallery-filter"} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
          <div className="gallery-grid">
            {items.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 0.05}>
                <button className={`gallery-tile gallery-tile-${index % 6}`} type="button" onClick={() => setActiveImage(item.originalIndex)} aria-label={`View image: ${item.title}`}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="gallery-tile-overlay"><span><small>{item.category}</small><strong>{item.title}</strong></span><i><Expand size={18} /></i></span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <AnimatePresence>
        {current && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveImage(null); }}>
            <button type="button" className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Close image"><X size={23} /></button>
            <button type="button" className="lightbox-control lightbox-prev" aria-label="Previous image" onClick={() => setActiveImage((index) => index === null ? null : (index - 1 + galleryItems.length) % galleryItems.length)}><ArrowLeft size={22} /></button>
            <motion.figure key={activeImage} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              <img src={current.image} alt={current.title} />
              <figcaption><span>{current.category}</span><strong>{current.title}</strong><small>{(activeImage! + 1).toString().padStart(2, "0")} / {galleryItems.length.toString().padStart(2, "0")}</small></figcaption>
            </motion.figure>
            <button type="button" className="lightbox-control lightbox-next" aria-label="Next image" onClick={() => setActiveImage((index) => index === null ? null : (index + 1) % galleryItems.length)}><ArrowRight size={22} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
