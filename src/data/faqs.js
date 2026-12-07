import { business, fullAddress } from "./business.js";

/**
 * FAQs are built only from confirmed facts.
 * Entries tied to `business.js` fields appear automatically once those fields are filled in;
 * unknown answers are omitted (PRD section 5).
 */
const hoursText = business.hours
  ? business.hours.map((h) => `${h.days}: ${h.time}`).join(". ")
  : null;

export const faqs = [
  {
    q: "Where is SEVA PATHOLOGY located?",
    a: `${fullAddress}.`,
  },
  {
    q: "How can I ask about a test or its availability?",
    a: `Please call ${business.phones.map((p) => p.display).join(" or ")}, or send a message on WhatsApp. The lab team can tell you whether a test is available.`,
  },
  hoursText && { q: "What are the opening hours?", a: hoursText },
  business.sampleCollection && {
    q: "Is sample collection available?",
    a: business.sampleCollection,
  },
  business.reportDelivery && {
    q: "How will I receive my report?",
    a: business.reportDelivery,
  },
  business.paymentOptions && {
    q: "Which payment options are available?",
    a: business.paymentOptions,
  },
  {
    q: "Can the website give medical advice?",
    a: "No. Information on this website is general. Please follow the instructions of your doctor and the lab for test preparation and for understanding your results.",
  },
].filter(Boolean);
