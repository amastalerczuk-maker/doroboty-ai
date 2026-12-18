import { useState } from "react";
import { Button } from "@/components/ui/button";
import { clearDiagnostics, diagnosticReport } from "./diagnostics";
import { downloadText } from "./downloads";

export function SupportInstructions() {
  return (
    <>
      <p>
        Przekaż zgłoszenie osobie, która zaprosiła Cię do testów, przez ten sam kanał, którym
        otrzymano zaproszenie.
      </p>
      <p>
        Opisz kroki prowadzące do problemu, oczekiwany wynik i używaną przeglądarkę. Nie przesyłaj
        CV, danych osobowych ani pełnego eksportu scenariusza.
      </p>
      <p>
        Diagnostyka zawiera wyłącznie kody zdarzeń i czas ich wystąpienia, bez treści formularzy,
        nazw osób i adresów stron. Ostatnie 20 zdarzeń pozostaje w tej przeglądarce. Plik wysyłasz
        samodzielnie, jeśli chcesz go dołączyć do zgłoszenia.
      </p>
    </>
  );
}

export function DiagnosticActions() {
  const [message, setMessage] = useState("");
  return (
    <>
      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          onClick={() => downloadText("doroboty-diagnostyka.json", diagnosticReport())}
        >
          Pobierz diagnostykę
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setMessage(
              clearDiagnostics()
                ? "Wyczyszczono lokalną diagnostykę."
                : "Wyczyszczono diagnostykę w pamięci. Przeglądarka nie pozwala usunąć zapisu na dysku.",
            );
          }}
        >
          Wyczyść diagnostykę
        </Button>
      </div>
      {message && <p role="status">{message}</p>}
    </>
  );
}

export function SupportPanel() {
  return (
    <section className="prototype-panel prototype-form mt-6" aria-labelledby="support-title">
      <h2 id="support-title">Zgłoś problem</h2>
      <SupportInstructions />
      <DiagnosticActions />
    </section>
  );
}

export function SupportPage() {
  return (
    <section className="prototype-section max-w-4xl">
      <h1>Pomoc i zgłaszanie problemów</h1>
      <SupportPanel />
    </section>
  );
}
