import test from "node:test";
import assert from "node:assert/strict";
import { resolveSiteUrl, pageMetadata, publicSitemap, robotsRules, homepageStructuredData, HOME_TITLE, HOME_DESCRIPTION } from "./seo.mjs";

// Reserved test-only origin, never used as the application's default domain.
const origin = "https://seo-test.invalid";

test("production URL configuration rejects credentials, paths, queries and insecure public URLs", () => {
  assert.equal(resolveSiteUrl(""), null);
  assert.equal(resolveSiteUrl(`${origin}/`), origin);
  for (const value of ["not a URL", "http://seo-test.invalid", `${origin}/path`, `${origin}?key=x`, "https://user:pass@seo-test.invalid", `${origin}#fragment`]) assert.throws(() => resolveSiteUrl(value));
});

test("local origins are available in development and omitted from production SEO", () => {
  for (const url of ["http://localhost:3000", "https://localhost.", "http://127.0.0.2", "https://[::1]"]) {
    assert.equal(resolveSiteUrl(url), new URL(url).origin);
    const productionOrigin = resolveSiteUrl(url, { production: true });
    assert.equal(productionOrigin, null);
    assert.equal(pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION }, productionOrigin).alternates, undefined);
    assert.deepEqual(publicSitemap(productionOrigin), []);
  }
  assert.equal(resolveSiteUrl(origin, { production: true }), origin);
});

test("unique canonical/social metadata uses only the configured origin", () => {
  const home = pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION }, origin);
  const request = pageMetadata({ title: "Request Guidance", description: "Request description", path: "/submit-request" }, origin);
  assert.equal(home.title, "Assignment Help Sri Lanka | Assignment Buddy");
  assert.equal(home.alternates.canonical, `${origin}/`);
  assert.equal(request.alternates.canonical, `${origin}/submit-request`);
  assert.equal(request.openGraph.url, request.alternates.canonical);
  assert.equal(request.openGraph.siteName, "Assignment Buddy");
  assert.equal(home.twitter.card, "summary_large_image");
  assert.equal(home.description, "Get personalized assignment guidance, ICT project support and final-year project mentoring for ICBT, ESOFT and university students across Sri Lanka.");
  assert.deepEqual(home.openGraph.images, [{
    url: `${origin}/images/hero/student-hero.webp`,
    width: 1600,
    height: 872,
    alt: "University student working on a laptop surrounded by open textbooks",
  }]);
  assert.deepEqual(home.twitter.images, home.openGraph.images);
  const unconfigured = pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION }, null);
  assert.equal(unconfigured.alternates, undefined); assert.equal(unconfigured.openGraph.url, undefined); assert.equal(unconfigured.openGraph.images, undefined);
});

test("sitemap exposes only public pages; robots permits crawling and excludes the API", () => {
  assert.deepEqual(publicSitemap(origin).map(({ url }) => url), [`${origin}/`]);
  assert.deepEqual(publicSitemap(null), []);
  assert.equal(robotsRules(origin).rules.allow, "/");
  assert.equal(robotsRules(origin).rules.disallow, "/api/");
  assert.equal(robotsRules(origin).sitemap, `${origin}/sitemap.xml`);
  assert.equal(robotsRules(null).sitemap, undefined);
});

test("homepage structured data links the website and service to the verified provider", () => {
  const data = homepageStructuredData(origin);
  assert.equal(data["@context"], "https://schema.org");
  const [organization, website, service] = data["@graph"];
  assert.deepEqual(data["@graph"].map((node) => node["@type"]), ["Organization", "WebSite", "Service"]);
  assert.equal(organization.url, `${origin}/`);
  assert.equal(organization.logo, `${origin}/images/logo/logo.webp`);
  assert.equal(organization.telephone, "+94761015198");
  assert.equal(organization.email, "support@assignmentshelps.works");
  assert.equal(organization.areaServed.name, "Sri Lanka");
  assert.equal(website.url, organization.url);
  assert.equal(website.publisher["@id"], organization["@id"]);
  assert.equal(service.url, `${origin}/#services`);
  assert.equal(service.provider["@id"], organization["@id"]);
  assert.deepEqual(service.areaServed, organization.areaServed);
  for (const node of data["@graph"]) {
    for (const property of ["address", "aggregateRating", "review", "memberOf", "award", "offers"]) {
      assert.equal(node[property], undefined);
    }
  }
  const local = homepageStructuredData(null)["@graph"];
  assert.equal(local.length, 1);
  assert.equal(local[0].url, undefined);
});
