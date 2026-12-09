// scripts/render-vision-feed.js developed by Bob Tianqi Wei
const { existsSync, readFileSync, writeFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { reflections } = require("../vision/vision-content-data");

const root = resolve(__dirname, "..");
const domain = readFileSync(resolve(root, "CNAME"), "utf8").trim();
const visionUrl = `https://${domain}/vision/`;
const feedUrl = `${visionUrl}feed.xml`;
const links = new Set();

function escapeXml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

const articles = reflections.map(({ title, summary, date, href }) => {
  if (!/^\/vision\/[a-z0-9-]+\/$/.test(href) ||
      !existsSync(resolve(root, `.${href}index.html`)) || links.has(href)) {
    throw new Error(`Invalid or duplicate Vision article path: ${href}`);
  }
  const published = new Date(`${date} UTC`);
  if (!title?.trim() || !summary?.trim() || Number.isNaN(published.getTime())) {
    throw new Error(`Missing title, summary, or valid publication date: ${href}`);
  }
  links.add(href);
  return { title, summary, published, link: new URL(href, visionUrl).href };
});

articles.sort((a, b) => b.published - a.published || a.link.localeCompare(b.link));

const items = articles.map(({ title, summary, published, link }) => `    <item>
      <title>${escapeXml(title)}</title>
      <description>${escapeXml(summary)}</description>
      <pubDate>${published.toUTCString()}</pubDate>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
    </item>`);

writeFileSync(resolve(root, "vision/feed.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<!-- vision/feed.xml developed by Bob Tianqi Wei -->
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Vision - Bob Tianqi Wei</title>
    <link>${visionUrl}</link>
    <description>Reflections by Bob Tianqi Wei.</description>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>
`);
