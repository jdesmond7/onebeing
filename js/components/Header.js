const CONSULTORIA_PAGE = "./consultoria.html";
const SERVICIOS_PAGE = "./servicios.html";
const SOBRE_PAGE = "./sobre-onebeing.html";

export function Header(options = {}) {
  const pagePath = options.pagePath ?? "";
  const home = pagePath ? `${pagePath}#hero` : "#hero";

  return `
    <header class="site-header">
      <div class="container nav-shell">
        <a class="brand" href="${home}" aria-label="ONEBEING inicio">
          <img src="./images/OneBeing+BLANCO.png.webp" alt="ONEBEING" />
        </a>
        <div class="nav-actions">
          <nav aria-label="Navegacion principal">
            <ul class="nav-links">
              <li><a href="${SERVICIOS_PAGE}">Servicios</a></li>
              <li><a href="${SOBRE_PAGE}">Sobre ONEBEING</a></li>
            </ul>
          </nav>
          <a class="btn btn-small btn-primary" href="${CONSULTORIA_PAGE}">Diagnóstico</a>
          <a class="btn btn-small btn-ghost" href="${CONSULTORIA_PAGE}">Consultoría</a>
        </div>
      </div>
    </header>
  `;
}
