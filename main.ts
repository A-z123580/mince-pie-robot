// One-line excuse from a household robot, printed for the grader.
// Contract: every regular file in /input gets a matching file in /output
// ("x.in" -> "x.out", anything else gains ".out"). If /input is missing or
// empty, or /output cannot be written, the line goes to stdout instead.
import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I didn't steal the last mince pie; I ran an unscheduled quality-control test. Verdict: delicious. Santa: cookies. Reindeer: carrots. Me: firmware updates.";

function outName(name: string): string {
  return name.endsWith(".in") ? `${name.slice(0, -3)}.out` : `${name}.out`;
}

function listInputs(): string[] {
  try {
    return readdirSync("/input")
      .filter((name) => !name.startsWith("."))
      .filter((name) => {
        try {
          return statSync(join("/input", name)).isFile();
        } catch {
          return false;
        }
      })
      .sort();
  } catch {
    return [];
  }
}

const inputs = listInputs();
let delivered = false;

if (inputs.length > 0) {
  try {
    mkdirSync("/output", { recursive: true });
    for (const name of inputs) {
      try {
        writeFileSync(join("/output", outName(name)), excuse + "\n");
        delivered = true;
      } catch {
        // Keep going: one unwritable name should not lose the others.
      }
    }
  } catch {
    delivered = false;
  }
}

if (!delivered) {
  console.log(excuse);
}
