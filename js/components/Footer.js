const INSTAGRAM_URL = "https://www.instagram.com/onebeing.mx/?hl=es";
const CONSULTORIA_PAGE = "./consultoria.html";
const SERVICIOS_PAGE = "./servicios.html";
const SOBRE_PAGE = "./sobre-onebeing.html";

export function Footer(options = {}) {
  const pagePath = options.pagePath ?? "";
  const to = (id) => (pagePath ? `${pagePath}#${id}` : `#${id}`);
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="container footer-main">
        <nav class="footer-sitemap" aria-labelledby="footer-site-heading">
          <h2 id="footer-site-heading" class="footer-heading">Secciones</h2>
          <ul class="footer-links footer-links--grid">
            <li><a href="${to("hero")}">Inicio</a></li>
            <li><a href="${SERVICIOS_PAGE}">Servicios</a></li>
            <li><a href="${SOBRE_PAGE}">Sobre ONEBEING</a></li>
            <li><a href="${to("problem")}">Riesgo</a></li>
            <li><a href="${to("impact")}">Impacto</a></li>
            <li><a href="${to("solution")}">Solucion</a></li>
            <li><a href="${to("how-it-works")}">Como funciona</a></li>
            <li><a href="${to("framework")}">Framework</a></li>
            <li><a href="${to("results")}">Resultados</a></li>
            <li><a href="${to("quotes")}">Citas</a></li>
            <li><a href="${CONSULTORIA_PAGE}">Agenda</a></li>
          </ul>
        </nav>
        <div class="footer-contact-block" aria-labelledby="footer-contact-heading">
          <h2 id="footer-contact-heading" class="footer-heading">Contacto</h2>
          <ul class="footer-links">
            <li>
              <a
                href="${INSTAGRAM_URL}"
                target="_blank"
                rel="noopener noreferrer"
              >Instagram</a>
            </li>
            <li><a href="mailto:contacto@onebeing.com">contacto@onebeing.com</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bar">
        <div class="container">
          <p class="footer-copy">&copy; ${year} ONEBEING. Human Performance Consulting.</p>
        </div>
      </div>
    </footer>
  `;
}
