export function QuoteCarousel() {
  const items = [
    {
      image: "./images/burnout1.jpg",
      imageAlt: "Retrato de la persona citada",
      quote:
        "LA MANERA EN LA QUE CUENTAS TU HISTORIA EN LINEA ES SUMAMENTE IMPORTANTE",
      source: "Fuente de la cita",
    },
    {
      image: "./images/burnout2.jpg",
      imageAlt: "Retrato de la persona citada",
      quote:
        "EL RENDIMIENTO SOSTENIBLE NACE CUANDO LA ENERGIA DEL EQUIPO ESTA ALINEADA CON LA ESTRATEGIA DEL NEGOCIO",
      source: "Nombre del autor, cargo",
    },
    {
      image: "./images/burnout3.jpg",
      imageAlt: "Retrato de la persona citada",
      quote:
        "LIDERAR HOY ES CREAR CONDICIONES PARA QUE LAS PERSONAS PUEDAN DAR LO MEJOR DE SI, SIN QUEMARSE",
      source: "Organizacion o publicacion",
    },
  ];

  const slides = items
    .map(
      (item, i) => `
    <article
      class="quotes-slide${i === 0 ? " is-active" : ""}"
      data-quote-index="${i}"
      role="group"
      aria-roledescription="slide"
      aria-label="${i + 1} de ${items.length}"
      aria-hidden="${i === 0 ? "false" : "true"}"
    >
      <div class="quotes-slide-inner">
        <img
          class="quotes-avatar"
          src="${item.image}"
          alt="${item.imageAlt}"
          width="120"
          height="120"
          loading="${i === 0 ? "eager" : "lazy"}"
        />
        <blockquote class="quotes-text">
          <p>${item.quote}</p>
        </blockquote>
        <cite class="quotes-source">${item.source}</cite>
      </div>
    </article>
  `
    )
    .join("");

  return `
    <section id="quotes" class="section quotes-section reveal" aria-labelledby="quotes-heading">
      <h2 id="quotes-heading" class="visually-hidden">Citas</h2>
      <div class="quotes-lines" aria-hidden="true">
        <svg class="quotes-wave-svg" viewBox="0 0 1440 96" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="none" stroke="currentColor" stroke-width="2.5" d="M0,32 C240,8 480,56 720,32 C960,8 1200,56 1440,32"/>
          <path fill="none" stroke="currentColor" stroke-width="2.5" d="M0,52 C240,28 480,76 720,52 C960,28 1200,76 1440,52"/>
          <path fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.45" d="M0,72 C240,48 480,88 720,72 C960,48 1200,88 1440,72"/>
        </svg>
      </div>
      <div class="container quotes-carousel">
        <button type="button" class="quotes-nav quotes-nav-prev" aria-label="Cita anterior">
          <svg class="quotes-nav-svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M15 6l-6 6 6 6"/>
          </svg>
        </button>
        <div class="quotes-viewport">
          ${slides}
        </div>
        <button type="button" class="quotes-nav quotes-nav-next" aria-label="Cita siguiente">
          <svg class="quotes-nav-svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6"/>
          </svg>
        </button>
      </div>
    </section>
  `;
}
