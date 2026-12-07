import React from "react";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "../siteConfig";
import DotSection from "./DotSection";
import Backdrop from "./Backdrop";
import { BusinessDetails } from "../legal/business";
import { Reveal } from "./ui";
import { contentPages, contentPath } from "../content/pages";

const link = "flex min-h-11 min-w-11 items-center hover:text-brass";

export default function Footer() {
  const { brand, footer, navigation } = siteConfig;

  return (
    <DotSection as="footer" tone="dark" className="pt-20 sm:pt-28">
      <Backdrop tone="footer" />
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <FooterCol title="Navigate">
            {navigation.map((n) => (
              <li key={n.href}><a href={n.href} className={link}>{n.label}</a></li>
            ))}
          </FooterCol>
          <FooterCol title="Services">
            {contentPages.filter((c) => c.group === "service").map((c) => (
              <li key={c.key}><a href={contentPath(c)} className={link}>{c.name}</a></li>
            ))}
          </FooterCol>
          <FooterCol title="Industries">
            {contentPages.filter((c) => c.group === "industry").map((c) => (
              <li key={c.key}><a href={contentPath(c)} className={link}>{c.name}</a></li>
            ))}
          </FooterCol>
          <FooterCol title="Contact">
            {brand.phone && <li><a href={`tel:${brand.phone}`} className={link}>Call {brand.phone}</a></li>}
            <li><a href={`mailto:${brand.email}`} className={`${link} break-all`}>{brand.email}</a></li>
            <li><a href={brand.instagramUrl} target="_blank" rel="noreferrer" className={link}>Instagram<span className="sr-only"> (opens in a new tab)</span></a></li>
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>{footer.copyright}</p>
          <a href="#main" className="flex min-h-11 w-fit items-center gap-1.5 hover:text-ivory">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
        <BusinessDetails className="mt-2 max-w-3xl text-sm leading-relaxed text-muted" />
      </div>

      {/* Giant wordmark */}
      <div className="relative mt-6 select-none overflow-hidden">
        <Reveal className="wordmark-rise">
          <p
            aria-hidden="true"
            className="wordmark-colour text-center font-semibold leading-[0.78] tracking-[-0.06em]"
            style={{ fontSize: "clamp(5rem, 24vw, 22rem)" }}
          >
            {brand.wordmark}
          </p>
        </Reveal>
      </div>
    </DotSection>
  );
}

function FooterCol({ title, className = "", children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title} className={className}>
      <p className="text-sm font-medium text-ivory">{title}</p>
      <ul className="mt-2 text-sm text-muted">{children}</ul>
    </nav>
  );
}
