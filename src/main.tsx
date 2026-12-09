import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import "./styles/doors.css";
import "./styles/effects.css";
import "./styles/couple.css";
import "./styles/details.css";
import "./styles/music.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
