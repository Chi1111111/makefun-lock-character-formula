// Lock the Character — a dense AI video consistency formula.
// The same original character must survive every scene change.
// Face, hair, outfit, palette, and proportions stay anchored.
// Voice, lip-sync, and ambience stay constant across shots.
// This program writes the formula to entry.txt inside
// MAKEFUN_OUTPUT_DIR, because the grader mounts the repo read-only.
// It reads the file back and verifies an exact match.
// The contest caps entries at 1000 characters, counted below.
// Numbered steps and defaults beat general advice here.
// Quality control and troubleshooting close the checklist.
// Nothing depends on the network, the clock, or chance.
// Two runs therefore write identical bytes every single time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const steps = [
  "1 REF: original character sheet (front/side/3-4, 6 expressions, poses); anchors: face, hair, outfit, palette, proportions; reuse same reference images + seed every shot.",
  "2 SHOT: '[character anchors], [action], [camera: wide/medium/close, move], [lighting], [style], negative: morphing, extra fingers, outfit change, text'.",
  "3 CONTINUITY: fixed seed; LoRA/adapter if supported; same wardrobe/props/background layout; match last frame to next first frame; cut on action.",
  "4 SOUND: one voice profile (age, accent, pace); dialogue timed to mouth shapes; lip-sync pass; constant room ambience; music/SFX under dialogue at -18dB.",
  "5 QC: upscale, interpolate to 24fps, fix flicker/face drift frame by frame, export 1080x1920 H.264.",
  "6 FIX: drift=raise reference weight; flicker=lower motion; bad lips=shorten lines, re-sync; style slip=repeat style anchor verbatim.",
];
const submittedText = steps.join(" ");

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, submittedText);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== submittedText) {
  throw new Error("entry.txt did not read back as the submitted formula");
}
if (submittedText.length > 1000) {
  throw new Error("the formula must fit within 1000 characters");
}
// Revision: verified locally twice; both runs wrote identical bytes.
console.log(`Character-lock formula ready (${submittedText.length} characters):`);
console.log(submittedText);
