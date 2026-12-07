// Writes the rendered HTML and head tags into the built pages, so crawlers get the
// content without running JavaScript, then writes the sitemap.
// Last step of `npm run build`.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const { render, headTags, pages, siteUrl, llmsTxt, llmsFullTxt } = await import(
  pathToFileURL(path.join(root, "dist-ssr/prerender.js"))
);

// Source files behind each page. A page's lastmod is the date of the latest git commit
// touching them, so it only moves when the page really changed. No git history
// (or no commits for a page) means no lastmod, rather than a made-up date.
const shared = ["src/seo.ts", "src/siteConfig.ts", "src/index.css", "src/ui.tsx", "src/components/Navbar.tsx", "src/components/Footer.tsx"];
const sources = {
  home: ["index.html", "src/App.tsx", "src/main.tsx", "src/components"],
  work: ["work/index.html", "src/work", "src/work-main.tsx", "public/work"],
  privacy: ["privacy/index.html", "src/legal", "src/legal-main.tsx"],
  cookies: ["cookies/index.html", "src/legal", "src/legal-main.tsx"],
  terms: ["terms/index.html", "src/legal", "src/legal-main.tsx"],
};
const contentSources = (page) => [`${pages[page].path.slice(1)}index.html`, "src/content", "src/components/ContentPage.tsx", "src/content-main.tsx"];
const lastmod = (page) => {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...(sources[page] ?? contentSources(page)), ...shared], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : "";
  } catch {
    return "";
  }
};

const slot = '<div id="root"></div>';
const urls = [];

// Preload the fonts used by the main headline, so it paints sooner. The first two (Anton and Geist)
// are the display and body faces, so every page preloads them; the home page also gets the serif.
const assets = fs.readdirSync(path.join(root, "dist/assets"));
const fontPreloads = [/^anton-latin-400-normal-.*\.woff2$/, /^geist-latin-wght-normal-.*\.woff2$/, /^instrument-serif-latin-400-italic-.*\.woff2$/].map((pattern) => {
  const file = assets.find((name) => pattern.test(name));
  if (!file) throw new Error(`No font matching ${pattern} in dist/assets`);
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`;
});

for (const [page, { path: route, index }] of Object.entries(pages)) {
  const file = route.endsWith("/") ? `${route.slice(1)}index.html` : route.slice(1);
  const target = path.join(root, "dist", file);
  // The work page is only built once there is work to show.
  if (page === "work" && !fs.existsSync(target)) continue;
  let html = fs.readFileSync(target, "utf8");
  if (!html.includes(slot)) throw new Error(`No empty #root in ${file}`);
  // The source pages carry a plain <title> for the dev server. Replace it.
  html = html.replace(/[ \t]*<title>[\s\S]*?<\/title>\r?\n/, "");
  const head = [headTags(page, lastmod(page)), ...(page === "home" ? fontPreloads : fontPreloads.slice(0, 2))].join("\n    ");
  // Function replacements, so "$" in the content is never treated as a pattern.
  html = html.replace(/<meta name="viewport"[^>]*>/, (viewport) => `${viewport}\n    ${head}`);
  html = html.replace(slot, () => `<div id="root">${render(page)}</div>`);
  fs.writeFileSync(target, html);
  if (index !== false) urls.push({ loc: `${siteUrl}${route}`, mod: lastmod(page) });
  console.log(`pre-rendered ${file}`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(({ loc, mod }) => `  <url><loc>${loc}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(root, "dist", "sitemap.xml"), sitemap);
console.log(`sitemap: ${urls.length} pages`);

// Plain-text versions for AI assistants, written from the same content as the pages.
fs.writeFileSync(path.join(root, "dist", "llms.txt"), llmsTxt());
fs.writeFileSync(path.join(root, "dist", "llms-full.txt"), llmsFullTxt());
console.log("llms.txt and llms-full.txt");
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
