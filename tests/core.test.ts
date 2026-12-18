import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, chartBars, DEMO } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo: pick-and-roll vs drop is a strong look", () => {
  const r = analyze(DEMO);
  assert.ok(r.advantageScore >= 80, String(r.advantageScore));
  assert.equal(r.steps.length, 3);
  assert.match(r.primaryRead, /drop/i);
});

test("switching hurts pick-and-roll, helps post-up", () => {
  const pr = analyze({ ...DEMO, defense: "switch" });
  assert.ok(pr.advantageScore < analyze(DEMO).advantageScore);
  const post = analyze({ ...DEMO, play: "postUp", defense: "switch" });
  const postMan = analyze({ ...DEMO, play: "postUp", defense: "man" });
  assert.ok(post.advantageScore > postMan.advantageScore);
});

test("late clock lowers advantage and changes urgency", () => {
  const late = analyze({ ...DEMO, clockSec: 3 });
  assert.ok(late.advantageScore < analyze(DEMO).advantageScore);
  assert.match(late.urgency, /late-clock/);
});

test("wide spacing beats tight spacing", () => {
  assert.ok(analyze({ ...DEMO, spacing: "wide" }).advantageScore
    > analyze({ ...DEMO, spacing: "tight" }).advantageScore);
});

test("invalid inputs throw", () => {
  assert.throws(() => analyze({ ...DEMO, play: "golf" }));
  assert.throws(() => analyze({ ...DEMO, clockSec: 99 }));
  assert.throws(() => analyze({ ...DEMO, defense: "wall" }));
});

test("chart is deterministic with accent", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("#facc15"));
  assert.equal(chartBars().length, 5);
});
