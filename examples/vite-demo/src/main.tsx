import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "kovax-react";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultColorMode="system">
      <App />
    </ThemeProvider>
  </StrictMode>,
);
