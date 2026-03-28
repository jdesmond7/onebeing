import { Header } from "./components/Header.js";
import { Footer } from "./components/Footer.js";
import { SobreMain } from "./components/SobreMain.js";
import { initPageChrome } from "./page-chrome.js";

const app = document.querySelector("#app");

app.innerHTML = `
  ${Header({ pagePath: "./index.html" })}
  ${SobreMain()}
  ${Footer({ pagePath: "./index.html" })}
`;

initPageChrome(".sobre-page.reveal");
