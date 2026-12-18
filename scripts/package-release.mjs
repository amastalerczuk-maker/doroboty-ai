import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const hash = (data) => createHash("sha256").update(data).digest("hex");
function canonical(file) {
  return fs.existsSync(file)
    ? fs.realpathSync(file)
    : path.join(canonical(path.dirname(file)), path.basename(file));
}
function inventory(folder, prefix = "") {
  return Object.fromEntries(
    fs
      .readdirSync(folder, { withFileTypes: true })
      .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
      .flatMap((entry) => {
        const relative = prefix + entry.name;
        if (entry.isSymbolicLink()) throw new Error("Release files cannot be symbolic links.");
        if (entry.isDirectory())
          return Object.entries(inventory(path.join(folder, entry.name), relative + "/"));
        if (!entry.isFile()) throw new Error("Unexpected release entry.");
        return [[relative, hash(fs.readFileSync(path.join(folder, entry.name)))]];
      }),
  );
}

export function verifyRelease(folder) {
  const manifest = JSON.parse(fs.readFileSync(path.join(folder, "release-manifest.json"), "utf8"));
  if (manifest.version !== 1 || typeof manifest.files !== "object" || manifest.files === null)
    throw new Error("Unsupported release manifest.");
  const actual = inventory(path.join(folder, "site"));
  if (
    JSON.stringify(actual) !== JSON.stringify(manifest.files) ||
    hash(JSON.stringify(actual)) !== manifest.buildId
  )
    throw new Error("Release files do not match the recorded build.");
  return manifest;
}

export function packageRelease(root, destination) {
  if (!destination || !path.isAbsolute(destination))
    throw new Error("Pass an absolute, new output directory outside the repository.");
  root = fs.realpathSync(root);
  const target = canonical(path.resolve(destination));
  const relative = path.relative(root, target);
  if (
    !(relative === ".." || relative.startsWith(`..${path.sep}`)) ||
    root.startsWith(target + path.sep)
  )
    throw new Error("Output must be outside the repository and not its ancestor.");
  if (fs.existsSync(target))
    throw new Error("Output directory already exists; no files were replaced.");
  const built = path.join(root, "dist");
  if (!fs.existsSync(path.join(built, "index.html")))
    throw new Error("Build the application first.");
  const files = inventory(built);
  if (
    Object.keys(files).some((file) =>
      file
        .split("/")
        .some(
          (part) => [".git", "node_modules", "source"].includes(part) || part.startsWith(".env"),
        ),
    )
  )
    throw new Error("Unexpected private/tooling files in static output.");
  fs.mkdirSync(target, { recursive: true });
  fs.cpSync(built, path.join(target, "site"), { recursive: true });
  const manifest = {
    version: 1,
    buildId: hash(JSON.stringify(files)),
    createdAt: new Date().toISOString(),
    dataVersion: 1,
    files,
  };
  fs.writeFileSync(
    path.join(target, "release-manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );
  verifyRelease(target);
  return manifest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const verify = process.argv[2] === "--verify";
  const manifest = verify
    ? verifyRelease(path.resolve(process.argv[3] ?? "."))
    : packageRelease(process.cwd(), process.argv[2]);
  console.log(
    `Static release ${verify ? "verified" : "packaged"}: ${manifest.buildId}; ${Object.keys(manifest.files).length} files. Publish only site/.`,
  );
}
