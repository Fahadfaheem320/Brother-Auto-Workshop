import { MessageCircle } from "lucide-react";
import { whatsappHref } from "../data/business";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappHref()}
      className="whatsapp-float"
      aria-label="Chat with Brother EFI & Hybrid on WhatsApp"
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={23} />
      <span>Chat with us</span>
    </a>
  );
}
