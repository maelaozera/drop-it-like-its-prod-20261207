import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Good news: the production database was dropped successfully, with zero errors, in 0.4 seconds. All 14,203,881 rows are gone, and I have already drafted the incident report in the past tense.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${excuse}\n`, "utf8");
