export const SITE_NAME = "Assignment Buddy";
export const HOME_TITLE = "Assignment Buddy | Assignment Guidance & Academic Support Sri Lanka";
export const HOME_DESCRIPTION = "Get academic assignment guidance, ICT project support, presentation assistance, and study mentoring for ICBT, ESOFT, and other university students in Sri Lanka.";

export function resolveSiteUrl(value) {
  if (!value?.trim()) return null;
  let url;
  try { url = new URL(value.trim()); } catch { throw new Error("SITE_URL must be the public HTTPS origin, without a path, query, or credentials."); }
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if ((url.protocol !== "https:" && !(local && url.protocol === "http:")) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) throw new Error("SITE_URL must be the public HTTPS origin, without a path, query, or credentials.");
  return url.origin;
}

export const siteUrl = resolveSiteUrl(process.env.SITE_URL);

export function pageMetadata({ title, description, path = "/" }, origin = siteUrl) {
  const url = origin ? new URL(path, origin).href : null;
  const images = origin ? [{ url: new URL("/images/hero/student-hero.png", origin).href, width: 2048, height: 1366, alt: "University student holding a laptop" }] : [];
  return {
    title, description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: { type: "website", locale: "en_LK", siteName: SITE_NAME, title, description, ...(url ? { url } : {}), ...(images.length ? { images } : {}) },
    twitter: { card: images.length ? "summary_large_image" : "summary", title, description, ...(images.length ? { images } : {}) },
  };
}

export function publicSitemap(origin = siteUrl) {
  return origin ? ["/", "/submit-request"].map((path) => ({ url: new URL(path, origin).href })) : [];
}

export function robotsRules(origin = siteUrl) {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, ...(origin ? { sitemap: new URL("/sitemap.xml", origin).href } : {}) };
}

export function organizationData(origin = siteUrl) {
  return {
    "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME,
    description: "Independent academic guidance, ICT project mentoring, and presentation support for university students in Sri Lanka.",
    telephone: "+94761015198", areaServed: { "@type": "Country", name: "Sri Lanka" },
    ...(origin ? { "@id": `${origin}/#organization`, url: `${origin}/`, logo: `${origin}/images/logo/logo.jpg` } : {}),
  };
}
