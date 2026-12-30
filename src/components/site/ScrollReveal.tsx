import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Progressively reveals page content as it scrolls into view.
 * Automatically targets section-level content across every route,
 * so pages don't need to opt in manually.
 */
export function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("reveal-in");
          el.dataset["revealed"] = "done";
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const collect = () => {
      const targets: HTMLElement[] = [];

      document.querySelectorAll<HTMLElement>("main section").forEach((section) => {
        const container = section.querySelector<HTMLElement>(":scope > .container-x") ?? section;
        const kids = Array.from(container.children) as HTMLElement[];
        const group = kids.length ? kids : [section];

        group.forEach((el) => {
          // If the element is a grid/flex list of cards, stagger its children instead.
          const style = window.getComputedStyle(el);
          const isList =
            (style.display === "grid" || style.display === "flex") && el.children.length > 1;
          if (isList) {
            Array.from(el.children).forEach((child) => targets.push(child as HTMLElement));
          } else {
            targets.push(el);
          }
        });
      });

      document.querySelectorAll<HTMLElement>("footer .container-x > *").forEach((el) => {
        targets.push(el);
      });

      return targets.filter((el) => !el.dataset["revealed"]);
    };

    const scan = () => {
      const targets = collect();
      targets.forEach((el, i) => {
        el.dataset["revealed"] = "pending";
        el.classList.add("reveal");
        el.style.setProperty("--reveal-delay", `${Math.min(i % 6, 5) * 70}ms`);
        observer.observe(el);
      });
    };

    // Run now and again after paint, so route transitions that swap the DOM
    // asynchronously still get picked up.
    scan();
    const raf1 = requestAnimationFrame(() => {
      scan();
      requestAnimationFrame(scan);
    });

    // Catch content added later (lazy sections, loaders resolving, etc.)
    let timer: ReturnType<typeof setTimeout> | undefined;
    const mutation = new MutationObserver(() => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(scan, 60);
    });
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf1);
      if (timer) clearTimeout(timer);
      mutation.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
