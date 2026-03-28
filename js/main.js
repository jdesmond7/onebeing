import { Header } from "./components/Header.js";
import { Hero } from "./components/Hero.js";
import { Marquee } from "./components/Marquee.js";
import { Problem } from "./components/Problem.js";
import { Impact } from "./components/Impact.js";
import { Solution } from "./components/Solution.js";
import { HowItWorks } from "./components/HowItWorks.js";
import { Results } from "./components/Results.js";
import { QuoteCarousel } from "./components/QuoteCarousel.js";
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
    ${Results()}
    ${QuoteCarousel()}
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

const frameworkTitle = document.querySelector("#framework .framework-hef-title");
const frameworkTagline = document.querySelector("#framework .framework-tagline");
const frameworkDesktopMq = window.matchMedia("(min-width: 720px)");

const syncFrameworkTaglineWidthDesktop = () => {
  if (!frameworkTitle || !frameworkTagline) return;
  if (!frameworkDesktopMq.matches) {
    frameworkTagline.style.width = "";
    return;
  }
  const lines = frameworkTitle.querySelectorAll(".framework-hef-line");
  let w = frameworkTitle.getBoundingClientRect().width;
  if (lines.length > 0) {
    w = 0;
    lines.forEach((line) => {
      w = Math.max(w, line.getBoundingClientRect().width);
    });
  }
  frameworkTagline.style.width = `${Math.round(w)}px`;
};

const runFrameworkTaglineWidthSync = () => {
  syncFrameworkTaglineWidthDesktop();
  if (!frameworkTitle || !frameworkTagline) return;
  const ro = new ResizeObserver(() => syncFrameworkTaglineWidthDesktop());
  ro.observe(frameworkTitle);
};

if (frameworkTitle && frameworkTagline) {
  frameworkDesktopMq.addEventListener("change", syncFrameworkTaglineWidthDesktop);
  if (document.fonts?.ready) {
    document.fonts.ready.then(runFrameworkTaglineWidthSync);
  } else {
    runFrameworkTaglineWidthSync();
  }
  window.addEventListener("resize", syncFrameworkTaglineWidthDesktop);
}

const quotesSection = document.querySelector("#quotes");
if (quotesSection) {
  const quotesViewport = quotesSection.querySelector(".quotes-viewport");
  const slides = Array.from(quotesSection.querySelectorAll(".quotes-slide"));
  const prevBtn = quotesSection.querySelector(".quotes-nav-prev");
  const nextBtn = quotesSection.querySelector(".quotes-nav-next");
  let quoteIndex = 0;

  const showQuote = (nextIndex) => {
    const n = slides.length;
    if (n === 0 || !quotesViewport) return;
    const i = ((nextIndex % n) + n) % n;
    quoteIndex = i;
    quotesViewport.style.setProperty("--quote-index", String(i));
    slides.forEach((slide, idx) => {
      slide.setAttribute("aria-hidden", idx === i ? "false" : "true");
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

const resultsRoot = document.querySelector("#results");
if (resultsRoot) {
  const resultNums = resultsRoot.querySelectorAll(".result-value-number[data-result-target]");

  const setResultNumbersFinal = () => {
    resultNums.forEach((el) => {
      const raw = el.getAttribute("data-result-target");
      if (raw != null) el.textContent = raw;
    });
  };

  const animateResultNumbers = () => {
    resultNums.forEach((el, index) => {
      const target = Number.parseInt(el.getAttribute("data-result-target"), 10);
      if (Number.isNaN(target)) return;

      window.setTimeout(() => {
        const duration = 1650;
        const t0 = performance.now();

        const tick = (now) => {
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - (1 - p) ** 2.75;
          el.textContent = String(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = String(target);
        };

        requestAnimationFrame(tick);
      }, index * 160);
    });
  };

  if (shouldReduceMotion) {
    setResultNumbersFinal();
  } else {
    let triggered = false;
    const resultsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || triggered) return;
          triggered = true;
          animateResultNumbers();
          resultsObserver.disconnect();
        });
      },
      { threshold: 0.22, rootMargin: "0px 0px -8% 0px" }
    );
    resultsObserver.observe(resultsRoot);
  }
}
