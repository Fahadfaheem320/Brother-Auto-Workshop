import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import EfiHybrid from "../pages/EfiHybrid";
import SpecializedServices from "../pages/SpecializedServices";
import Gallery from "../pages/Gallery";
import WhyChooseUs from "../pages/WhyChooseUs";
import Contact from "../pages/Contact";

const pageTitles: Record<string, string> = {
  "/": "Brother EFI & Hybrid Auto Workshop | Charsadda",
  "/about": "About Us | Brother EFI & Hybrid Auto Workshop",
  "/services": "Automotive Services | Brother EFI & Hybrid",
  "/efi-hybrid": "EFI & Hybrid Specialist | Brother Auto Workshop",
  "/specialized-services": "Specialized Services & Parts | Brother Auto Workshop",
  "/gallery": "Workshop Gallery | Brother EFI & Hybrid",
  "/why-choose-us": "Why Choose Us | Brother EFI & Hybrid",
  "/contact": "Contact & Location | Brother EFI & Hybrid",
};

function RouteContent() {
  const location = useLocation();

  useEffect(() => {
    document.title = pageTitles[location.pathname] ?? pageTitles["/"];
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        `${document.title}. EFI, hybrid, diagnostics and automotive care in Charsadda, Pakistan.`,
      );
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <>
      <Header />
      <AnimatePresence mode="wait">
        <motion.main key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/efi-hybrid" element={<EfiHybrid />} />
            <Route path="/specialized-services" element={<SpecializedServices />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/why-choose-us" element={<WhyChooseUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return <RouteContent />;
}
