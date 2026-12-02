import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import DarkLight from "./DarkLight.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {/* <DarkLight /> */}
  </StrictMode>,
);
