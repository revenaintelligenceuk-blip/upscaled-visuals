/**
 * The service and industry pages, written as data. Each page, its search tags, its
 * structured data, the sitemap and llms.txt are all generated from this file.
 *
 * Rules for editing:
 *  - Only state things that are true. Prices, turnaround times, reviews and
 *    results are not here because they haven't been supplied. Add them below
 *    (look for NOTE) once you have real figures.
 *  - Titles up to 60 characters, descriptions 120 to 155.
 *  - Each page's lead answers the main question in its first two sentences.
 */

export type ContentSection = {
  heading: string;
  paragraphs?: string[];
  /** Short cards, shown in colour. */
  items?: { title: string; body: string }[];
  /** Numbered steps. */
  steps?: { title: string; body: string }[];
};

export type ContentPageData = {
  key: string;
  /** The folder the page is served from, e.g. "web-design" gives /web-design/ */
  dir: string;
  group: "service" | "industry";
  /** Short name for breadcrumbs, the footer and llms.txt */
  name: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** The service it describes, matching the names in seo.ts. Service pages only. */
  service?: string;
  /** The concept design on /work/ this page links to. Industry pages only. */
  concept?: string;
  sections: ContentSection[];
  faq: { q: string; a: string }[];
  /** Keys of pages to link to at the bottom */
  related: string[];
};

const payment = "We send a written quote first. You pay a 50% deposit to book your project, and the remaining balance at launch.";

export const contentPages: ContentPageData[] = [
  /* ---------------- SERVICES ---------------- */
  {
    key: "webDesign",
    dir: "web-design",
    group: "service",
    name: "Web design",
    service: "Web design",
    title: "Custom Web Design in London | Upscaled",
    description:
      "Custom web design for businesses in London and across the UK. Original sites with no templates, built so customers can easily get in touch.",
    h1: "Custom web design in London",
    lead:
      "Upscaled designs and builds custom websites for businesses in London and across the UK. Every site is original, made around your business and your customers, and built so that getting in touch is easy.",
    sections: [
      {
        heading: "What's included",
        items: [
          { title: "Custom design", body: "A design made around your business, with no templates." },
          { title: "Easy to get in touch", body: "A site built so your customers can reach you without hunting for how." },
          { title: "SEO meta tags", body: "Page titles and descriptions that tell search engines what each page is about." },
          { title: "Google search visibility", body: "Pages set up so that Google can find and understand them." },
          { title: "Analytics", body: "See how many people visit your site and which pages they view." },
        ],
      },
      {
        heading: "Who it's for",
        paragraphs: [
          "Businesses that want a website made for them, not a template with their name on it.",
        ],
      },
      {
        heading: "How it works",
        steps: [
          { title: "Call", body: "We talk about your business, your customers and what the site needs to do." },
          { title: "Design", body: "We design your homepage first and refine it with you." },
          { title: "Build", body: "We build the other pages, add your content and test on phones and desktops." },
          { title: "Launch", body: "We put your site live, check that everything works, then keep it maintained." },
        ],
      },
      {
        heading: "Quotes and payment",
        paragraphs: [payment],
      },
      // NOTE: add a price guide here once you have one, e.g. "Websites from £X".
    ],
    faq: [
      { q: "Will my site be original, or a template?", a: "It's original. We design the layout around your business and your customers. We don't start from a bought theme." },
      { q: "How much does a website cost?", a: "Every project gets a written quote, based on what your business needs. Email us to ask for yours." },
      { q: "How does payment work?", a: payment },
      { q: "Who looks after my website once it's live?", a: "We do. We maintain your website after it launches, and we agree what that includes in writing." },
    ],
    related: ["redesign", "maintenance", "audit"],
  },
  {
    key: "redesign",
    dir: "website-redesign",
    group: "service",
    name: "Website redesign",
    service: "Website redesign",
    title: "Website Redesign in London | Upscaled",
    description:
      "Website redesign in London. We rebuild your site as a custom design, move your content across and set up redirects to help protect your Google rankings.",
    h1: "Website redesign in London",
    lead:
      "If you already have a website, we can rebuild it as a custom design. We move your content across and set up redirects from your old pages to the new ones, to help protect your Google rankings.",
    sections: [
      {
        heading: "What a redesign includes",
        items: [
          { title: "Your content moved across", body: "We bring over the pages and wording that already work for you." },
          { title: "Redirects", body: "Old addresses are pointed to their new pages, to help protect the rankings you've built." },
          { title: "A new design", body: "A custom design made around your business, with no templates." },
          { title: "Tested on phones and desktops", body: "We check the finished site on both before it goes live." },
        ],
      },
      {
        heading: "Not sure you need a rebuild?",
        paragraphs: [
          "Start with a website audit. It's a paid review of your existing site, so you can decide what to change before you commit to a rebuild.",
        ],
      },
      {
        heading: "How it works",
        steps: [
          { title: "Call", body: "We talk about your business, your customers and what the site needs to do." },
          { title: "Design", body: "We design your homepage first and refine it with you." },
          { title: "Build", body: "We build the other pages, add your content and test on phones and desktops." },
          { title: "Launch", body: "We put your site live, check that everything works, then keep it maintained." },
        ],
      },
      { heading: "Quotes and payment", paragraphs: [payment] },
    ],
    faq: [
      { q: "I already have a website. Can you improve it?", a: "Yes. We offer a paid website audit, or we can rebuild your site. In a rebuild we can move your content across and set up redirects to help protect your Google rankings." },
      { q: "Will I keep my Google rankings?", a: "Redirects from your old pages to the new ones help protect them. Nobody can promise rankings will stay exactly the same, and we won't either." },
      { q: "How does payment work?", a: payment },
    ],
    related: ["audit", "webDesign", "maintenance"],
  },
  {
    key: "maintenance",
    dir: "website-maintenance",
    group: "service",
    name: "Website maintenance",
    service: "Website maintenance",
    title: "Website Maintenance for Businesses | Upscaled",
    description:
      "Website maintenance from the studio that built your site. We look after the websites we build once they are live, and agree in writing what that includes.",
    h1: "Website maintenance",
    lead:
      "We maintain the websites we build after they launch. What that includes is agreed in writing, so you know exactly what you're getting.",
    sections: [
      {
        heading: "Looked after after launch",
        paragraphs: [
          "A website needs looking after once it's live. Because we built it, we already know how it works, so there's no one to hand it over to and nothing to re-learn.",
          "Maintenance is for websites we've built. If your site was built elsewhere, a website audit or a redesign is the place to start.",
        ],
      },
      {
        heading: "Agreed in writing",
        paragraphs: [
          "We don't leave it vague. Before launch, we write down what maintenance covers, so you can see it in black and white.",
        ],
      },
      // NOTE: list what maintenance covers and what it costs here once you've decided.
    ],
    faq: [
      { q: "Who looks after my website once it's live?", a: "We do. We maintain your website after it launches, and we agree what that includes in writing." },
      { q: "Can you maintain a website you didn't build?", a: "Our maintenance is for the websites we build. If you have a site built elsewhere, email us and we'll tell you what we can do, which may be an audit or a redesign." },
    ],
    related: ["webDesign", "redesign", "audit"],
  },
  {
    key: "audit",
    dir: "website-audit",
    group: "service",
    name: "Website audit",
    service: "Website audit",
    title: "Website Audit in London | Upscaled",
    description:
      "A paid website audit from a London web design studio. We review your existing site so you can decide what to improve before you spend money on a rebuild.",
    h1: "Website audit",
    lead:
      "A website audit is a paid review of your existing website. It helps you decide what to change before you commit to a rebuild.",
    sections: [
      {
        heading: "When an audit makes sense",
        paragraphs: [
          "If you already have a website and you're not sure whether it needs improving or replacing, an audit gives you a clear starting point.",
          "If the answer is a rebuild, we can do that too. We move your content across and set up redirects to help protect your Google rankings.",
        ],
      },
      {
        heading: "How to start",
        paragraphs: ["Email us your website address and tell us what's worrying you. We'll reply with what an audit would involve."],
      },
      // NOTE: add what an audit covers, what you receive and the price once decided.
    ],
    faq: [
      { q: "Is the audit free?", a: "No. Website audits are a paid service." },
      { q: "I already have a website. Can you improve it?", a: "Yes. We offer a paid website audit, or we can rebuild your site. In a rebuild we can move your content across and set up redirects to help protect your Google rankings." },
    ],
    related: ["redesign", "webDesign", "maintenance"],
  },
  {
    key: "aiServices",
    dir: "ai-services",
    group: "service",
    name: "AI services",
    service: "AI services",
    title: "AI Services for Businesses | Upscaled",
    description:
      "AI services as an optional extra alongside your website. Tell us what you'd like help with and we'll say what we can do for your business.",
    h1: "AI services for your business",
    lead:
      "AI services are an optional extra we offer alongside a website. Email us and tell us what you'd like help with.",
    sections: [
      {
        heading: "An optional extra",
        paragraphs: [
          "You don't need AI services to have a good website, and we won't push them. If there's a task in your business you think could be easier, tell us what it is and we'll say honestly whether we can help.",
        ],
      },
      // NOTE: add the specific AI services you offer, with examples, once decided.
    ],
    faq: [{ q: "Do you offer AI services?", a: "Yes. Email us and tell us what you'd like help with." }],
    related: ["webDesign", "maintenance"],
  },

];

export const contentByKey = Object.fromEntries(contentPages.map((p) => [p.key, p])) as Record<string, ContentPageData>;
export const contentPath = (p: ContentPageData) => `/${p.dir}/`;
