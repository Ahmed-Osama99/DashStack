import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./style/index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext";
import { ShopProvider } from "./context/ShopContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename="/DashStack">
      <ThemeProvider>
        <ShopProvider>
          <App />
        </ShopProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
