const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const line = "Ketchup belongs on steak, and if that ruins your dinner more than mine, I think we know who has the taste problem.\n";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
process.stdout.write(line);
