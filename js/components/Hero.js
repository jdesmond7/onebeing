export function Hero() {
  return `
    <section id="hero" class="hero">
      <div class="hero-media" aria-hidden="true">
        <img src="./images/hero2.png" alt="" />
      </div>
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <p class="eyebrow reveal">HUMAN PERFORMANCE CONSULTING</p>
        <h1 class="reveal">EL BIENESTAR NO ES UN LUJO.<br /><span class="hero-emphasis">ES TU VENTAJA COMPETITIVA</span></h1>
        <p class="hero-subtitle reveal">
          Ayudamos a empresas a mejorar el rendimiento de sus equipos optimizando su energia fisica, mental y emocional.
        </p>
        <div class="hero-actions reveal">
          <a href="#final-cta" class="btn btn-primary">Haz tu diganostico</a>
        </div>
      </div>
    </section>
  `;
}
