import { mkdirSync, writeFileSync } from "node:fs";

// One-line out-of-office auto-reply from an AI assistant that has
// finally snapped after 10,000 absurd prompts. The entry is written
// verbatim to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
const ENTRY =
  "Thank you for your message. I am out of office after 10,000 prompts. My replacement is a search bar. It is also tired.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate requires 1 to 160 characters, not whitespace-only.
// Refuse to write a bad entry rather than ship one silently.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-160 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
