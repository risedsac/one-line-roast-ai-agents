import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const here = dirname(fileURLToPath(import.meta.url));
const out = mkdtempSync(join(tmpdir(), "roast-entry-"));

execFileSync(process.execPath, [join(here, "main.ts")], {
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
  stdio: "inherit",
});

const written = readFileSync(join(out, "entry.txt"), "utf8");
const expected = readFileSync(join(here, "entry.txt"), "utf8");
assert.equal(written, expected, "main.ts output must match entry.txt");

const line = written.replace(/\n$/, "");
assert.ok(!line.includes("\n"), "entry must be a single line");
assert.ok(line.length >= 1 && line.length <= 200, "entry must be 1-200 chars");
assert.ok(line.trim().length > 0, "entry must not be blank");

console.log(`ok: "${line}" (${line.length} chars)`);
