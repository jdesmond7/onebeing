export function Header() {
  return `
    <header class="site-header">
      <div class="container nav-shell">
        <a class="brand" href="#hero" aria-label="ONEBEING inicio">
          <img src="./images/OneBeing+BLANCO.png.webp" alt="ONEBEING" />
        </a>
        <nav aria-label="Navegacion principal">
          <ul class="nav-links">
            <li><a href="#problem">Riesgo</a></li>
            <li><a href="#solution">Solucion</a></li>
            <li><a href="#framework">Framework</a></li>
            <li><a href="#about">Nosotros</a></li>
          </ul>
        </nav>
        <a class="btn btn-small" href="#final-cta">Agendar</a>
      </div>
    </header>
  `;
}
