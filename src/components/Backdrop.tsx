import React from "react";

/**
 * The one background treatment: soft pink, carnation and lime glows behind a section. `strong` is the brighter one for the first screen.
 * The parent needs `relative isolate overflow-hidden`.
 */
export default function Backdrop({ tone = "dark", strong = false }: { tone?: "dark" | "light" | "footer"; strong?: boolean }) {
  return <div aria-hidden="true" className={`backdrop ${strong ? "backdrop-strong" : `backdrop-${tone}`}`} />;
}
