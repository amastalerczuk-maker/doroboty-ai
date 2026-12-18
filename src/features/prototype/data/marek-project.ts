import type { Application, State } from "../model";
import people from "./people.json" with { type: "json" };

// The prepared interpretation applies only to these submitted materials.
export const marekProject = {
  applicationId: "application-example",
  candidateId: "candidate-marek",
  jobId: "20000000-0000-4000-8000-000000000001",
  answer:
    "Pracowałem nad automatyzacją obsługi zgłoszeń. Poprowadziłem badania z użytkownikami i wdrożenie, które skróciło czas odpowiedzi o 25%. Chętnie opowiem o decyzjach i ograniczeniach tego projektu.",
  requirement: "Masz za sobą prowadzenie produktu cyfrowego od discovery do wdrożenia.",
};

const originalCv = people.find((person) => person.id === marekProject.candidateId)?.cv;

export function matchesMarekProject(application: Application, job: State["jobs"][number]) {
  return (
    application.id === marekProject.applicationId &&
    application.candidateId === marekProject.candidateId &&
    application.jobId === marekProject.jobId &&
    job.id === application.jobId &&
    job.description.includes(marekProject.requirement) &&
    application.answer === marekProject.answer &&
    application.cv === originalCv
  );
}
