import React from "react";
import { ArrowRight, Plus } from "lucide-react";
import { siteConfig } from "../siteConfig";
import { contentByKey, contentPath, type ContentPageData } from "../content/pages";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SkipLink from "./SkipLink";
import DotSection from "./DotSection";
import Backdrop from "./Backdrop";
import Breadcrumbs from "./Breadcrumbs";
import ContactSection from "./ContactSection";
import { Reveal } from "./ui";

const colours = ["#e58db8", "#b9ce5c", "#f4e58c", "#b9a6f0"]; // one colour for each card

/** A service or industry page, built from src/content/pages.ts. */
export default function ContentPage({ data }: { data: ContentPageData }) {
  const { contact, hero, showWork } = siteConfig;
  const related = data.related.map((key) => contentByKey[key]).filter(Boolean);
  const concept = showWork && data.concept ? siteConfig.portfolio.find((p) => p.id === data.concept) : undefined;

  return (
    <div className="min-h-screen bg-ink text-ivory">
      <SkipLink />
      <Navbar />
      <main id="main">
        {/* First screen: the same dark, coloured treatment as the homepage */}
        <DotSection className="pb-16 pt-32 sm:pb-24 sm:pt-44">
          <Backdrop strong />
          <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
            <Breadcrumbs page={data.key} className="mb-5 text-ivory/75" />
            <h1 className="max-w-5xl font-display text-5xl uppercase leading-[0.95] tracking-[0.005em] text-brass sm:text-7xl lg:text-8xl">{data.h1}</h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ivory/85 sm:text-xl">{data.lead}</p>
            {contact.href && (
              <a href={contact.href} className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-ivory px-7 text-sm font-medium text-ink hover:bg-brass">
                {hero.primary} <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </DotSection>

        {/* The content, on cream */}
        <DotSection tone="light" className="py-20 sm:py-28">
          <Backdrop tone="light" />
          <div className="mx-auto max-w-[1400px] space-y-20 px-4 sm:space-y-28 sm:px-8">
            {data.sections.map((section) => (
              <Reveal as="section" key={section.heading} className="grid gap-8 lg:grid-cols-12">
                <h2 className="text-balance text-3xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:col-span-4">{section.heading}</h2>
                <div className="lg:col-span-8">
                  {section.paragraphs?.map((para) => (
                    <p key={para} className="mb-4 max-w-2xl text-lg leading-relaxed text-stone last:mb-0">{para}</p>
                  ))}
                  {section.items && (
                    <ul className="grid gap-4 sm:grid-cols-2">
                      {section.items.map((item, i) => (
                        <li key={item.title}>
                          <div style={{ "--c": colours[i % colours.length] } as React.CSSProperties} tabIndex={0} className="swap-card flex h-full min-h-[10rem] flex-col justify-end p-6">
                            <h3 className="text-xl font-medium tracking-[-0.02em]">{item.title}</h3>
                            <p className="mt-2 text-base leading-relaxed">{item.body}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.steps && (
                    <ol className="space-y-4">
                      {section.steps.map((step, i) => (
                        <li key={step.title} className="card-light grid gap-4 p-6 sm:grid-cols-[4rem_1fr]">
                          <p aria-hidden="true" className="font-serif text-5xl italic leading-none text-brass-deep">{i + 1}</p>
                          <div>
                            <h3 className="text-xl font-medium tracking-[-0.02em]"><span className="sr-only">Step {i + 1}: </span>{step.title}</h3>
                            <p className="mt-1 text-base leading-relaxed text-stone">{step.body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </Reveal>
            ))}

            {concept && (
              <Reveal as="section" className="grid gap-8 lg:grid-cols-12">
                <h2 className="text-balance text-3xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:col-span-4">See the concept</h2>
                <div className="lg:col-span-8">
                  <div className="work-band rounded-3xl p-5 sm:p-8">
                    <picture>
                      <source type="image/webp" srcSet={`/work/${concept.image.replace(/\.jpg$/, "")}-800.webp 800w, /work/${concept.image.replace(/\.jpg$/, "")}-1600.webp 1600w`} sizes="(min-width: 1024px) 60vw, calc(100vw - 32px)" />
                      <img src={`/work/${concept.image}`} alt={concept.alt} width={1600} height={1000} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-xl border-4 border-black object-cover" />
                    </picture>
                    <p className="mt-4 text-sm text-ivory/80">{concept.title}: a concept design, not a client project.</p>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </DotSection>

        {/* Questions, on dark */}
        <DotSection tone="dark" className="py-20 sm:py-28">
          <Backdrop />
          <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <h2 className="text-balance text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ivory sm:text-5xl lg:col-span-4">Questions</h2>
            <div className="lg:col-span-8">
              {data.faq.map((item) => (
                <details key={item.q} className="group border-t border-line last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium tracking-[-0.02em] text-ivory hover:text-brass sm:text-xl [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <Plus size={20} strokeWidth={1.25} aria-hidden="true" className="shrink-0 text-brass transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="max-w-2xl pb-5 text-base leading-relaxed text-muted">{item.a}</p>
                </details>
              ))}
              {related.length > 0 && (
                <nav aria-label="Related pages" className="mt-14">
                  <p className="text-sm font-medium text-ivory">More from Upscaled</p>
                  <ul className="mt-3 flex flex-wrap gap-3">
                    {related.map((r) => (
                      <li key={r.key}>
                        <a href={contentPath(r)} className="inline-flex min-h-11 items-center rounded-full border border-ivory/30 px-5 text-sm text-ivory hover:border-brass hover:text-brass">{r.name}</a>
                      </li>
                    ))}
                    {showWork && (
                      <li>
                        <a href="/work/" className="inline-flex min-h-11 items-center rounded-full border border-ivory/30 px-5 text-sm text-ivory hover:border-brass hover:text-brass">Our work</a>
                      </li>
                    )}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </DotSection>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
