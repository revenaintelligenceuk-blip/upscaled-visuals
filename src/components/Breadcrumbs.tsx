import React from "react";
import { pages, type PageKey } from "../seo";

/**
 * Visible breadcrumbs for inner pages. The BreadcrumbList structured data in seo.ts
 * describes the same trail, so what search engines read matches what visitors see.
 */
export default function Breadcrumbs({ page, className = "" }: { page: Exclude<PageKey, "home" | "notFound">; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        <li>
          <a href={pages.home.path} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            {pages.home.name}
          </a>
        </li>
        <li aria-hidden="true" className="opacity-50">/</li>
        <li aria-current="page">{pages[page].name}</li>
      </ol>
    </nav>
  );
}
