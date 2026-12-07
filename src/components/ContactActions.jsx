import { Phone, MessageCircle, Navigation } from "lucide-react";
import { primaryPhone, whatsappLink, directionsLink } from "../data/business.js";

export function CallButton({ className = "", label = "Call Now" }) {
  return (
    <a href={`tel:${primaryPhone.tel}`} className={`btn btn-primary ${className}`}>
      <Phone size={20} aria-hidden="true" />
      {label}
    </a>
  );
}

export function WhatsAppButton({ className = "", label = "WhatsApp" }) {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-outline ${className}`}
    >
      <MessageCircle size={20} aria-hidden="true" />
      {label}
    </a>
  );
}

export function DirectionsButton({ className = "", label = "Get Directions" }) {
  return (
    <a
      href={directionsLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-outline ${className}`}
    >
      <Navigation size={20} aria-hidden="true" />
      {label}
    </a>
  );
}

/** Call + WhatsApp pair used in the hero and CTA bands. */
export default function ContactActions({ className = "" }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <CallButton />
      <WhatsAppButton label="WhatsApp Us" />
    </div>
  );
}
