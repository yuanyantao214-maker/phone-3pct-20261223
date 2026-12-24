// Your Phone at 3%: A One-Line Comedy Contest.
// Entry program: writes the phone's last words to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const LINE =
  "Tell my charger I loved it, and delete the 4,000 screenshots before my family turns this funeral into a slideshow.";

function validate(text: string): string {
  const line = text.split(/\s+/).filter(Boolean).join(" ");
  if (!line) throw new Error("the line is empty");
  if (line.length > LIMIT) throw new Error(`${line.length} characters, limit is ${LIMIT}`);
  const sentences = line.match(/[.!?]+(?=\s|$)/g)?.length ?? 0;
  if (sentences !== 1) throw new Error("exactly one sentence required");
  if (/https?:\/\/|www\.|@\w/i.test(line)) throw new Error("no links or account handles");
  // The joke needs its three beats: the charger it loved, the
  // screenshots that must go, and the funeral slideshow threat.
  for (const beat of ["charger", "screenshots", "funeral", "slideshow"]) {
    if (!line.toLowerCase().includes(beat)) throw new Error(`missing beat: ${beat}`);
  }
  if (line.split(" ").length < 12) throw new Error("too thin to land as a joke");
  return line;
}

const line = validate(LINE);

const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, ${line.split(" ").length} words)`);
