export function Marquee() {
  const text = "Wellness in Motion Leadership in Action";
  return `
    <section class="ticker" aria-label="Mensaje en movimiento">
      <div class="ticker-inner" aria-hidden="true">
        <div class="ticker-track">
          <span>${text}</span>
          <span>${text}</span>
          <span>${text}</span>
          <span>${text}</span>
          <span>${text}</span>
          <span>${text}</span>
        </div>
        <div class="ticker-track">
          <span>${text}</span>
          <span>${text}</span>
          <span>${text}</span>
          <span>${text}</span>
          <span>${text}</span>
          <span>${text}</span>
        </div>
      </div>
    </section>
  `;
}
