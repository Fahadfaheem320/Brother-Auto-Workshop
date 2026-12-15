export const business = {
  name: "Brother EFI & Hybrid",
  fullName: "Brother EFI and Hybrid Auto Workshop",
  phone: "0317-9904292",
  phoneLink: "+923179904292",
  whatsappLink: "https://wa.me/923179904292",
  location: "Qazi Khel Bridge, Charsadda, Pakistan",
  tagline: "Premium. Trusted. Expert.",
  promise: "Sasta + Best Kaam, No Fazool Parts Change.",
  whatsappMessage:
    "Assalam-o-Alaikum! I want to inquire about your automotive services.",
};

export const whatsappHref = (message = business.whatsappMessage) =>
  `${business.whatsappLink}?text=${encodeURIComponent(message)}`;

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "EFI & Hybrid", to: "/efi-hybrid" },
  { label: "Specialized", to: "/specialized-services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Why Us", to: "/why-choose-us" },
  { label: "Contact", to: "/contact" },
];
