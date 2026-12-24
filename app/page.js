import HomeClient from "@/components/HomeClient";

export const metadata = {
  alternates: { canonical: "/" },
};

// Plain JSON-LD in the page's HTML. Every fact here is also written in visible text on the site.
// No FAQPage markup: Google stopped showing FAQ results on May 7, 2026, and it does not help AI answers.
const realEstateAgentSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": "https://www.solomonhomeservices.com/#business",
  name: "Solomon Home Services",
  alternateName: "Mark Solomon, REALTOR®",
  url: "https://www.solomonhomeservices.com/",
  image: "https://www.solomonhomeservices.com/mark-solomon-headshot-640.jpg",
  telephone: "+1-816-853-5467",
  email: "mark@solomonhomeservices.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Longmont",
    addressRegion: "CO",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Longmont, CO" },
    { "@type": "City", name: "Boulder, CO" },
    { "@type": "City", name: "Loveland, CO" },
    { "@type": "City", name: "Fort Collins, CO" },
    { "@type": "City", name: "Broomfield, CO" },
    { "@type": "AdministrativeArea", name: "Denver metro area, CO" },
  ],
  parentOrganization: { "@type": "Organization", name: "Real Broker, LLC" },
  employee: {
    "@type": "Person",
    "@id": "https://www.solomonhomeservices.com/#mark-solomon",
    name: "Mark Solomon",
    jobTitle: "REALTOR®",
    award: [
      "National Association of REALTORS® Good Neighbor Award, 2019",
      "Missouri Association of REALTORS® Good Neighbor Award, 2017",
    ],
    sameAs: ["https://www.nar.realtor/good-neighbor-awards/easing-the-path-to-civilian-life"],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateAgentSchema) }}
      />
      <HomeClient />
    </>
  );
}
