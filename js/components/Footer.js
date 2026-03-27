export function Footer() {
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="container footer-shell">
        <p>&copy; ${year} ONEBEING. Human Performance Consulting.</p>
      </div>
    </footer>
  `;
}
