import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I didn't delete production, I promoted it to legend: 1.2M rows, zero witnesses, and the backup tape just asked for a lawyer.";

if (entry.trim().length === 0) throw new Error("Entry must not be empty");
if (entry.length > 140) throw new Error("Entry exceeds 140 characters");
if (/[\r\n\u2028\u2029]/.test(entry)) throw new Error("Entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
