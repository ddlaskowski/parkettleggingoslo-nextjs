import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const require = createRequire(import.meta.url);
const cache = new Map();

// Rzeczywiste moduły TS i komponenty serwerowe, bez uruchamiania serwera Next.
function load(file, dir = root) {
  const base = resolve(dir, file);
  const path = [base, base + ".ts", base + ".tsx"].find(existsSync);
  assert.ok(path, file);
  if (cache.has(path)) return cache.get(path);
  const exports = {};
  cache.set(path, exports);
  const source = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2021, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  function dependency(name) {
    if (name === "next/link") return { default: "a" };
    if (name === "next/image") return { default: ({ src, alt }) => createElement("img", { src, alt }) };
    if (name.startsWith("@/public/")) return { default: { src: name.slice(8) } };
    if (name.endsWith(".json")) return { default: require(resolve(root, name.slice(2))) };
    if (name.startsWith("@/")) return load(name.slice(2));
    if (name.startsWith(".")) return load(name, dirname(path));
    return require(name);
  }
  new Function("require", "exports", source)(dependency, exports);
  return exports;
}

const { localAreas, siteConfig, serviceAreas } = load("lib/siteConfig");
const { getPublishedProjects } = load("lib/projects");
const { packageProducts, packageTerms } = load("lib/packageProducts");
const { formatPackagePrice } = load("lib/packagePricing");
const routes = Object.values(localAreas);
const origin = "https://parkettleggingoslo.no";
const names = ["Oslo", "Bærum", "Asker", "Lillestrøm", "Lørenskog", "Drammen"];
const render = (file, props) => renderToStaticMarkup(createElement(load(file).default, props));
const documents = routes.map(({ href }) => render(`app${href}/page`));

test("mobile CTA hydrates with the page's message across working-hour boundaries", () => {
  const { getNorwegianResponseLine } = load("lib/responseLine");
  const today = "Raskt svar i dag";
  const next = "Svar neste arbeidsdag";
  // Local time on Monday 28 December 2026 and the preceding weekend.
  for (const [day, hour, minute, expected] of [
    [28, 7, 59, next], [28, 8, 0, today], [28, 16, 59, today], [28, 17, 0, next],
    [26, 12, 0, next], [27, 12, 0, next],
  ]) {
    assert.equal(getNorwegianResponseLine(new Date(2026, 11, day, hour, minute)), expected);
  }
  for (const initialResponseLine of [today, next]) {
    const html = render("components/StickyMobileCTA", { initialResponseLine });
    assert.ok(html.includes(initialResponseLine));
  }
});

test("five explicit local routes share coverage, navigation and the existing sitemap", () => {
  assert.deepEqual(routes.map(({ href }) => href), ["baerum", "asker", "lillestrom", "lorenskog", "drammen"].map(id => "/gulvlegging-" + id));
  assert.deepEqual(routes.map(({ name }) => name), names.slice(1));
  const sitemap = load("app/sitemap").default().map(({ url }) => url);
  assert.equal(new Set(sitemap).size, sitemap.length);
  assert.equal(sitemap.length, 6 + getPublishedProjects().length + routes.length);
  const home = render("app/LocalSeo");
  const general = render("components/ServiceAreaLinks");
  assert.doesNotMatch(home, /href="\/"/);
  assert.match(general, /href="\/"/);
  for (const { href } of routes) {
    assert.ok(sitemap.includes(origin + href));
    assert.ok(home.includes(`href="${href}"`));
    assert.ok(general.includes(`href="${href}"`));
  }
});

test("local pages render distinct headings, metadata, breadcrumbs and contact links", () => {
  const unique = { title: new Set(), description: new Set(), h1: new Set() };
  routes.forEach(({ href, name }, index) => {
    const { metadata } = load(`app${href}/page`);
    const html = documents[index];
    const headings = [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)];
    assert.equal(headings.length, 1);
    assert.ok(headings[0][1].includes(name));
    unique.h1.add(headings[0][1]);
    for (const key of ["title", "description"]) {
      assert.ok(metadata[key].includes(name));
      unique[key].add(metadata[key]);
      assert.equal(metadata.openGraph[key], metadata[key]);
      assert.equal(metadata.twitter[key], metadata[key]);
    }
    assert.equal(metadata.alternates.canonical, origin + href);
    assert.equal(metadata.openGraph.url, origin + href);
    assert.equal(metadata.twitter.images[0], metadata.openGraph.images[0].url);
    assert.ok(html.includes('id="main-content"'));
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    const trail = schema["@graph"].find(item => item["@type"] === "BreadcrumbList");
    assert.deepEqual(trail.itemListElement.map(item => item.item), [origin + "/", origin + "/gulvlegging", origin + href]);
    for (const link of ["/#kontakt", "/priser", "/parkett-med-montering", "tel:" + siteConfig.phoneE164]) {
      assert.ok(html.includes(`href="${link}"`), href + " " + link);
    }
    assert.doesNotMatch(html, /<form\b/);
  });
  for (const values of Object.values(unique)) assert.equal(values.size, routes.length);
});

test("only the five verified projects link back to the corresponding municipality", () => {
  const expected = [
    ["fiskebensparkett-bekkestua", "fiskebensparkett-hovik", "herdet-tregulv-fiskeben-jar"],
    ["pergo-lofoten-asker", "fiskebenslaminat-asker"], [], [], [],
  ];
  documents.forEach((html, i) => {
    const links = [...html.matchAll(/href="\/prosjekter\/([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(links, expected[i]);
    if (i > 1) assert.doesNotMatch(html, /src="\/portfolio\//);
  });
  for (const project of getPublishedProjects()) {
    const html = render("components/ProjectDetail", { project });
    routes.forEach(({ href }, i) => {
      assert.equal(html.includes(`href="${href}"`), expected[i].includes(project.slug), project.slug);
    });
  }
});

test("both packages keep their common terms and configured prices in all six municipalities", () => {
  assert.deepEqual(serviceAreas, names);
  assert.deepEqual(packageTerms.serviceAreas, names);
  assert.equal(packageTerms.minimumAreaM2, 10);
  assert.equal(packageTerms.vatRate, 0.25);
  assert.ok(packageTerms.excluded.includes("Montering av gulvlister"));
  assert.deepEqual(packageProducts.map(p => p.id), ["classic-oak", "select-larvik"]);
  for (const product of packageProducts) {
    assert.ok(product.included.some(text => text.includes("innbæring")));
    for (const html of documents) {
      assert.ok(html.includes(product.name));
      assert.ok(html.includes(formatPackagePrice(product.pricePerM2) + "/m²"));
      assert.ok(html.includes("Minimum " + packageTerms.minimumAreaM2 + " m²"));
    }
  }
});
