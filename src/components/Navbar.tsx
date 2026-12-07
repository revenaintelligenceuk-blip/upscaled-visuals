import React, { useEffect, useRef, useState } from "react";
import { siteConfig } from "../siteConfig";
import ContactButton from "./ContactButton";
import { contentPages, contentPath } from "../content/pages";
const loadMenu = () => import("@/components/ui/sterling-gate-kinetic-navigation");
const KineticMenu = React.lazy(() => loadMenu().then((m) => ({ default: m.KineticMenu })));

export default function Navbar() {
  const { navigation, brand } = siteConfig;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState("");
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLElement>(null);

  // Slide the highlight under whichever link matches the section on screen.
  useEffect(() => {
    const place = () => {
      const link = navRef.current?.querySelector<HTMLElement>('[aria-current="location"]');
      setPill((p) => (link ? { left: link.offsetLeft, width: link.offsetWidth } : { ...p, width: 0 }));
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [current]);

  // Header background, plus the thin brass line showing how far down the page you are.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      // The current section is the last one whose top has passed 40% of the screen.
      let active = "";
      let activeTop = -Infinity;
      for (const { href } of siteConfig.navigation) {
        const id = href.split("#")[1];
        const top = id ? document.getElementById(id)?.getBoundingClientRect().top : undefined;
        if (top !== undefined && top <= window.innerHeight * 0.4 && top > activeTop) {
          active = href;
          activeTop = top;
        }
      }
      // Past the last linked section, nothing is highlighted.
      const picker = document.getElementById("need");
      if (picker && picker.getBoundingClientRect().top <= window.innerHeight * 0.4) active = "";
      setCurrent(active);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toggleRef = useRef<HTMLButtonElement>(null);
  // The menu code (GSAP) loads after the page is idle, so it never slows first paint.
  const [menuReady, setMenuReady] = useState(false);
  useEffect(() => {
    const go = () => loadMenu().then(() => setMenuReady(true));
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const id = w.requestIdleCallback ? w.requestIdleCallback(go, { timeout: 3000 }) : window.setTimeout(go, 2000);
    return () => (w.cancelIdleCallback ? w.cancelIdleCallback(id) : window.clearTimeout(id));
  }, []);

  const close = React.useCallback(() => setOpen(false), []);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        open ? "border-line bg-ink" : scrolled ? "border-line bg-ink/92 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <div ref={progressRef} aria-hidden="true" style={{ transform: "scaleX(0)" }} className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-brass" />
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-20 sm:px-8">
        <a href="/#top" aria-label="Upscaled, home" className="group flex min-h-11 items-center gap-2.5">
          <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl bg-brass text-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-6 sm:h-12 sm:w-12">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 18 18 6M9 6h9v9" />
            </svg>
          </span>
          <span className="text-[1.9rem] font-semibold leading-none tracking-[-0.05em] text-ivory sm:text-[2.4rem]">
            <span className="text-brass">Up</span>scaled
          </span>
        </a>

        <nav ref={navRef} aria-label="Main" className="relative hidden items-center gap-2 text-sm text-muted lg:flex">
          <span aria-hidden="true" className="nav-pill" style={{ transform: `translateX(${pill.left}px)`, width: pill.width, opacity: pill.width ? 1 : 0 }} />
          {navigation.map((item) => {
            const on = item.href === current;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={on ? "location" : undefined}
                className={`relative flex min-h-11 items-center px-4 underline-offset-8 ${
                  on ? "text-ink" : "hover:text-ivory hover:underline hover:decoration-brass"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ContactButton small />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
          >
            <span className="menu-toggle-text" aria-hidden="true">
              <span>Menu</span>
              <span>Close</span>
            </span>
            <span className={`menu-toggle-icon${open ? " is-open" : ""}`} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

    </header>
    {(menuReady || open) && (
    <React.Suspense fallback={null}>
    <KineticMenu
      open={open}
      onClose={close}
      toggleRef={toggleRef}
      primary={navigation}
      groups={[
        { title: "Services", links: contentPages.filter((c) => c.group === "service").map((c) => ({ label: c.name, href: contentPath(c) })) },
      ]}
    />
    </React.Suspense>
    )}
    </>
  );
}
