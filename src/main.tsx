import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./features/prototype/app";
import { AppErrorBoundary } from "./features/prototype/error-boundary";
import { installErrorDiagnostics, recordDiagnostic } from "./features/prototype/diagnostics";
import "./app/globals.css";
installErrorDiagnostics(window);
createRoot(document.getElementById("root")!, {
  onCaughtError: () => recordDiagnostic("render-error"),
  onUncaughtError: () => recordDiagnostic("unhandled-error"),
}).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
);
