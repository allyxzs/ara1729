// Basketball playbook core (pure, testable, offline).

export interface PlayInput {
  play: string;
  defense: string;
  clockSec: number;
  scoreDiff: number;
  shooter: string;
  spacing: string;
}

export const DEMO: PlayInput = {
  play: "pickRoll", defense: "drop", clockSec: 14, scoreDiff: -2,
  shooter: "guard", spacing: "wide",
};

const PLAYS: Record<string, { steps: string[]; base: number }> = {
  pickRoll: { base: 72, steps: ["Guard dribbles off the high screen shoulder-to-shoulder",
    "Big rolls hard to the rim, weak-side wing lifts", "Read the tag: pocket pass, kick-out or floater"] },
  iso: { base: 58, steps: ["Clear the strong side and flatten the defense",
    "First step middle, counter spin baseline", "Finish, foul or kick to the corner on help"] },
  postUp: { base: 63, steps: ["Seal on the low block, entry from the wing",
    "Feel the defender: drop step or face-up jumper", "Skip pass if the double comes from the top"] },
  offBall: { base: 68, steps: ["Shooter sprints off the stagger screens",
    "Curl if chased, fade if the defender shortcuts", "Catch in rhythm or hit the slipping screener"] },
  flare: { base: 66, steps: ["Ball reverses to the top, flare screen away",
    "Shooter drifts to the weak-side wing", "Skip pass over the top or backdoor if overplayed"] },
};

const DEFENSE_ADJ: Record<string, Record<string, number>> = {
  pickRoll: { man: 4, zone: -6, switch: -8, drop: 12, hedge: 2 },
  iso: { man: 6, zone: -10, switch: 8, drop: 0, hedge: -4 },
  postUp: { man: 8, zone: -4, switch: 10, drop: 2, hedge: 0 },
  offBall: { man: 10, zone: 6, switch: -6, drop: 0, hedge: 2 },
  flare: { man: 8, zone: 10, switch: -8, drop: 0, hedge: 0 },
};

const READS: Record<string, string> = {
  man: "Beat your man and force the first help rotation.",
  zone: "Attack the seams and flash a cutter into the middle.",
  switch: "Hunt the mismatch after the switch; do not settle early.",
  drop: "The pull-up and the pocket pass are both open — take what the drop gives.",
  hedge: "Split the hedge or hit the short roll before the trap closes.",
};

export function analyze(input: PlayInput) {
  if (!input || typeof input !== "object") throw new Error("input must be a JSON object");
  const play = PLAYS[input.play];
  if (!play) throw new Error("play must be pickRoll, iso, postUp, offBall or flare");
  if (!(input.defense in READS)) throw new Error("defense must be man, zone, switch, drop or hedge");
  if (typeof input.clockSec !== "number" || input.clockSec < 0 || input.clockSec > 24)
    throw new Error("clockSec must be between 0 and 24");
  if (typeof input.scoreDiff !== "number" || input.scoreDiff < -40 || input.scoreDiff > 40)
    throw new Error("scoreDiff must be between -40 and 40");
  if (!["guard", "wing", "big"].includes(input.shooter))
    throw new Error("shooter must be guard, wing or big");
  if (!["tight", "balanced", "wide"].includes(input.spacing))
    throw new Error("spacing must be tight, balanced or wide");

  const spacingScore = { tight: 42, balanced: 68, wide: 88 }[input.spacing as "tight" | "balanced" | "wide"];
  const clockAdj = input.clockSec >= 12 ? 6 : input.clockSec >= 7 ? 0 : input.clockSec >= 4 ? -10 : -22;
  const shooterAdj = input.shooter === "guard" ? 4 : input.shooter === "wing" ? 2 : -3;
  const advantage = Math.max(5, Math.min(97,
    play.base + DEFENSE_ADJ[input.play][input.defense] + clockAdj + shooterAdj
    + Math.round((spacingScore - 68) / 4)));
  const urgency = input.clockSec <= 4 ? "late-clock: first open look goes up"
    : input.clockSec <= 7 ? "one action only, no reset"
    : "full action with a counter available";
  const scoreNote = input.scoreDiff <= -3 ? "Down a possession or more: value the three or the quick two with a foul game ready."
    : input.scoreDiff >= 3 ? "Protecting a lead: use clock, avoid the live-ball turnover."
    : "One-possession game: best shot wins, no hero ball.";
  const counter = input.defense === "switch" ? "Slip the screen before contact and seal the smaller defender."
    : input.defense === "zone" ? "Overload one side and skip to the weak-side corner."
    : "Re-screen at a flatter angle and attack the recovering defender.";
  return {
    advantageScore: advantage,
    spacingScore,
    play: input.play,
    defense: input.defense,
    clockSec: input.clockSec,
    urgency,
    primaryRead: READS[input.defense],
    counter,
    steps: play.steps,
    recommendations: [scoreNote, `Shooter: ${input.shooter} takes the primary look; second option stays shot-ready.`,
      input.spacing === "tight" ? "Spacing is tight: lift the corners before starting the action."
        : "Spacing holds the help honest — keep the corners filled."],
  };
}

export function chartBars(): Array<[string, number]> {
  const r = analyze(DEMO);
  return [["Advantage", r.advantageScore], ["Spacing", r.spacingScore],
    ["Clock x4", DEMO.clockSec * 4], ["Base play", PLAYS[DEMO.play].base],
    ["Defense adj +20", DEFENSE_ADJ[DEMO.play][DEMO.defense] + 20]];
}
