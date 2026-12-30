// Lokaler Komfort-Wrapper um "npx hyperbook build": derselbe reine
// Hyperbook-Build, den auch Hyperbook Cloud ausfuehrt ("hyperbook build
// --offline" in der Sandbox). Dieser Wrapper prueft zusaetzlich die
// Checkpoints und baut in ein frisches Output-Verzeichnis, damit keine
// geloeschten Seiten ueberleben.
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

// Ab 0.131.0 gibt es den codebude-Block; aeltere Fassungen aus dem npx-Cache
// geben ihn stillschweigend als normalen Text aus. Erst 0.131.2 hat in der
// ganzen IDE (layout="page", Spielwerkstatt) die Knoepfe fuer ZIP-Dateien.
const HYPERBOOK = "hyperbook@>=0.131.2";

const root = path.resolve(__dirname, "..");

const checkpoints = spawnSync("python3", ["tools/spielwerkstatt/erzeuge_checkpoints.py", "--check"], { cwd: root, stdio: "inherit" });
if (checkpoints.status !== 0) process.exit(checkpoints.status ?? 1);

fs.rmSync(path.join(root, ".hyperbook", "out"), { recursive: true, force: true });
const result = spawnSync("npx", ["--yes", HYPERBOOK, "build", ...process.argv.slice(2)], {
  cwd: root,
  stdio: "inherit",
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
