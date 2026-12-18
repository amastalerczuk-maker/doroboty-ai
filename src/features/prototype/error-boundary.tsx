import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { STORAGE_KEY } from "./storage";
import { downloadText } from "./downloads";
import { DiagnosticActions, SupportInstructions } from "./support";

function lastSavedScenario() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export class AppErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const original = lastSavedScenario();
    return (
      <main
        className="prototype-section max-w-3xl"
        tabIndex={-1}
        ref={(node) => {
          node?.focus();
        }}
      >
        <section className="prototype-panel prototype-form" aria-labelledby="recovery-title">
          <h1 id="recovery-title">Nie udało się wyświetlić prototypu</h1>
          <p>
            Jeśli zapis jest dostępny, pobierz go przed odświeżeniem strony. Nie resetujemy
            scenariusza. Zmiany, których nie udało się wcześniej zapisać, mogą wymagać ponownego
            wprowadzenia.
          </p>
          <div className="flex flex-wrap gap-3">
            {original !== null && (
              <Button
                variant="outline"
                onClick={() =>
                  downloadText("doroboty-zapis-do-odzyskania.txt", original, "text/plain")
                }
              >
                Pobierz ostatni zapis
              </Button>
            )}
            <Button onClick={() => window.location.reload()}>Odśwież stronę</Button>
          </div>
          <h2>Zgłoś problem</h2>
          <SupportInstructions />
          <DiagnosticActions />
        </section>
      </main>
    );
  }
}
