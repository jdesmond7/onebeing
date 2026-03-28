export function Results() {
  return `
    <section id="results" class="section reveal">
      <div class="container">
        <h2 class="results-heading">RESULTADOS ONEBEING</h2>
        <div class="results-grid" role="list" aria-label="Metricas de impacto">
          <article
            class="result-tile"
            role="listitem"
            aria-label="Rendimiento, incremento del 64 por ciento"
          >
            <p class="result-label">Rendimiento</p>
            <p class="result-value">
              <span class="result-value-row">
                <span class="result-sign" aria-hidden="true">+</span><span class="result-value-number" data-result-target="64">0</span><span class="result-suffix" aria-hidden="true">%</span>
              </span>
            </p>
            <p class="result-copy">Incremento en rendimiento de equipo tras implementar el framework.</p>
          </article>
          <article
            class="result-tile"
            role="listitem"
            aria-label="Ausentismo, reduccion del 87 por ciento"
          >
            <p class="result-label">Ausentismo</p>
            <p class="result-value">
              <span class="result-value-row">
                <span class="result-sign" aria-hidden="true">-</span><span class="result-value-number" data-result-target="87">0</span><span class="result-suffix" aria-hidden="true">%</span>
              </span>
            </p>
            <p class="result-copy">Reduccion en ausentismo operativo tras la intervencion.</p>
          </article>
        </div>
      </div>
    </section>
  `;
}
