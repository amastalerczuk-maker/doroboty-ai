import { ChevronDown } from "lucide-react";
import { marekProject } from "./data/marek-project";
import type { Application } from "./model";

function ProjectSource({ label, text }: { label: string; text: string }) {
  return (
    <details className="application-description project-source">
      <summary>
        {label}
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <blockquote>{text}</blockquote>
    </details>
  );
}

export function ProjectReading({ application }: { application: Application }) {
  return (
    <div className="project-reading">
      <h3>Automatyzacja obsługi zgłoszeń</h3>
      <div className="project-requirement">
        <strong>Wymaganie z oferty</strong>
        <p>„{marekProject.requirement}”</p>
      </div>

      <section>
        <h4>Wkład kandydata</h4>
        <p>
          Kandydat pisze, że poprowadził badania z użytkownikami i wdrożenie. W CV wymienia
          warsztaty, pracę z backlogiem i współpracę z zespołem wdrożeniowym. Zakres jego
          samodzielnych decyzji pozostaje otwarty.
        </p>
        <ProjectSource label="Przeczytaj odpowiedź kandydata" text={application.answer} />
        <ProjectSource label="Sprawdź treść przesłanego CV" text={application.cv} />
      </section>

      <section>
        <h4>Rezultat według kandydata</h4>
        <p>
          W odpowiedzi i CV kandydat podaje, że czas odpowiedzi na zgłoszenie skrócił się o
          <strong> 25%</strong>. Oba opisy pochodzą od niego. Brakuje danych o okresie i sposobie
          pomiaru.
        </p>
      </section>

      <section>
        <h4>Do wyjaśnienia na rozmowie</h4>
        <dl className="project-questions">
          <dt>Podział odpowiedzialności</dt>
          <dd>Za którą decyzję we wdrożeniu odpowiadałeś osobiście, a co należało do zespołu?</dd>
          <dt>Pomiar czasu odpowiedzi</dt>
          <dd>Jak obliczyliście te 25% i z jakim okresem porównaliście wynik?</dd>
        </dl>
      </section>
    </div>
  );
}
