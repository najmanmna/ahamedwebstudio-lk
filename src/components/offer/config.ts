// Year-End Online Store Package: every figure, link and line of offer copy lives here.

/** 31 Dec 2026, 23:59 Sri Lanka time (UTC+05:30). */
export const OFFER_DEADLINE = new Date("2026-12-31T23:59:00+05:30").getTime();

export const OFFER_PATH = "/year-end-offer";

export const PRICE_WAS = "LKR 130,000";
export const PRICE_NOW = "LKR 95,000";
export const PRICE_SAVE = "Save LKR 35,000";

export const OFFER_WA_LINK =
  "https://wa.me/94717411188?text=Hi%2C%20I%27m%20interested%20in%20the%20Year-End%20Store%20Offer";

export const HEADLINE_1 = "Your Online Store.";
export const HEADLINE_2 = "Ready Before Avurudu.";
export const SUBHEAD =
  "A complete, custom-designed e-commerce website. Built, launched and supported, for one upfront price.";
export const CTA_LABEL = "Message Us on WhatsApp to Book Your Spot";
export const SCARCITY = "Only 5 Projects for January";

/** Everything is part of the package price, so nothing is labelled "free". */
export const INCLUDED = [
  { id: "domain", text: "1 Year Domain + Hosting" },
  { id: "payments", text: "KOKO or Mintpay Payment Integration" },
  { id: "support", text: "3 Months Support" },
  { id: "checkout", text: "Guest Checkout, COD & Bank Transfer" },
  { id: "design", text: "100% Custom Design, Not a Template" },
] as const;

/** Real homepage captures in /public/offer. Use a new filename when replacing one, so image caches refresh. */
export const STORES = [
  { name: "Elvyn Store", href: "https://elvynstore.com", domain: "elvynstore.com", image: "/offer/elvyn-store.jpg" },
  { name: "Elda", href: "https://elda.lk", domain: "elda.lk", image: "/offer/elda.jpg" },
  { name: "The Balanced Pantry", href: "https://thebalancedpantry.lk", domain: "thebalancedpantry.lk", image: "/offer/the-balanced-pantry.jpg" },
  { name: "Ambrins Fabrics", href: "https://ambrinsfabrics.lk", domain: "ambrinsfabrics.lk", image: "/offer/ambrins-fabrics.jpg" },
];

// TODO before going live: replace the bracketed figures.
export const FAQS = [
  {
    q: "What happens to domain and hosting after the first year?",
    a: "The first year of domain and hosting is included free. After that, renewal is approximately LKR [X],000/year depending on your plan. We'll remind you before it's due, and you're never locked in.",
  },
  {
    q: "What happens after the 3 months of free support ends?",
    a: "Your site keeps running exactly as built. A custom site doesn't break on its own. After 3 months, small fixes or content changes can be handled on a pay-as-you-go basis, or you can opt into an ongoing monthly maintenance plan if you'd like us on standby.",
  },
  {
    q: "Do I have to pay for maintenance?",
    a: "No, it's optional. Most clients don't need it day-to-day. If you'd like us actively monitoring uptime/security and handling regular content updates, our maintenance retainer is LKR [4],000–[8],000/month depending on scope.",
  },
];
