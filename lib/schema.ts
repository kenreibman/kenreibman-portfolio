import { NAME, STUDIO } from "./profile";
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
        email: "ken@kenstera.com",
        telephone: "+1-929-357-9256",
        url: SITE_URL,
        knowsAbout: ["web design", "law firm automation", "marketing"],
        sameAs: [
          "https://github.com/kenreibman",
          "https://www.linkedin.com/in/kenreibman",
          `${STUDIO}/team`,
        ],
      },
    ],
  };
}
