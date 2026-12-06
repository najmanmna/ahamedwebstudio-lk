export const WA_NUMBER = "94717411188";

export function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export type Tier = {
  id: "starter" | "growth" | "pro";
  name: string;
  tagline: string;
  features: string[];
  delivery: string;
  ordering: string;
  payments: string;
  cart: boolean;
  seo: string;
  highlight?: boolean;
  /** Accent colour for this set-up (navy / coral / gold). */
  color: string;
};

export const TIERS: Tier[] = [
  {
    id: "starter",
    name: "WhatsApp Ordering Store",
    color: "#1A2848",
    tagline: "Perfect for businesses currently selling through Instagram or WhatsApp.",
    features: [
      "Browse products",
      "WhatsApp ordering",
      "Product management",
      "Sanity CMS",
      "Fully custom design",
      "Responsive",
      "Basic SEO",
    ],
    delivery: "5 days",
    ordering: "WhatsApp",
    payments: "Not included",
    cart: false,
    seo: "Basic",
  },
  {
    id: "growth",
    name: "Cart & Order Request Store",
    color: "#F25C43",
    tagline: "Perfect for businesses receiving multiple orders every day.",
    features: [
      "Everything in the WhatsApp store",
      "Shopping cart",
      "Multiple products per order",
      "Customer details form",
      "Order request sent via email",
      "Manual confirmation workflow",
      "Sanity CMS",
    ],
    delivery: "7 days",
    ordering: "Cart + email request",
    payments: "Not included",
    cart: true,
    seo: "Included",
    highlight: true,
  },
  {
    id: "pro",
    name: "Full E-commerce Store",
    color: "#C8A96E",
    tagline: "Perfect for established businesses ready for full ecommerce.",
    features: [
      "Everything in the cart store",
      "Secure online payments",
      "Payment gateway integration",
      "Automatic checkout",
      "Order confirmation",
      "Complete ecommerce workflow",
    ],
    delivery: "21 days",
    ordering: "Automatic checkout",
    payments: "Payment gateway",
    cart: true,
    seo: "Included",
  },
];
