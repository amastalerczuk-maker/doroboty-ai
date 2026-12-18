import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("privacy-safe local diagnostics", () => {
  let values: Map<string, string>;
  beforeEach(() => {
    vi.resetModules();
    values = new Map();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
      removeItem: (key: string) => values.delete(key),
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("keeps only the latest twenty codes and timestamps, separate from scenario data", async () => {
    const d = await import("./diagnostics");
    values.set("doroboty.prototype.v1", "private scenario");
    for (let i = 0; i < 30; i++) d.recordDiagnostic("render-error");
    const report = JSON.parse(d.diagnosticReport());
    expect(report.events).toHaveLength(20);
    expect(Object.keys(report.events[0]).sort()).toEqual(["at", "code"]);
    expect(values.get("doroboty.prototype.v1")).toBe("private scenario");
    expect(d.diagnosticReport()).not.toContain("private scenario");
  });

  it("discards untrusted fields and invalid diagnostic records from storage", async () => {
    const d = await import("./diagnostics");
    values.set(
      d.DIAGNOSTICS_KEY,
      JSON.stringify([
        { code: "render-error", at: "2026-12-18T10:00:00.000Z", cv: "private CV" },
        { code: "private user input", at: "2026-12-18T10:00:00.000Z" },
        { code: "render-error", at: "private timestamp" },
        null,
      ]),
    );
    expect(d.readDiagnostics()).toEqual([{ code: "render-error", at: "2026-12-18T10:00:00.000Z" }]);
    expect(d.diagnosticReport()).not.toMatch(/private|cv/);
  });

  it("keeps the in-memory diagnostic usable when all storage operations fail", async () => {
    vi.stubGlobal("localStorage", {
      getItem() {
        throw new Error("denied");
      },
      setItem() {
        throw new Error("denied");
      },
      removeItem() {
        throw new Error("denied");
      },
    });
    const d = await import("./diagnostics");
    d.recordDiagnostic("storage-write-error");
    expect(d.readDiagnostics()).toHaveLength(1);
    expect(d.clearDiagnostics()).toBe(false);
    expect(d.readDiagnostics()).toEqual([]);
  });

  it("never records messages, stack traces or URLs from unhandled events", async () => {
    const d = await import("./diagnostics");
    const target = new EventTarget();
    const stop = d.installErrorDiagnostics(target as unknown as Window);
    const event = new Event("unhandledrejection");
    Object.assign(event, { reason: new Error("PRIVATE_CV_IN_ERROR_MESSAGE") });
    target.dispatchEvent(event);
    expect(d.readDiagnostics()[0].code).toBe("unhandled-rejection");
    expect(d.diagnosticReport()).not.toContain("PRIVATE_CV");
    stop();
    target.dispatchEvent(new Event("error"));
    expect(d.readDiagnostics()).toHaveLength(1);
  });
});
