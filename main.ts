import * as fs from "node:fs";
import * as path from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });

const line = "Tell my charger I died doing what I loved: overheating.";

const outputPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, line + "\n", { mode: 0o644 });
fs.chmodSync(outputPath, 0o644);
