import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import BarberGo from "./pages/BarberGo/BarberGo.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BarberGo />
  </StrictMode>
);
