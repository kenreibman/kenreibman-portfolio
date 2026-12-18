import { EMAIL, NAME, profiles, STUDIO } from "./profile";
import { SITE_URL } from "./seo";

export function profileSchema() {
  const website = `${SITE_URL}/#website`;
  const person = `${SITE_URL}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": website,
        name: NAME,
        alternateName: "Reibman",
        url: SITE_URL,
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        name: NAME,
        url: SITE_URL,
        isPartOf: { "@id": website },
        mainEntity: { "@id": person },
        dateModified: new Date().toISOString(),
      },
      {
        "@type": "Person",
        "@id": person,
        name: NAME,
        givenName: "Ken",
        familyName: "Reibman",
        jobTitle: "Founder",
        worksFor: { "@type": "Organization", name: "Kenstera", url: STUDIO },
        email: EMAIL,
        telephone: "+1-929-357-9256",
        url: SITE_URL,
        image: `${SITE_URL}/images/ken.webp`,
        knowsAbout: ["user experience", "bespoke design", "software engineering", "artificial intelligence", "web development"],
        sameAs: profiles.map(({ href }) => href),
      },
    ],
  };
}
