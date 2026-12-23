// The washing machine's one-line excuse for the missing sock.
// The machine is given a fair hearing: several drafts are scored for
// denial, motive, and a punchline that lands inside a single line,
// then only the winning excuse is delivered.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Draft = { text: string; denial: number; motive: number; twist: number };

const drafts: Draft[] = [
  { text: "Your sock left with the spin cycle and never wrote back.", denial: 2, motive: 1, twist: 2 },
  { text: "I washed a pair; the dryer is the one with the appetite.", denial: 3, motive: 1, twist: 1 },
  { text: "That sock saw your gym shoes and chose the drain over another shift.", denial: 2, motive: 3, twist: 3 },
  { text: "I did not eat your sock; it entered witness protection after what your feet did to its twin.", denial: 4, motive: 3, twist: 4 },
];

function score(d: Draft): number {
  return d.denial * 2 + d.motive * 3 + d.twist * 4 - Math.max(0, d.text.length - 110);
}

function check(line: string): string {
  const text = line.trim();
  if (!text) throw new Error("the machine said nothing");
  if (text.includes("\n")) throw new Error("excuse must be exactly one line");
  if (text.length > 140) throw new Error(`too long for one breath: ${text.length}/140`);
  if (!/sock/i.test(text)) throw new Error("the sock must be mentioned");
  if (!/did not eat/i.test(text)) throw new Error("the machine must deny the meal");
  if (!/witness protection/i.test(text)) throw new Error("keep the relocation twist");
  if (/--/.test(text)) throw new Error("no double dashes in the testimony");
  return text;
}

const winner = [...drafts].sort((a, b) => score(b) - score(a))[0];
const excuse = check(winner.text);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
