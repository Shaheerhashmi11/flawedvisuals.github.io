// Site-wide motion: Lenis smooth scroll + GSAP ScrollTrigger reveals.
// Everything here is skipped under prefers-reduced-motion, and nothing is
// hidden before JS runs: reveals use gsap.from() on elements that are still
// below the fold, so there is no flash of hidden content without JS.
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

declare global {
  interface Window { __lenis?: Lenis }
}

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce) {
  gsap.registerPlugin(ScrollTrigger);

  // --- Smooth scroll -------------------------------------------------------
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: false });
  window.__lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);

  // Freeze page scroll while any modal <dialog> is open, so the wheel doesn't
  // scroll the page behind the backdrop.
  const syncModal = () => (document.querySelector("dialog:modal") ? lenis.stop() : lenis.start());
  new MutationObserver(syncModal).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // In-page anchors glide. Lenis honours the CSS scroll-margin-top on [id]
  // (global.css), which already clears the sticky header — no extra offset.
  const headerOffset = () => 0;
  document.addEventListener("click", (e) => {
    const a = (e.target as Element)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target) return;
    e.preventDefault();
    history.pushState(null, "", url.hash);
    lenis.scrollTo(target, { offset: headerOffset() });
    (target as HTMLElement).focus?.({ preventScroll: true });
  });
  // Arriving with a hash (e.g. /letters/#write): settle smoothly onto it.
  if (location.hash) {
    const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) requestAnimationFrame(() => lenis.scrollTo(t, { offset: headerOffset(), immediate: true }));
  }

  // --- Scroll reveals -----------------------------------------------------
  const fold = () => window.innerHeight * 0.92;
  const belowFold = (el: Element) => el.getBoundingClientRect().top > fold();

  // Headings/intro copy: each section's eyebrow, title and lede rise in.
  document.querySelectorAll<HTMLElement>("main section, body > section, footer").forEach((section) => {
    const items = [...section.querySelectorAll<HTMLElement>(":scope > .stamp, :scope > h1, :scope > h2, :scope > p, :scope > div > .stamp, :scope > div > h2, :scope > div > p")]
      .filter(belowFold);
    if (!items.length) return;
    gsap.from(items, {
      y: 28, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity,visibility",
      scrollTrigger: { trigger: items[0], start: "top 88%", once: true },
    });
  });

  // Card grids: stagger children in as the grid enters.
  const grids = "[data-reveal-grid], #reels .grid, #voices .grid, #memory-box .grid";
  document.querySelectorAll<HTMLElement>(grids).forEach((grid) => {
    const cards = [...grid.children].filter(belowFold);
    if (!cards.length) return;
    // Cards carry their own CSS hover transitions on transform; pause those
    // while GSAP drives the entrance so the two don't fight frame by frame.
    cards.forEach((c) => c.classList.add("is-revealing"));
    gsap.from(cards, {
      y: 40, autoAlpha: 0, duration: 0.7, ease: "power2.out", stagger: { amount: 0.6 },
      scrollTrigger: { trigger: grid, start: "top 85%", once: true },
      clearProps: "transform,opacity,visibility",
      onComplete: () => cards.forEach((c) => c.classList.remove("is-revealing")),
    });
  });

  // Generic opt-in hook for any block.
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (!belowFold(el)) return;
    el.classList.add("is-revealing");
    gsap.from(el, {
      y: 32, autoAlpha: 0, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      clearProps: "transform,opacity,visibility",
      onComplete: () => el.classList.remove("is-revealing"),
    });
  });

  // Gentle parallax on the hero polaroid.
  const polaroid = document.querySelector<HTMLElement>("[data-hero-print]");
  if (polaroid) {
    gsap.to(polaroid, {
      yPercent: -8, ease: "none",
      scrollTrigger: { trigger: polaroid, start: "top top+=80", end: "bottom top", scrub: true },
    });
  }

  // Images loading late change layout height; keep triggers accurate.
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
