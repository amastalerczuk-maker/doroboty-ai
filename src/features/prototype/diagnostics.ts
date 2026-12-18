export const DIAGNOSTICS_KEY = "doroboty.diagnostics.v1";
export const MAX_DIAGNOSTICS = 20;
const codes = [
  "render-error",
  "unhandled-error",
  "unhandled-rejection",
  "storage-write-error",
  "import-rejected",
] as const;
export type DiagnosticCode = (typeof codes)[number];
type Diagnostic = { code: DiagnosticCode; at: string };
let memory: Diagnostic[] = [];
let initialized = false;

export function readDiagnostics(): Diagnostic[] {
  if (initialized) return memory;
  initialized = true;
  try {
    const raw = localStorage.getItem(DIAGNOSTICS_KEY);
    if (raw === null) return memory;
    if (raw.length > 10_000) return memory;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return memory;
    memory = parsed
      .filter(
        (item): item is Diagnostic =>
          item !== null &&
          typeof item === "object" &&
          codes.includes(item.code) &&
          typeof item.at === "string" &&
          /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(item.at) &&
          Number.isFinite(Date.parse(item.at)),
      )
      .slice(-MAX_DIAGNOSTICS)
      .map(({ code, at }) => ({ code, at }));
    return memory;
  } catch {
    return memory;
  }
}

export function recordDiagnostic(code: DiagnosticCode) {
  memory = [...readDiagnostics(), { code, at: new Date().toISOString() }].slice(-MAX_DIAGNOSTICS);
  try {
    localStorage.setItem(DIAGNOSTICS_KEY, JSON.stringify(memory));
  } catch {
    // Diagnostics must never prevent recovery when browser storage is unavailable.
  }
}

export function clearDiagnostics() {
  memory = [];
  initialized = true;
  try {
    localStorage.removeItem(DIAGNOSTICS_KEY);
    return true;
  } catch {
    // A denied storage API does not prevent clearing the in-memory fallback.
    return false;
  }
}

export function diagnosticReport() {
  return JSON.stringify({ version: 1, events: readDiagnostics() }, null, 2);
}

export function installErrorDiagnostics(target: Window) {
  const error = () => recordDiagnostic("unhandled-error");
  const rejection = () => recordDiagnostic("unhandled-rejection");
  target.addEventListener("error", error);
  target.addEventListener("unhandledrejection", rejection);
  return () => {
    target.removeEventListener("error", error);
    target.removeEventListener("unhandledrejection", rejection);
  };
}
