// Early to Every Meeting — a one-line honest excuse, delivered as a file.
// The joke lives in the confession: the narrator kept saying yes, so the
// meetings ate the afternoon that the actual work needed.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const TITLE = "Early to Every Meeting";

const excuse =
  "Sorry, boss, I missed the 4 p.m. deadline: Devon booked 3 'quick' calls, hunted a tab for 52 minutes, then rolled his chair behind mine at 3:41 to read my rough draft aloud; I said 'sure, hop on' each time, so I wasn't late with the work, I was early to every meeting about it.";

// Gate rules for this bounty: a single English line, 1–280 characters.
function checkGate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry length ${line.length} is outside 1-280`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must stay on one line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not carry leading or trailing space");
  }
}

checkGate(excuse);

// Prefer the harness output mount; fall back to a local folder when the
// program runs on a plain checkout instead.
function pickDestination(): string {
  const mounted = "/output/entry.txt";
  if (existsSync("/output")) return mounted;
  return join(process.cwd(), "output", "entry.txt");
}

const destination = pickDestination();
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, excuse + "\n", "utf8");

console.log(TITLE);
console.log(excuse);
console.log(`length: ${excuse.length} characters`);
console.log(`written: ${destination}`);
