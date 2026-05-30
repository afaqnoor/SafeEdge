"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * GlobalScrollAnimator
 *
 * Automatically finds sections, headings, cards, and grids on every page
 * and animates them in as they scroll into the viewport.
 *
 * No manual markup changes needed on any page — this runs globally
 * via the root layout.
 */
export default function GlobalScrollAnimator() {
  const pathname = usePathname();

  useEffect(() => {
    // Small delay so the DOM is fully painted after route change
    const timer = setTimeout(() => {
      setupAnimations();
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

function setupAnimations() {
  // ── 1. Section-level fade-up ──────────────────────────────────
  document.querySelectorAll("section").forEach((el) => {
    if (!el.hasAttribute("data-sa")) {
      el.setAttribute("data-sa", "1");
      el.classList.add("scroll-animate", "scroll-animate-up");
    }
  });

  // ── 2. Page headings (h1) ─────────────────────────────────────
  document.querySelectorAll("h1").forEach((el) => {
    if (!el.hasAttribute("data-sa")) {
      el.setAttribute("data-sa", "1");
      el.classList.add("scroll-animate", "scroll-animate-up");
    }
  });

  // ── 3. Section headings (h2) ──────────────────────────────────
  document.querySelectorAll("h2").forEach((el) => {
    if (!el.hasAttribute("data-sa")) {
      el.setAttribute("data-sa", "1");
      el.classList.add("scroll-animate", "scroll-animate-up");
    }
  });

  // ── 4. Grid containers → stagger children ─────────────────────
  document.querySelectorAll(".grid").forEach((el) => {
    if (!el.hasAttribute("data-sa")) {
      el.setAttribute("data-sa", "1");
      el.classList.add("scroll-animate-stagger");
    }
  });

  // ── 5. Individual stat / info cards (non-grid) ────────────────
  document
    .querySelectorAll(
      ".rounded-2xl:not(.grid *), .rounded-3xl:not(.grid *)"
    )
    .forEach((el, i) => {
      if (!el.hasAttribute("data-sa")) {
        el.setAttribute("data-sa", "1");
        el.classList.add(
          "scroll-animate",
          "scroll-animate-scale",
          `scroll-delay-${(i % 4) + 1}`
        );
      }
    });

  // ── 6. Banner / package strip ─────────────────────────────────
  document
    .querySelectorAll(".relative.mb-16, .relative.mb-12")
    .forEach((el) => {
      if (!el.hasAttribute("data-sa")) {
        el.setAttribute("data-sa", "1");
        el.classList.add("scroll-animate", "scroll-animate-up");
      }
    });

  // ── Observe everything we just tagged ────────────────────────
  const allTargets = document.querySelectorAll(
    ".scroll-animate, .scroll-animate-stagger"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          // Keep observing so re-scrolling up and back re-triggers (optional)
          // observer.unobserve(entry.target); // uncomment to animate only once
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  allTargets.forEach((el) => observer.observe(el));

  // Immediately reveal anything already in the viewport
  allTargets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add("in-view");
    }
  });
}
