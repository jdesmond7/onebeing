import { Header } from "./components/Header.js";
import { Footer } from "./components/Footer.js";
import { ConsultoriaMain } from "./components/ConsultoriaMain.js";
import { initPageChrome } from "./page-chrome.js";

const app = document.querySelector("#app");

app.innerHTML = `
  ${Header({ pagePath: "./index.html" })}
  ${ConsultoriaMain()}
  ${Footer({ pagePath: "./index.html" })}
`;

initPageChrome(".consultoria-section.reveal");
