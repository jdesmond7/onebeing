# ONEBEING

Sitio estático de **ONEBEING** (consultoría en rendimiento humano y bienestar organizacional). La home se compone en el cliente con JavaScript modular; hay páginas HTML adicionales para servicios, sobre la firma y agenda de consultoría.

## Stack

- HTML5, CSS y **JavaScript ES modules** (sin bundler).
- Fuentes: Google Fonts (Inter, Montserrat).

## Estructura

| Ruta | Descripción |
|------|-------------|
| `index.html` | Punto de entrada; monta la app en `#app` vía `js/main.js`. |
| `consultoria.html` | Agenda / Calendly. |
| `servicios.html` | Servicios. |
| `sobre-onebeing.html` | Sobre ONEBEING. |
| `styles.css` | Estilos globales. |
| `js/main.js` | Orquesta secciones de la home e interacciones compartidas. |
| `js/components/*.js` | Plantillas y bloques reutilizables (Header, Footer, Hero, etc.). |
| `js/page-chrome.js` | Comportamiento común de cabecera en páginas secundarias. |
| `images/` | Recursos gráficos. |

## Cómo verlo en local

Cualquier servidor estático sirve el proyecto (los módulos ES requieren HTTP, no `file://`):

```bash
npx --yes serve .
```

Abre la URL que indique la herramienta (por ejemplo `http://localhost:3000`).

## Despliegue

Sube el contenido del repositorio a tu hosting estático (GitHub Pages, Netlify, Vercel, etc.) manteniendo rutas relativas (`./js/...`, `./images/...`).
