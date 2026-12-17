// Funniest 2030 prediction, one wholesome line, cap 160 characters.
// Candidates weighed against the brief (funny first, then plausible):
//  1. Fridge orders oat milk, car apologises for traffic, remote still lost.
//  2. Grandma video-calls from a self-driving bus about a drone cake.
//  3. Robot barista knows my order, my name, and my espresso limit.
// The barista wins: a believable 2030 headline with a gentle sting.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENING = "In 2030, the robot barista will know my order, my name, ";
const TURN = "and exactly why I should not be allowed a third espresso.";
const LINE = OPENING + TURN;

const outDir = process.argv[3] ?? process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
