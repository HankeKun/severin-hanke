import { animate } from "motion/mini";
import { inView, stagger } from "motion";

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

// Tell the inline fallback in BaseLayout that the animations took over.
window.__motionReady = true;

const root = document.documentElement;
const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- Scroll reveals ---------- */

if (root.classList.contains("js-anim")) {
  inView(
    "[data-reveal]",
    (element) => {
      animate(
        element,
        { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0)"] },
        { duration: 0.8, ease },
      );
    },
    { amount: 0.2 },
  );

  inView(
    "[data-reveal-group]",
    (group) => {
      animate(
        Array.from(group.children),
        { opacity: [0, 1], transform: ["translateY(20px) scale(0.98)", "translateY(0) scale(1)"] },
        { duration: 0.7, delay: stagger(0.08), ease },
      );
    },
    { amount: 0.15 },
  );
}

/* ---------- Active section in the navigation ---------- */

const navLinks = document.querySelectorAll<HTMLAnchorElement>("[data-nav]");

if (navLinks.length && document.querySelector("main section[id]")) {
  const setActive = (id: string | null) => {
    navLinks.forEach((link) => link.toggleAttribute("data-active", link.dataset.nav === id));
  };

  // A section counts as active while it crosses the middle of the viewport.
  inView(
    "main section[id]",
    (section) => {
      setActive(section.id);
      return () => {
        if (document.querySelector("[data-nav][data-active]")?.getAttribute("data-nav") === section.id) {
          setActive(null);
        }
      };
    },
    { margin: "-50% 0px -50% 0px" },
  );
}

/* ---------- Spotlight that follows the pointer ---------- */

document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--y", `${event.clientY - rect.top}px`);
  });
});
