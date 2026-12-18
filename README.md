![demo](assets/demo.gif)

# ara1729 · Basketball Playbook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![logo](assets/logo.svg)

> Draw the play, read the defense, pick the option.

Local basketball playbook: pick-and-roll, isolation, post-up, off-ball and flare actions scored against defense, clock and score.

## What it does

- Step-by-step action sequence with reads for each defense
- Spacing and advantage scores from clock, score and shooter
- Primary, counter and late-clock options in one plan

- Trilingual interface (EN / PT / ES) with a visible selector, saved preference and English by default.
- Dark premium dashboard — hardwood play diagram — accent `#facc15`.
- TypeScript, standard library only, zero dependencies, fully offline.

## Real demo example

Example input (`exemplo/jogada.json`):

```json
{
  "play": "pickRoll",
  "defense": "drop",
  "clockSec": 14,
  "scoreDiff": -2,
  "shooter": "guard",
  "spacing": "wide"
}
```

Demo output (offline, fixed fictional data):

```text
{
  "advantageScore": 97,
  "spacingScore": 88,
  "play": "pickRoll",
  "defense": "drop",
  "clockSec": 14,
  "urgency": "full action with a counter available",
  "primaryRead": "The pull-up and the pocket pass are both open — take what the drop gives.",
  "counter": "Re-screen at a flatter angle and attack the recovering defender.",
  "steps": [
    "Guard dribbles off the high screen shoulder-to-shoulder",
    "Big rolls hard to the rim, weak-side wing lifts",
    "Read the tag: pocket pass, kick-out or floater"
  ],
  "recommendations": [
    "One-possession game: best shot wins, no hero ball.",
    "Shooter: guard takes the primary look; second option stays shot-ready.",
    "Spacing holds the help honest — keep the corners filled."
  ]
}
```

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run it

```sh
./bin/ara1729 demo
./bin/ara1729 play exemplo/jogada.json
./bin/ara1729 grafico assets/grafico.svg
./bin/ara1729 serve   # http://127.0.0.1:17290
```

## Local API

| Route | Description |
|---|---|
| `GET /` | Trilingual web interface |
| `GET /api/health` | `{"ok":true,"agente":"ara1729","porta":17290}` |
| `GET /api/demo` | Deterministic offline demo result |
| `POST /api/play` | Main analysis, JSON in / JSON out |

## Tests

```sh
make check
```

Trilingual checks verify the EN/PT/ES dictionaries share the same keys, the language selector persists in localStorage, and the three READMEs link to each other. `make check` also diffs the deterministic chart.

## Privacy

Everything runs on your machine. The server binds only to `127.0.0.1:17290`, uses only the standard library, has zero dependencies, no account, no cloud and no telemetry. Your inputs never leave the computer.

## Honest limits

This is a planning aid, not medical advice and not a substitute for a qualified coach, referee or official competition rules. Estimates are simple transparent heuristics from the numbers you enter; small samples are flagged instead of dressed up as precision. Stop and seek professional care if you feel pain.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
