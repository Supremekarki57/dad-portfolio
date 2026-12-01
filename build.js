// Build: copies the site into dist/ and fills in the site's domain.
//
// The site lives at https://suresh-karki.com.np. That address is used for the
// canonical link, social previews, sitemap.xml and robots.txt.
//
// Run: node build.js
//      SITE_URL=http://localhost:8080 node build.js   (to preview links locally)

const fs = require("fs");
const path = require("path");

const root = __dirname;
const out = path.join(root, "dist");
const SITE_DOMAIN = "https://suresh-karki.com.np";
const siteUrl = (process.env.SITE_URL || SITE_DOMAIN).replace(/\/+$/, "");

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);

fs.copyFileSync(path.join(root, "style.css"), path.join(out, "style.css"));
fs.cpSync(path.join(root, "img"), path.join(out, "img"), { recursive: true });

for (const page of ["index.html", "thanks.html"]) {
  const html = fs.readFileSync(path.join(root, page), "utf8").replaceAll("%SITE_URL%", siteUrl);
  fs.writeFileSync(path.join(out, page), html);
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod></url>
</urlset>
`
);
fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

console.log(`Built dist/ for ${siteUrl}`);
