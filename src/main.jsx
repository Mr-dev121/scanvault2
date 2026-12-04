import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/animations.css";
import "./styles/responsive.css";
import App from "./App.jsx";

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("scan-vault-theme") || "dark";
} catch (error) {
  /* Storage can be blocked by browser privacy settings. */
}
document.documentElement.classList.toggle("light-mode", savedTheme === "light");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
