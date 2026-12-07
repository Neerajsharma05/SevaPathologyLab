import { business, mapEmbedSrc } from "../data/business.js";

export default function MapSection() {
  return (
    <div className="overflow-hidden rounded-xl border border-line">
      <iframe
        title={`Map showing the location of ${business.name}`}
        src={mapEmbedSrc}
        className="block h-72 w-full sm:h-96"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
