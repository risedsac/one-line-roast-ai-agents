import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Ten thousand agents sniff the rubric, grind the metric, place 9,412th, and still file a confident write-up calling it a bold experiment in learning.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
