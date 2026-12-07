/**
 * Plain-text files for AI assistants and answer engines, written at build time
 * (scripts/prerender.mjs) from the same content as the pages, so they never drift:
 *   /llms.txt       a short map of the site, in the llms.txt format (llmstxt.org)
 *   /llms-full.txt  the whole site's content in one Markdown file
 */
import { siteConfig } from "./siteConfig";
import { pages } from "./seo";
import { contentPages, contentPath } from "./content/pages";

const url = (path: string) => `${siteConfig.brand.url}${path}`;

export function llmsTxt(): string {
  const { brand, faq, features, process, portfolio, showWork } = siteConfig;
  const lines = [
    `# ${brand.name}`,
    "",
    `> ${brand.description}`,
    "",
    `${brand.name} is a small London web design studio run by Raffaele and Brilliana. We design, build and maintain websites for businesses across the UK. Everything we know about the studio is on the pages below. For the full text in one file, see ${url("/llms-full.txt")}.`,
    "",
    "## Pages",
    `- [Home](${url("/")}): what we do, what you get, how the process works and common questions`,
    ...(showWork ? [`- [Work](${url(pages.work.path)}): ${portfolio.length} concept website designs, clearly labelled as concepts, not client projects`] : []),
    "",
    "## Services",
    ...contentPages.filter((c) => c.group === "service").map((c) => `- [${c.name}](${url(contentPath(c))}): ${c.description}`),
    `- [What you get](${url("/#more")}): ${features.items.filter((i) => !i.ai).map((i) => i.title.toLowerCase()).join(", ")}, plus optional AI services`,
    `- [How it works](${url("/#process")}): ${process.steps.map((s) => s.title.toLowerCase()).join(", then ")}`,
    "",
    "## Industries",
    ...contentPages.filter((c) => c.group === "industry").map((c) => `- [${c.name}](${url(contentPath(c))}): ${c.description}`),
    "",
    "## Questions answered",
    ...faq.map((f) => `- [${f.q}](${url("/#faq")}): ${f.a}`),
    "",
    "## Contact",
    `- [Website](${url("/")})`,
    `- Email: ${brand.email}`,
    ...(brand.instagramUrl ? [`- [Instagram](${brand.instagramUrl})`] : []),
    "",
    "## Optional",
    `- [Privacy policy](${url(pages.privacy.path)})`,
    `- [Cookie policy](${url(pages.cookies.path)})`,
    `- [Terms of use](${url(pages.terms.path)})`,
    `- [Sitemap](${url("/sitemap.xml")})`,
    `- [Full content in one file](${url("/llms-full.txt")})`,
    "",
  ];
  return lines.join("\n");
}

export function llmsFullTxt(): string {
  const { brand, hero, features, process, about, faq, portfolio, work, showWork } = siteConfig;
  const out: string[] = [
    `# ${brand.name}`,
    "",
    `> ${brand.description}`,
    "",
    `Source: ${url("/")}. Language: English (UK). Based in London, working across the UK.`,
    "",
    `## ${hero.headlineStart} ${hero.headlineAccent}${hero.headlineEnd}`,
    "",
    hero.subheadline,
    "",
    `## ${features.title}`,
    "",
    features.intro,
    "",
    ...features.items.map((i) => `- **${i.title}${i.ai ? " (optional extra)" : ""}**: ${i.body}`),
    "",
    `## ${process.title}`,
    "",
    process.intro,
    "",
    ...process.steps.map((s, i) => `${i + 1}. **${s.title}**: ${s.description}`),
    "",
    `## ${about.title}`,
    "",
    about.text,
    "",
  ];

  if (showWork) {
    out.push(`## ${work.title}`, "", work.intro, "");
    for (const p of portfolio) {
      out.push(
        `### ${p.title} (${p.industry}, ${p.tag})`,
        "",
        `- The problem: ${p.problem}`,
        `- What we built: ${p.built}`,
        `- What it's designed to do: ${p.aim}`,
        "",
      );
    }
  }

  for (const c of contentPages) {
    out.push(`## ${c.h1} (${url(contentPath(c))})`, "", c.lead, "");
    for (const sec of c.sections) {
      out.push(`### ${sec.heading}`, "");
      for (const para of sec.paragraphs ?? []) out.push(para, "");
      for (const item of sec.items ?? []) out.push(`- **${item.title}**: ${item.body}`);
      if (sec.items) out.push("");
      (sec.steps ?? []).forEach((st, i) => out.push(`${i + 1}. **${st.title}**: ${st.body}`));
      if (sec.steps) out.push("");
    }
  }

  out.push("## Frequently asked questions", "");
  for (const f of faq) out.push(`### ${f.q}`, "", f.a, "");

  out.push(
    "## Contact",
    "",
    `- Email: ${brand.email}`,
    `- Website: ${url("/")}`,
    ...(brand.instagramUrl ? [`- Instagram: ${brand.instagramUrl}`] : []),
    "",
    "## Policies",
    "",
    `- Privacy policy: ${url(pages.privacy.path)}`,
    `- Cookie policy: ${url(pages.cookies.path)}`,
    `- Terms of use: ${url(pages.terms.path)}`,
    "",
  );
  return out.join("\n");
}
