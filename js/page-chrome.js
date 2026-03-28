export function initPageChrome(revealSelector) {
  const header = document.querySelector(".site-header");
  let lastScrollY = window.scrollY;
  let ticking = false;

  const updateHeaderVisibility = () => {
    const currentScrollY = window.scrollY;
    const scrollingDown = currentScrollY > lastScrollY;
    const hasPassedStart = currentScrollY > 90;

    if (!header) return;

    if (!hasPassedStart || !scrollingDown) {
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

  const revealEl = document.querySelector(revealSelector);
  if (revealEl) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );
    observer.observe(revealEl);
  }
}
