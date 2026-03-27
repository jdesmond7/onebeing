export function Results() {
  return `
    <section id="results" class="section reveal">
      <div class="container">
        <h2>Resultados</h2>
        <div class="results-grid" role="list" aria-label="Espacio para metricas y testimonios">
          <article class="result-tile" role="listitem">
            <p class="result-label">Metrica clave</p>
            <p class="result-value">+XX%</p>
            <p class="result-copy">Incremento en rendimiento de equipo tras implementar el framework.</p>
          </article>
          <article class="result-tile" role="listitem">
            <p class="result-label">Metrica clave</p>
            <p class="result-value">-XX%</p>
            <p class="result-copy">Reduccion en indicadores de desgaste y ausentismo operativo.</p>
          </article>
          <article class="result-tile" role="listitem">
            <p class="result-label">Testimonio</p>
            <p class="result-value">"..."</p>
            <p class="result-copy">Espacio reservado para cita de cliente corporativo.</p>
          </article>
          <article class="result-tile" role="listitem">
            <p class="result-label">Caso</p>
            <p class="result-value">Sector</p>
            <p class="result-copy">Espacio para resumen breve de caso de impacto organizacional.</p>
          </article>
        </div>
      </div>
    </section>
  `;
}
