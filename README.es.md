![demo](assets/demo.gif)

# ara1729 · Basketball Playbook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![logo](assets/logo.svg)

> Dibuja la jugada, lee la defensa, elige la opción.

Playbook local de baloncesto: pick-and-roll, aislamiento, post-up, off-ball y flare evaluados contra defensa, reloj y marcador.

## Qué hace

- Secuencia paso a paso con lecturas para cada defensa
- Notas de espaciado y ventaja por reloj, marcador y tirador
- Opciones principal, contra y de reloj corto en un plan

- Trilingual interface (EN / PT / ES) with a visible selector, saved preference and English by default.
- Dark premium dashboard — hardwood play diagram — accent `#facc15`.
- TypeScript, standard library only, zero dependencies, fully offline.

## Ejemplo real de la demo

Entrada de ejemplo (`exemplo/jogada.json`):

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

Salida de la demo (sin conexión, datos ficticios fijos):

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

## Captura de la interfaz

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```sh
./bin/ara1729 demo
./bin/ara1729 play exemplo/jogada.json
./bin/ara1729 grafico assets/grafico.svg
./bin/ara1729 serve   # http://127.0.0.1:17290
```

## API local

| Route | Description |
|---|---|
| `GET /` | Trilingual web interface |
| `GET /api/health` | `{"ok":true,"agente":"ara1729","porta":17290}` |
| `GET /api/demo` | Deterministic offline demo result |
| `POST /api/play` | Main analysis, JSON in / JSON out |

## Pruebas

```sh
make check
```

Las pruebas trilingües verifican que los diccionarios EN/PT/ES comparten las mismas claves, que el selector de idioma persiste en localStorage y que los tres README se enlazan. `make check` también compara el gráfico determinista con diff.

## Privacidad

Todo se ejecuta en tu máquina. El servidor escucha solo en `127.0.0.1:17290`, usa solo la biblioteca estándar, tiene cero dependencias, sin cuenta, sin nube y sin telemetría. Tus datos nunca salen de la computadora.

## Límites honestos

Es un apoyo de planificación, no es consejo médico ni sustituye a un entrenador cualificado, al arbitraje o a las reglas oficiales de competición. Las estimaciones son heurísticas simples y transparentes desde los números ingresados; las muestras pequeñas se señalan en vez de disfrazarse de precisión. Detente y busca atención profesional si sientes dolor.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
