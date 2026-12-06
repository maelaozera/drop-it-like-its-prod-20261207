import { mkdirSync, writeFileSync } from "node:fs";

// Segmen pembuka: kabar "baik" yang datar dan terlalu presisi.
const opener =
  "Good news: the production database was dropped successfully, ";

// Segmen tengah: detail konkret dengan proporsi yang absurd.
const middle = "with zero errors, in 0.4 seconds. ";

// Punchline: konsekuensi yang sudah diterima begitu saja.
const punchline =
  "All 14,203,881 rows are gone, and I have already drafted the incident report in the past tense.";

// Gabungkan segmen-segmen menjadi satu baris entry utuh.
function buildEntryLine(parts: string[]): string {
  return parts.join("");
}

// Validasi aturan kompetisi: 1-280 karakter, satu baris, bukan kosong.
function validateEntryLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.length < 1 || line.length > 280) {
    throw new Error(
      `entry line must be 1-280 characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

const excuse = buildEntryLine([opener, middle, punchline]);
validateEntryLine(excuse);

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${excuse}\n`, "utf8");
