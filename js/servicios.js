import { Header } from "./components/Header.js";
import { Footer } from "./components/Footer.js";
import { ServiciosMain } from "./components/ServiciosMain.js";
import { initPageChrome } from "./page-chrome.js";

const app = document.querySelector("#app");

app.innerHTML = `
  ${Header({ pagePath: "./index.html" })}
  ${ServiciosMain()}
  ${Footer({ pagePath: "./index.html" })}
`;

initPageChrome(".servicios-page.reveal");
