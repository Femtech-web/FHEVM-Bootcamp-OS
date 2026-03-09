import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/globals.css";
import { ACTIVE_FONT_PRESET, THEME_CONFIG } from "@/config/theme";

const root = document.documentElement;
root.setAttribute("data-font", ACTIVE_FONT_PRESET);
root.setAttribute("data-mode", THEME_CONFIG.colorMode);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
