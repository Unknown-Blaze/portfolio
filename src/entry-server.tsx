import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";

// Rendered once at build time into dist/index.html, so readers without JavaScript (ATS parsers, scrapers, link
// checkers) get the whole sheet as text. The client still mounts with createRoot and replaces it on load.
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
