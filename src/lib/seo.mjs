export const SITE_NAME = "Assignment Buddy";
export const HOME_TITLE = "Assignment Help Sri Lanka | Assignment Buddy";
export const HOME_DESCRIPTION = "Get personalized assignment guidance, ICT project support and final-year project mentoring for ICBT, ESOFT and university students across Sri Lanka.";

export function resolveSiteUrl(value, { production = false } = {}) {
  if (!value?.trim()) return null;
  let url;
  try { url = new URL(value.trim()); } catch { throw new Error("SITE_URL must be the public HTTPS origin, without a path, query, or credentials."); }
  const hostname = url.hostname.replace(/\.$/, "");
  const local = hostname === "localhost" || hostname.endsWith(".localhost") || /^127(?:\.\d{1,3}){3}$/.test(hostname) || hostname === "[::1]";
  if ((url.protocol !== "https:" && !(local && url.protocol === "http:")) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) throw new Error("SITE_URL must be the public HTTPS origin, without a path, query, or credentials.");
  return production && local ? null : url.origin;
}

export const siteUrl = resolveSiteUrl(process.env.SITE_URL, { production: process.env.NODE_ENV === "production" });

export function pageMetadata({ title, description, path = "/" }, origin = siteUrl) {
  const url = origin ? new URL(path, origin).href : null;
  const images = origin ? [{ url: new URL("/images/hero/student-hero.webp", origin).href, width: 1600, height: 872, alt: "University student working on a laptop surrounded by open textbooks" }] : [];
  return {
    title, description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: { type: "website", locale: "en_LK", siteName: SITE_NAME, title, description, ...(url ? { url } : {}), ...(images.length ? { images } : {}) },
    twitter: { card: images.length ? "summary_large_image" : "summary", title, description, ...(images.length ? { images } : {}) },
  };
}

export function publicSitemap(origin = siteUrl) {
  return origin ? [{ url: new URL("/", origin).href }] : [];
}

export function robotsRules(origin = siteUrl) {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, ...(origin ? { sitemap: new URL("/sitemap.xml", origin).href } : {}) };
}

export function homepageStructuredData(origin = siteUrl) {
  const homeUrl = origin ? new URL("/", origin).href : null;
  const areaServed = { "@type": "Country", name: "Sri Lanka" };
  const organization = {
    "@type": "Organization",
    name: SITE_NAME,
    description: "Independent academic guidance, ICT project mentoring, and presentation support for university students in Sri Lanka.",
    telephone: "+94761015198",
    email: "support@assignmentshelps.works",
    areaServed,
    ...(homeUrl && {
      "@id": `${homeUrl}#organization`,
      url: homeUrl,
      logo: new URL("/images/logo/logo.webp", homeUrl).href,
    }),
  };

  const graph = [organization];
  if (homeUrl) {
    const provider = { "@id": organization["@id"] };
    graph.push(
      {
        "@type": "WebSite",
        "@id": `${homeUrl}#website`,
        url: homeUrl,
        name: SITE_NAME,
        inLanguage: "en",
        publisher: provider,
      },
      {
        "@type": "Service",
        "@id": `${homeUrl}#academic-support-service`,
        url: `${homeUrl}#services`,
        name: "Academic & Technical Support",
        serviceType: "University assignment guidance and technical project mentoring",
        description: HOME_DESCRIPTION,
        provider,
        areaServed,
      },
    );
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
