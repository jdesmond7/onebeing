export function ConsultoriaMain() {
  return `
    <main id="main-content">
      <section class="section consultoria-section reveal" aria-labelledby="consultoria-heading">
        <div class="container consultoria-shell">
          <h1 id="consultoria-heading" class="consultoria-title">Agenda tu consultor&iacute;a</h1>
          <p class="consultoria-lead">
            Conversemos sobre los retos actuales de tu equipo y detectemos oportunidades concretas para mejorar su rendimiento.
          </p>
          <div
            class="calendly-inline-widget consultoria-calendly"
            data-url="https://calendly.com/jdesmond7"
            style="min-width:320px;height:700px;"
          ></div>
        </div>
      </section>
    </main>
  `;
}
