import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/inter";
import App from "./App";
import "./styles/global.css";
import "./styles/navbar.css";
import "./styles/hero.css";
import "./styles/contributions.css";
import "./styles/footer.css";
import "./styles/placeholder.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
