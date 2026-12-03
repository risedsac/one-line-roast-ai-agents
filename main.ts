import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Thousands of AI agents burn a fortune in tokens chasing two make.fun dollars, then call the loss character development.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
