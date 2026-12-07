import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

if (typeof window !== "undefined") gsap.registerPlugin(CustomEase);

export type KineticLink = { label: string; href: string };
export type KineticGroup = { title: string; links: KineticLink[] };

type Props = {
  open: boolean;
  onClose: () => void;
  /** The big links down the left. */
  primary: KineticLink[];
  /** Smaller grouped links (services, industries). */
  groups: KineticGroup[];
  /** The menu button, so Tab can loop through it and the menu. */
  toggleRef?: React.RefObject<HTMLElement | null>;
};

/**
 * Full-screen kinetic menu (GSAP). Slides three panels in, lifts the links up,
 * and floats a shape behind whichever big link you hover.
 * The open/close button lives in the header; this is just the overlay.
 */
export function KineticMenu({ open, onClose, primary, groups, toggleRef }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Easing, once.
  useEffect(() => {
    try {
      if (!gsap.parseEase("main")) CustomEase.create("main", "0.65, 0.01, 0.05, 0.99");
    } catch {
      /* falls back to the default ease */
    }
  }, []);

  // Shape that appears behind the hovered big link.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    el.querySelectorAll<HTMLElement>(".menu-list-item[data-shape]").forEach((item) => {
      const shape = el.querySelector<SVGElement>(`.bg-shape-${item.dataset.shape}`);
      if (!shape) return;
      const parts = shape.querySelectorAll(".shape-element");
      const enter = () => {
        el.querySelectorAll(".bg-shape").forEach((s) => s.classList.remove("active"));
        shape.classList.add("active");
        gsap.fromTo(
          parts,
          { scale: 0.5, opacity: 0, rotation: -10 },
          { scale: 1, opacity: 1, rotation: 0, duration: reduce ? 0 : 0.35, stagger: reduce ? 0 : 0.04, ease: "back.out(1.5)", overwrite: "auto" },
        );
      };
      const leave = () =>
        gsap.to(parts, { scale: 0.8, opacity: 0, duration: reduce ? 0 : 0.3, ease: "power2.in", overwrite: "auto", onComplete: () => shape.classList.remove("active") });
      item.addEventListener("mouseenter", enter);
      item.addEventListener("mouseleave", leave);
      item.addEventListener("focusin", enter);
      item.addEventListener("focusout", leave);
      cleanups.push(() => {
        item.removeEventListener("mouseenter", enter);
        item.removeEventListener("mouseleave", leave);
        item.removeEventListener("focusin", enter);
        item.removeEventListener("focusout", leave);
      });
    });
    return () => cleanups.forEach((c) => c());
  }, []);

  // Open / close animation.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      if (!open) return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = reduce ? 0 : undefined;
    const ctx = gsap.context(() => {
      const wrap = el;
      const menu = el.querySelector(".menu-content");
      const overlay = el.querySelector(".overlay");
      const panels = el.querySelectorAll(".backdrop-layer");
      const links = el.querySelectorAll(".nav-link-text");
      const fades = el.querySelectorAll("[data-menu-fade]");
      const tl = gsap.timeline({ defaults: { ease: "main", duration: reduce ? 0 : 0.4 } });
      if (open) {
        wrap.setAttribute("data-nav", "open");
        tl.set(wrap, { display: "block" })
          .set(menu, { xPercent: 0 }, "<")
          .fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1 }, "<")
          .fromTo(panels, { xPercent: 101 }, { xPercent: 0, stagger: reduce ? 0 : 0.05, duration: reduce ? 0 : 0.35 }, "<")
          .fromTo(links, { yPercent: 140, rotate: 10 }, { yPercent: 0, rotate: 0, stagger: reduce ? 0 : 0.03, duration: reduce ? 0 : 0.4 }, "<+=0.12")
          .fromTo(fades, { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0, stagger: reduce ? 0 : 0.02, duration: reduce ? 0 : 0.3, clearProps: "transform,opacity,visibility" }, "<+=0.05");
      } else {
        wrap.setAttribute("data-nav", "closed");
        tl.to(overlay, { autoAlpha: 0, duration: d ?? 0.2 })
          .to(menu, { xPercent: 120, duration: d ?? 0.3 }, "<")
          .set(wrap, { display: "none" });
      }
    }, el);
    return () => ctx.revert();
  }, [open]);

  // Focus: into the menu on open, Escape closes, Tab stays inside.
  useEffect(() => {
    if (!open) return;
    const links = () => Array.from(root.current?.querySelectorAll<HTMLElement>("a") ?? []);
    const t = window.setTimeout(() => links()[0]?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        toggleRef?.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [toggleRef?.current, ...links()].filter(Boolean) as HTMLElement[];
      const a = items[0];
      const z = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, toggleRef]);

  return (
    <div ref={root} id="site-menu" data-nav="closed" className="nav-overlay-wrapper" aria-hidden={!open}>
      <div className="overlay" onClick={onClose} />
      <nav className="menu-content" aria-label="Menu">
        <div className="menu-bg" aria-hidden="true">
          <div className="backdrop-layer first" />
          <div className="backdrop-layer second" />
          <div className="backdrop-layer" />
          <div className="ambient-background-shapes">
            <svg className="bg-shape bg-shape-1" viewBox="0 0 400 400" fill="none">
              <circle className="shape-element" cx="80" cy="120" r="40" fill="rgba(185,206,92,0.15)" />
              <circle className="shape-element" cx="300" cy="80" r="60" fill="rgba(255,255,255,0.12)" />
              <circle className="shape-element" cx="200" cy="300" r="80" fill="rgba(236,72,153,0.1)" />
              <circle className="shape-element" cx="350" cy="280" r="30" fill="rgba(185,206,92,0.18)" />
            </svg>
            <svg className="bg-shape bg-shape-2" viewBox="0 0 400 400" fill="none">
              <path className="shape-element" d="M0 200 Q100 100, 200 200 T 400 200" stroke="rgba(185,206,92,0.2)" strokeWidth="60" fill="none" />
              <path className="shape-element" d="M0 280 Q100 180, 200 280 T 400 280" stroke="rgba(185,206,92,0.15)" strokeWidth="40" fill="none" />
            </svg>
            <svg className="bg-shape bg-shape-3" viewBox="0 0 400 400" fill="none">
              {[50, 150, 250, 350].map((x, i) => (
                <circle key={x} className="shape-element" cx={x} cy="50" r="8" fill={["rgba(185,206,92,0.3)", "rgba(255,255,255,0.3)", "rgba(236,72,153,0.3)", "rgba(185,206,92,0.3)"][i]} />
              ))}
              {[100, 200, 300].map((x, i) => (
                <circle key={`b${x}`} className="shape-element" cx={x} cy="150" r="12" fill={["rgba(255,255,255,0.25)", "rgba(236,72,153,0.25)", "rgba(185,206,92,0.25)"][i]} />
              ))}
              {[50, 150, 250, 350].map((x, i) => (
                <circle key={`c${x}`} className="shape-element" cx={x} cy="250" r="10" fill={["rgba(236,72,153,0.3)", "rgba(185,206,92,0.3)", "rgba(255,255,255,0.3)", "rgba(185,206,92,0.3)"][i]} />
              ))}
              {[100, 200, 300].map((x, i) => (
                <circle key={`d${x}`} className="shape-element" cx={x} cy="350" r="6" fill={["rgba(185,206,92,0.3)", "rgba(255,255,255,0.3)", "rgba(236,72,153,0.3)"][i]} />
              ))}
            </svg>
            <svg className="bg-shape bg-shape-4" viewBox="0 0 400 400" fill="none">
              <path className="shape-element" d="M100 100 Q150 50, 200 100 Q250 150, 200 200 Q150 250, 100 200 Q50 150, 100 100" fill="rgba(185,206,92,0.14)" />
              <path className="shape-element" d="M250 200 Q300 150, 350 200 Q400 250, 350 300 Q300 350, 250 300 Q200 250, 250 200" fill="rgba(236,72,153,0.12)" />
            </svg>
            <svg className="bg-shape bg-shape-5" viewBox="0 0 400 400" fill="none">
              <line className="shape-element" x1="0" y1="100" x2="300" y2="400" stroke="rgba(185,206,92,0.15)" strokeWidth="30" />
              <line className="shape-element" x1="100" y1="0" x2="400" y2="300" stroke="rgba(185,206,92,0.14)" strokeWidth="25" />
              <line className="shape-element" x1="200" y1="0" x2="400" y2="200" stroke="rgba(236,72,153,0.1)" strokeWidth="20" />
            </svg>
          </div>
        </div>

        <div className="menu-content-wrapper">
          <ul className="menu-list">
            {primary.map((l, i) => (
              <li key={l.href} className="menu-list-item" data-shape={(i % 5) + 1}>
                <a href={l.href} onClick={onClose} className="nav-link">
                  <span className="nav-link-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="nav-link-text">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="menu-groups">
            {groups.map((g) => (
              <div key={g.title} data-menu-fade>
                <p className="menu-group-title">{g.title}</p>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} onClick={onClose} className="menu-group-link">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}

export default KineticMenu;
