// Site-wide JSON-LD. Review text is copied exactly from Google; keep it in sync
// with the reviews shown in GoogleReviews.tsx. No prices anywhere, by design.
const SITE = "https://www.ahamedwebstudio.lk";

const REVIEWS: { author: string; org?: boolean; text: string }[] = [
  {
    author: "Sajid Ifham",
    text: "I recently got my e-commerce website done by Ahamed Web Studio, and I’m truly impressed! Ahamed did an excellent job crafting the website exactly to our expectations. He’s very responsive, detail-oriented, and fully committed to delivering on time without compromising quality. Highly recommended for anyone looking for a professional and reliable web developer!",
  },
  {
    author: "Ambrin Uwais",
    text: "Working with Ahmed was such a smooth and pleasant experience. He created three websites for my brands and really took the time to understand what I wanted. I loved how he did his own research and came up with something so visually attractive and well thought out. He was always helpful, patient, and easy to communicate with. Definitely someone I’d recommend.",
  },
  {
    author: "Mafaza Razeek",
    text: "I am very happy with the service provided by Ahamed Web Studio. Ahamed was professional, patient and attentive to my ideas throughout the process. He understood the vision of Ignite the Soul and created a website that represents my brand beautifully. He was responsive, supportive and willing to make the necessary changes until I was completely satisfied. I truly appreciate his dedication and attention to detail. I highly recommend Ahamed Web Studio to anyone looking for reliable and professional website-design services. Thank you for bringing my vision to life!",
  },
  {
    author: "Uthpala Pathirana",
    text: "When I reached Ahamed, he quickly attended to my work discussing my requirements and expectations — I was impressed with how service oriented he was. Within a very few days he delivered the work, my jaw was literally dropped! He had done the website up to international level. Worth every penny and you won’t regret it!!!",
  },
  {
    author: "Hanisha Hayath",
    text: "I had a wonderful experience working with you on my website. You did an excellent job, and the whole process was smooth and convenient from start to finish. I truly appreciate your professionalism, creativity, and attention to detail. Highly recommended!",
  },
  {
    author: "North Collective",
    org: true,
    text: "Ahamed Web Studio delivered an outstanding e-commerce website for North Collective. The team was highly responsive, understood our vision perfectly, and created a fast, premium-looking website that exceeded our expectations. Highly recommended for anyone looking for a professional and reliable web development partner.",
  },
];

const SERVICES = [
  { name: "Online stores", description: "From WhatsApp ordering to full checkout and payments.", url: `${SITE}/online-stores` },
  { name: "Business websites", description: "Sites that build trust and bring in enquiries." },
  { name: "Platforms and web apps", description: "Custom systems for when a website isn't enough." },
  { name: "Apps and products", description: "Our own products, live on app stores.", url: `${SITE}/prayerstop` },
  { name: "White-label development", description: "Design and development for agencies in the UK and Dubai." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Ahamed Web Studio",
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#business` },
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#founder`,
      name: "Ahamed Najman",
      jobTitle: "Computer Systems Engineer",
      image: `${SITE}/najman.jpeg`,
      worksFor: { "@id": `${SITE}/#business` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#business`,
      name: "Ahamed Web Studio",
      url: SITE,
      image: `${SITE}/og-home.jpg`,
      logo: `${SITE}/logo.png`,
      description:
        "Design and development studio in Colombo. Online stores, business websites and custom platforms, planned and engineered to grow your business, for clients in Sri Lanka and abroad.",
      telephone: "+94717411188",
      email: "hello@ahamedwebstudio.lk",
      founder: { "@id": `${SITE}/#founder` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Colombo",
        addressCountry: "LK",
      },
      areaServed: [
        { "@type": "Country", name: "Sri Lanka" },
        { "@type": "Place", name: "Worldwide" },
      ],
      knowsAbout: ["Web design", "Web development", "E-commerce", "Next.js", "Sanity CMS", "Mobile apps"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: SERVICES.map((sv) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", ...sv },
        })),
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        bestRating: "5",
        reviewCount: REVIEWS.length,
      },
      review: REVIEWS.map((r) => ({
        "@type": "Review",
        author: { "@type": r.org ? "Organization" : "Person", name: r.author },
        reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
        reviewBody: r.text,
      })),
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
