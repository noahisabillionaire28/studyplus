import { business, faq, services, areas, siteUrl, teachers } from "@/content/site";

export const orgId = `${siteUrl}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": orgId,
    name: business.name,
    description: business.description,
    url: `${siteUrl}/`,
    telephone: business.phoneE164,
    image: `${siteUrl}/opengraph-image`,
    logo: `${siteUrl}/images/study-plus-logo.png`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.streetAddress,
      addressLocality: business.city,
      addressRegion: business.state,
      postalCode: business.zip,
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", ...business.geo },
    hasMap: business.mapLink,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    areaServed: areas.cities.map((c) => ({ "@type": "City", name: `${c}, CA` })),
    knowsAbout: [
      "After-school program", "Homework help", "Math tutoring", "Private tutoring",
      "Small group tutoring", "Online tutoring", "Piano lessons", "Summer field trips",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Study Plus Services",
      itemListElement: services.map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: p.title,
          description: p.text,
          url: `${siteUrl}/#${p.id}`,
          provider: { "@id": orgId },
        },
      })),
    },
    sameAs: business.sameAs,
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name, item: `${siteUrl}${path}` },
    ],
  };
}

export function teachersSchema() {
  return [
    breadcrumbSchema("Our Teachers", "/teachers"),
    {
      "@context": "https://schema.org",
      "@graph": teachers.map((t) => ({
        "@type": "Person",
        name: t.name,
        jobTitle: t.role,
        description: t.bio,
        ...(t.photo && { image: `${siteUrl}${t.photo}` }),
        ...(t.education && { alumniOf: { "@type": "CollegeOrUniversity", name: t.education } }),
        ...(t.subjects && { knowsAbout: t.subjects.split(",").map((s) => s.trim()) }),
        worksFor: { "@type": ["EducationalOrganization", "LocalBusiness"], "@id": orgId, name: business.name },
      })),
    },
  ];
}
