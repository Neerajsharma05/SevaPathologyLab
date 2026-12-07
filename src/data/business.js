/**
 * Single source of truth for business details.
 * Edit ONLY this file to update contact info, hours, etc.
 *
 * Items marked VERIFY come from the supplied banner or are unconfirmed and
 * must be approved by the owner before launch (PRD section 13).
 * Anything set to `null` is simply NOT shown on the site (no invented info).
 */

import heroImg from "../assets/images/heroImage.jpg";
import auther from "../assets/images/auther.png";  
export const business = {
  name: "SEVA PATHOLOGY",
  tagline: "Pathology Laboratory",
  // image used in the hero section; must be a real, owner-approved photo
  heroImage: heroImg,
  autherImage: auther, // VERIFY: must be a real, owner-approved photo 

  // Proprietor is shown in the About section only when `showProprietor` is true.
  proprietor: "Baijnath Gupta",
  showProprietor: false, // VERIFY: owner must approve publishing the name

  address: {
    line1: "Shop No. 6, Medico Market",
    landmark: "In front of CHC, Beside PNB Bank (East)",
    locality: "Semariyawan",
    district: "Sant Kabir Nagar",
    state: "Uttar Pradesh",
    pin: "272126",
  },

  // `tel` is used for the dialler, `display` for what people read.
  phones: [
    { display: "70814 64140", tel: "+917081464140" },
    { display: "88748 92212", tel: "+918874892212" },
  ],

  // VERIFY: confirm which number is the official WhatsApp number.
  whatsapp: {
    number: "917081464140", // country code + number, no "+" or spaces
    display: "70814 64140",
    message:
      "Namaste, I would like to enquire about a test at SEVA PATHOLOGY. Could you please help me?",
  },

  email: "sevapathology@gmail.com",

  // VERIFY: opening hours. Example format once confirmed:
  // hours: [{ days: "Monday – Saturday", time: "8:00 AM – 8:00 PM" }, { days: "Sunday", time: "Closed" }],
  hours: null,

  // VERIFY: fill these with approved plain-text answers; FAQs appear automatically when set.
  sampleCollection: null, // e.g. "Home sample collection is available. Please call to book."
  reportDelivery: null, // e.g. "Reports are available at the lab and on WhatsApp."
  paymentOptions: null, // e.g. "Cash and UPI accepted."

  // Real, owner-approved photos only. Put files in /public/images and list them:
  // photos: [{ src: "/images/reception.jpg", alt: "Reception area of SEVA PATHOLOGY", width: 1200, height: 800 }]
  photos: [],

  // VERIFY: ask the owner to confirm the exact pin, then paste the "Share > Copy link" URL below.
  map: {
    query: "SEVA PATHOLOGY, Medico Market, Semariyawan, Sant Kabir Nagar, Uttar Pradesh 272126",
    directionsUrl: null, // if null, a search-based link is generated from `query`
  },
};

export const primaryPhone = business.phones[0];

export const fullAddress = [
  business.address.line1,
  business.address.landmark,
  business.address.locality,
  `${business.address.district}, ${business.address.state} – ${business.address.pin}`,
].join(", ");

export const whatsappLink = `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(
  business.whatsapp.message
)}`;

export const directionsLink =
  business.map.directionsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.map.query)}`;

export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  business.map.query
)}&output=embed`;
