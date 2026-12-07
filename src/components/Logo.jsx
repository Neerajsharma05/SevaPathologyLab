import { FlaskConical } from "lucide-react";
import { business } from "../data/business.js";

/**
 * Text-based logo placeholder.
 * TODO: swap for the lab's high-resolution logo (SVG/transparent PNG) once supplied.
 */
export default function Logo({ light = false }) {
  return (
    <a href="#home" className="inline-flex items-center gap-2.5" aria-label={`${business.name} – home`}>
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
          light ? "bg-white text-brand-700" : "bg-brand-700 text-white"
        }`}
      >
        <FlaskConical size={22} aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold tracking-wide ${light ? "text-white" : "text-navy-900"}`}>
          {business.name}
        </span>
        <span className={`block text-xs font-medium ${light ? "text-brand-100" : "text-muted"}`}>
          {business.tagline}
        </span>
      </span>
    </a>
  );
}
