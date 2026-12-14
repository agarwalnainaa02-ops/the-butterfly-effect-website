const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const SITE_URL = "https://www.thebutterflyeffecttherapy.com";
const root = path.join(__dirname, "..");
const entries = [];
const add = (loc, lastmod) => entries.push({ loc, lastmod });

add(`${SITE_URL}/`);
const pagesDir = path.join(root, "pages");
const skip = new Set(["_app", "_document", "404", "500"]);
for (const file of fs.readdirSync(pagesDir).sort()) {
  const full = path.join(pagesDir, file);
  if (fs.statSync(full).isDirectory()) continue;
  if (!/\.(js|jsx|ts|tsx)$/.test(file)) continue;
  const name = file.replace(/\.(js|jsx|ts|tsx)$/, "");
  if (skip.has(name)) continue;
  if (name !== "index") add(`${SITE_URL}/${name}`);
}

add(`${SITE_URL}/blog`);

const postsDir = path.join(root, "posts");
const posts = fs
  .readdirSync(postsDir)
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const { data } = matter(fs.readFileSync(path.join(postsDir, f), "utf8"));
    const date = String(data.updated || data.date || "").slice(0, 10);
    return { slug: f.replace(/\.md$/, ""), date };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));
for (const p of posts) {
  add(`${SITE_URL}/blog/${p.slug}`, /^\d{4}-\d{2}-\d{2}$/.test(p.date) ? p.date : undefined);
}

const topicsSrc = fs.readFileSync(path.join(root, "data", "topics.ts"), "utf8");
const topicMatches = [
  ...topicsSrc.matchAll(/canonical:\s*`\$\{SITE_URL\}(\/blog\/topics\/[a-z0-9-]+)`/g),
];
topicMatches.forEach((m, i) => {
  const end = i + 1 < topicMatches.length ? topicMatches[i + 1].index : topicsSrc.length;
  const block = topicsSrc.slice(m.index, end);
  if (/posts:\s*\[\s*\{/.test(block)) add(`${SITE_URL}${m[1]}`);
});

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  entries
    .map(({ loc, lastmod }) =>
      `  <url>\n    <loc>${loc}</loc>\n` +
      (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : "") +
      "  </url>")
    .join("\n") +
  "\n</urlset>\n";

fs.writeFileSync(path.join(root, "public", "sitemap.xml"), xml);
console.log(`sitemap.xml written with ${entries.length} URLs`);
