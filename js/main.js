import { Header } from "./components/Header.js";
import { Hero } from "./components/Hero.js";
import { Marquee } from "./components/Marquee.js";
import { Problem } from "./components/Problem.js";
import { Impact } from "./components/Impact.js";
import { Solution } from "./components/Solution.js";
import { HowItWorks } from "./components/HowItWorks.js";
import { Framework } from "./components/Framework.js";
import { Results } from "./components/Results.js";
import { QuoteCarousel } from "./components/QuoteCarousel.js";
import { About } from "./components/About.js";
import { FinalCTA } from "./components/FinalCTA.js";
import { Footer } from "./components/Footer.js";

const app = document.querySelector("#app");

app.innerHTML = `
  ${Header()}
  <main id="main-content">
    ${Hero()}
    ${Marquee()}
    ${Problem()}
    ${Impact()}
    ${Solution()}
    ${HowItWorks()}
    ${Framework()}
    ${Results()}
    ${QuoteCarousel()}
    ${About()}
    ${FinalCTA()}
  </main>
  ${Footer()}
`;

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -48px 0px",
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

const header = document.querySelector(".site-header");
let lastScrollY = window.scrollY;
let ticking = false;

const updateHeaderVisibility = () => {
  const currentScrollY = window.scrollY;
  const scrollingDown = currentScrollY > lastScrollY;
  const hasPassedHeroStart = currentScrollY > 90;

  if (!header) return;

  if (!hasPassedHeroStart || !scrollingDown) {
    header.classList.remove("is-hidden");
  } else {
    header.classList.add("is-hidden");
  }

  lastScrollY = currentScrollY;
  ticking = false;
};

window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateHeaderVisibility);
  },
  { passive: true }
);

const shouldReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const carousels = document.querySelectorAll('[data-carousel="auto"]');

carousels.forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll(".problem-slide"));
  if (slides.length < 2) return;

  let activeIndex = 0;
  if (shouldReduceMotion) return;

  window.setInterval(() => {
    slides[activeIndex].classList.remove("is-active");
    activeIndex = (activeIndex + 1) % slides.length;
    slides[activeIndex].classList.add("is-active");
  }, 5200);
});

const frameworkTitle = document.querySelector(".framework-hef-title");
const frameworkTagline = document.querySelector(".framework-tagline");

const syncFrameworkTaglineWidth = () => {
  if (!frameworkTitle || !frameworkTagline) return;
  const w = frameworkTitle.getBoundingClientRect().width;
  frameworkTagline.style.width = `${Math.round(w)}px`;
};

const runFrameworkWidthSync = () => {
  syncFrameworkTaglineWidth();
  if (!frameworkTitle || !frameworkTagline) return;
  const ro = new ResizeObserver(() => syncFrameworkTaglineWidth());
  ro.observe(frameworkTitle);
};

if (document.fonts?.ready) {
  document.fonts.ready.then(runFrameworkWidthSync);
} else {
  runFrameworkWidthSync();
}
window.addEventListener("resize", syncFrameworkTaglineWidth);

const quotesSection = document.querySelector("#quotes");
if (quotesSection) {
  const slides = Array.from(quotesSection.querySelectorAll(".quotes-slide"));
  const prevBtn = quotesSection.querySelector(".quotes-nav-prev");
  const nextBtn = quotesSection.querySelector(".quotes-nav-next");
  let quoteIndex = 0;

  const showQuote = (nextIndex) => {
    const n = slides.length;
    if (n === 0) return;
    const i = ((nextIndex % n) + n) % n;
    quoteIndex = i;
    slides.forEach((slide, idx) => {
      const active = idx === i;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });
  };

  prevBtn?.addEventListener("click", () => showQuote(quoteIndex - 1));
  nextBtn?.addEventListener("click", () => showQuote(quoteIndex + 1));

  quotesSection.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      showQuote(quoteIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      showQuote(quoteIndex + 1);
    }
  });
}
