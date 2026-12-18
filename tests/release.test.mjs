import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { packageRelease, verifyRelease } from "../scripts/package-release.mjs";

test("release handoff preserves exact files and rejects overwritten or tampered artifacts", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "doroboty-release-"));
  try {
    const root = path.join(temp, "repo");
    fs.mkdirSync(path.join(root, "dist/assets"), { recursive: true });
    fs.writeFileSync(path.join(root, "dist/index.html"), '<script src="./assets/app.js"></script>');
    fs.writeFileSync(path.join(root, "dist/assets/app.js"), "export const app = true;");
    fs.writeFileSync(path.join(root, "private.txt"), "excluded source material");
    const release = path.join(temp, "release");
    const manifest = packageRelease(root, release);
    assert.deepEqual(Object.keys(manifest.files), ["assets/app.js", "index.html"]);
    assert.equal(verifyRelease(release).buildId, manifest.buildId);
    assert.throws(() => packageRelease(root, release), /already exists/);
    assert.throws(() => packageRelease(root, path.join(root, "output")), /outside/);
    assert.throws(() => packageRelease(root, temp), /ancestor/);
    fs.writeFileSync(path.join(release, "site/assets/app.js"), "tampered");
    assert.throws(() => verifyRelease(release), /do not match/);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
