export const SITE_NAME = "Privorn";
export const SITE_URL = "https://privorn.com";
export const SITE_ORG_ID = `${SITE_URL}/#organization`;
export const SITE_WEB_ID = `${SITE_URL}/#website`;
export const SITE_LOGO_URL = `${SITE_URL}/favicon.png`;
export const SITE_SOCIAL_IMAGE_URL = `${SITE_URL}/favicon.png`;
export const TIKTOK_URL = "https://www.tiktok.com/@privorntech";
export const SITE_EMAIL = "dev.privorn@gmail.com";
export const SITE_PHONE = "+233592787726";
export const SITE_PHONE_DISPLAY = "+233 (59) 278-7726";
export const SITE_DESCRIPTION =
  "Privorn is an independent technology company in Accra, Ghana, building its own software products and custom digital systems for businesses and organizations.";
export const SITE_ADDRESS = {
  streetAddress: "Nungua",
  addressLocality: "Accra",
  addressCountry: "GH",
} as const;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": SITE_ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: SITE_LOGO_URL,
  image: SITE_LOGO_URL,
  description: SITE_DESCRIPTION,
  email: SITE_EMAIL,
  telephone: SITE_PHONE,
  address: {
    "@type": "PostalAddress",
    ...SITE_ADDRESS,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: SITE_EMAIL,
      telephone: SITE_PHONE,
      areaServed: "GH",
      availableLanguage: ["en"],
    },
  ],
  sameAs: [TIKTOK_URL],
};

export const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_WEB_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": SITE_ORG_ID },
  inLanguage: "en",
};
