export const SITE_NAME = "Privorn";
export const SITE_URL = "https://privorn.com";
export const SITE_ORG_ID = `${SITE_URL}/#organization`;
export const SITE_WEB_ID = `${SITE_URL}/#website`;
export const TIKTOK_URL = "https://www.tiktok.com/@privorntech";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": SITE_ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.png`,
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
