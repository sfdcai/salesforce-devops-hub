import fs from "node:fs";
import path from "node:path";

const DIST = path.resolve("dist");
const TEMPLATE_PATH = path.join(DIST, "index.html");
if (!fs.existsSync(TEMPLATE_PATH)) {
  console.error("dist/index.html missing — run vite build first");
  process.exit(1);
}
const template = fs.readFileSync(TEMPLATE_PATH, "utf8");

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 1. Collect static + generated blog posts
const genDir = path.resolve("src/data/generated");
const genPosts = fs.existsSync(genDir)
  ? fs
      .readdirSync(genDir)
      .filter((f) => f.endsWith(".json"))
      .map((f) => JSON.parse(fs.readFileSync(path.join(genDir, f), "utf8")))
  : [];

const blogSrc = fs.readFileSync(path.resolve("src/pages/Blog.tsx"), "utf8");
const staticPosts = [...blogSrc.matchAll(/slug:\s*"([^"]+)",\s*\n\s*title:\s*"([^"]+)",\s*\n\s*excerpt:\s*"([^"]+)",\s*\n\s*date:\s*"([^"]+)"/g)].map(
  (m) => ({ slug: m[1], title: m[2], excerpt: m[3], date: m[4] })
);

const allPosts = [
  ...genPosts.map((g) => ({
    slug: g.slug,
    title: g.title,
    excerpt: g.excerpt || g.description || "",
    date: g.date || new Date().toISOString().slice(0, 10),
    content: g.content || "",
  })),
  ...staticPosts,
];

// 2. Core marketing routes
const coreRoutes = [
  {
    route: "/",
    title: "DeployOrg | Release Pipeline Console for Salesforce Metadata",
    description:
      "Connect two orgs, retrieve only what matters, inspect real profile and XML diffs, and deploy a curated delta — self-hosted with sf CLI v2.",
    h1: "Ship Salesforce metadata without the guesswork.",
    lead: "Connect two orgs, retrieve only what matters, inspect real profile and XML diffs, and deploy a curated delta — with every run logged and recoverable.",
  },
  {
    route: "/features",
    title: "Features | DeployOrg",
    description: "Manifest generation, chunked retrieval, profile & permission set parity matrix, delta builder, auto-retry deploys, and SHA-256 rollback snapshots.",
    h1: "Everything you need for safe Salesforce metadata releases.",
    lead: "Four deterministic stages backed by your local Salesforce CLI binary.",
  },
  {
    route: "/tools",
    title: "Free SFDX Error Decoder & package.xml Generator | DeployOrg",
    description: "Decode 'SFDX: Deploy This Source to Org failed to run' errors and generate valid Salesforce package.xml manifests online — 100% client-side.",
    h1: "SFDX Error Decoder & package.xml Generator",
    lead: "Diagnose cryptic Salesforce CLI failures and build clean delta manifests in seconds — zero metadata egress.",
  },
  {
    route: "/comparisons",
    title: "Copado vs Gearset vs Flosum vs DeployOrg | Salesforce CI/CD Comparison",
    description: "Compare Copado, Gearset, Flosum, Salesforce DevOps Center, and DeployOrg on architecture, pricing, delta deployments, and zero metadata egress.",
    h1: "How DeployOrg stacks up.",
    lead: "Deterministic delta deployments with zero metadata egress.",
  },
  {
    route: "/case-studies",
    title: "Case Studies | DeployOrg",
    description: "How Salesforce engineering teams and consultancies cut deployment time by 73% with DeployOrg.",
    h1: "Customer Case Studies",
    lead: "Real teams replacing manual Change Sets with isolated, auditable release pipelines.",
  },
  {
    route: "/pricing",
    title: "Pricing | DeployOrg",
    description: "Start free forever with 1 project, 2 orgs, and full CLI transparency.",
    h1: "Simple, predictable pricing.",
    lead: "Start on the free tier with no credit card required.",
  },
  {
    route: "/blog",
    title: "Resources & Insights | DeployOrg",
    description: "Technical deep dives on Salesforce metadata deployments, profile parity, delta packaging, and release automation.",
    h1: "Resources & Insights",
    lead: "Practical engineering guides on Salesforce DevOps and metadata release safety.",
  },
  {
    route: "/about",
    title: "About | DeployOrg",
    description: "Built for Salesforce teams who ship with confidence.",
    h1: "About DeployOrg",
    lead: "Purpose-built Salesforce metadata release tooling.",
  },
  {
    route: "/sustainability",
    title: "Sustainability | DeployOrg",
    description: "Reducing redundant API round-trips and compute waste with delta deployments.",
    h1: "Greener Salesforce Operations",
    lead: "Ship only what changed to cut deployment compute waste.",
  },
  {
    route: "/privacy",
    title: "Privacy Policy | DeployOrg",
    description: "DeployOrg privacy policy and zero-egress architecture.",
    h1: "Privacy Policy",
    lead: "Zero third-party metadata storage.",
  },
  {
    route: "/terms",
    title: "Terms of Service | DeployOrg",
    description: "DeployOrg terms of service.",
    h1: "Terms of Service",
    lead: "Terms governing use of DeployOrg.",
  },
  {
    route: "/brand",
    title: "Brand Guidelines | DeployOrg",
    description: "Precision Cobalt Day & Night design tokens and typography.",
    h1: "DeployOrg Brand Guidelines",
    lead: "Precision Cobalt Day & Night visual system.",
  },
];

function writePrerendered(routePath, { title, description, canonical, bodyHtml, jsonLd }) {
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${esc(description)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${esc(canonical)}" />`
  );
  if (jsonLd) {
    html = html.replace(
      "</head>",
      `  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`
    );
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  const outDir = routePath === "/" ? DIST : path.join(DIST, routePath.replace(/^\//, ""));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
}

for (const r of coreRoutes) {
  const canonical = `https://deployorg.com${r.route === "/" ? "/" : r.route}`;
  writePrerendered(r.route, {
    title: r.title,
    description: r.description,
    canonical,
    bodyHtml: `<main><h1>${esc(r.h1)}</h1><p>${esc(r.lead)}</p></main>`,
  });
}

function truncateMeta(str = "", max = 155) {
  const clean = String(str).replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

function stripMd(str = "") {
  return String(str).replace(/\*\*([^*]+)\*\*/g, "$1").replace(/^#+\s+/gm, "");
}

for (const post of allPosts) {
  const route = `/blog/${post.slug}`;
  const canonical = `https://deployorg.com${route}`;
  const preview = post.content ? `<p>${esc(stripMd(post.content.slice(0, 600)))}</p>` : "";
  const desc = truncateMeta(post.excerpt);
  writePrerendered(route, {
    title: `${post.title} | DeployOrg`,
    description: desc,
    canonical,
    bodyHtml: `<article><h1>${esc(post.title)}</h1><p>${esc(post.excerpt)}</p>${preview}</article>`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: post.title,
      description: desc,
      datePublished: post.date,
      url: canonical,
      publisher: { "@type": "Organization", name: "DeployOrg", url: "https://deployorg.com" },
    },
  });
}

// Prerender /guide alias directly for high-impression SFDX deploy/retrieve error queries
const guidePost = allPosts.find((p) => p.slug === "guide");
if (guidePost) {
  const guideTitle = "Fix SFDX 'deploy this source to org failed to run' & Retrieve Errors | DeployOrg";
  const guideDesc = "Step-by-step guide to diagnose and fix SFDX 'deploy this source to org failed to run' and 'retrieve this source from org failed to run' errors in under 5 minutes.";
  const preview = guidePost.content ? `<p>${esc(stripMd(guidePost.content.slice(0, 600)))}</p>` : "";
  writePrerendered("/guide", {
    title: guideTitle,
    description: guideDesc,
    canonical: "https://deployorg.com/guide",
    bodyHtml: `<article><h1>${esc(guidePost.title)}</h1><p>${esc(guideDesc)}</p>${preview}</article>`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: guideTitle,
      description: guideDesc,
      datePublished: guidePost.date,
      url: "https://deployorg.com/guide",
      publisher: { "@type": "Organization", name: "DeployOrg", url: "https://deployorg.com" },
    },
  });
}

// Keep dist/sitemap.xml in sync with all static + generated blog posts
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${coreRoutes
  .filter((r) => !["/privacy", "/terms", "/brand"].includes(r.route))
  .map(
    (r) =>
      `  <url><loc>https://deployorg.com${r.route}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><changefreq>weekly</changefreq><priority>${r.route === "/" ? "1.0" : "0.8"}</priority></url>`
  )
  .join("\n")}
${allPosts
  .map(
    (p) =>
      `  <url><loc>https://deployorg.com/blog/${p.slug}</loc><lastmod>${p.date}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemapXml, "utf8");
console.log(`Prerendered ${coreRoutes.length + allPosts.length} routes + sitemap.xml (zero-Chromium SSG).`);
