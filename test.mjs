import assert from "node:assert";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "roast-"));
execFileSync(process.execPath, ["main.ts"], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir } });
const out = readFileSync(join(dir, "entry.txt"), "utf8");
const entry = readFileSync("entry.txt", "utf8");
assert.equal(out, entry);
const line = out.trim();
assert.ok(line.length >= 1 && line.length <= 200, line.length);
assert.ok(!line.includes("\n"));
console.log("ok", line.length, line);
