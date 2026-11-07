import test from "node:test";
import assert from "node:assert/strict";
import { resolveSiteUrl, pageMetadata, publicSitemap, robotsRules, organizationData, HOME_TITLE, HOME_DESCRIPTION } from "./seo.mjs";

// Reserved test-only origin, never used as the application's default domain.
const origin = "https://seo-test.invalid";

test("production URL configuration rejects credentials, paths, queries and insecure public URLs", () => {
  assert.equal(resolveSiteUrl(""), null);
  assert.equal(resolveSiteUrl(`${origin}/`), origin);
  for (const value of ["not a URL", "http://seo-test.invalid", `${origin}/path`, `${origin}?key=x`, "https://user:pass@seo-test.invalid", `${origin}#fragment`]) assert.throws(() => resolveSiteUrl(value));
});

test("unique canonical/social metadata uses only the configured origin", () => {
  const home = pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION }, origin);
  const request = pageMetadata({ title: "Request Guidance", description: "Request description", path: "/submit-request" }, origin);
  assert.equal(home.title, "Assignment Buddy | Assignment Guidance & Academic Support Sri Lanka");
  assert.equal(home.alternates.canonical, `${origin}/`);
  assert.equal(request.alternates.canonical, `${origin}/submit-request`);
  assert.equal(request.openGraph.url, request.alternates.canonical);
  assert.equal(request.openGraph.siteName, "Assignment Buddy");
  assert.equal(home.twitter.card, "summary_large_image");
  assert.ok(home.openGraph.images[0].url.startsWith(origin));
  const unconfigured = pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION }, null);
  assert.equal(unconfigured.alternates, undefined); assert.equal(unconfigured.openGraph.url, undefined); assert.equal(unconfigured.openGraph.images, undefined);
});

test("sitemap exposes only public pages; robots permits crawling and excludes the API", () => {
  assert.deepEqual(publicSitemap(origin).map(({ url }) => url), [`${origin}/`, `${origin}/submit-request`]);
  assert.deepEqual(publicSitemap(null), []);
  assert.equal(robotsRules(origin).rules.allow, "/");
  assert.equal(robotsRules(origin).rules.disallow, "/api/");
  assert.equal(robotsRules(origin).sitemap, `${origin}/sitemap.xml`);
  assert.equal(robotsRules(null).sitemap, undefined);
});

test("Organization structured data contains verified business details without invented endorsements", () => {
  const organization = organizationData(origin);
  assert.equal(organization["@type"], "Organization");
  assert.equal(organization.url, `${origin}/`);
  assert.equal(organization.telephone, "+94761015198");
  assert.equal(organization.areaServed.name, "Sri Lanka");
  for (const property of ["address", "aggregateRating", "review", "memberOf", "award"]) assert.equal(organization[property], undefined);
  assert.equal(organizationData(null).url, undefined);
});
