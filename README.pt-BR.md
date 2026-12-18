![demo](assets/demo.gif)

# ara1729 · Basketball Playbook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![logo](assets/logo.svg)

> Desenhe a jogada, leia a defesa, escolha a opção.

Playbook local de basquete: pick-and-roll, isolamento, post-up, off-ball e flare avaliados contra defesa, relógio e placar.

## O que faz

- Sequência passo a passo com leituras para cada defesa
- Notas de espaçamento e vantagem por relógio, placar e arremessador
- Opções principal, contra e de relógio curto num só plano

- Trilingual interface (EN / PT / ES) with a visible selector, saved preference and English by default.
- Dark premium dashboard — hardwood play diagram — accent `#facc15`.
- TypeScript, standard library only, zero dependencies, fully offline.

## Exemplo real da demo

Entrada de exemplo (`exemplo/jogada.json`):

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

Saída da demo (offline, dados fictícios fixos):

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

## Print da interface

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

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

## Testes

```sh
make check
```

Os testes trilíngues verificam que os dicionários EN/PT/ES têm as mesmas chaves, que o seletor de idioma persiste em localStorage e que os três READMEs se linkam. O `make check` também confere o gráfico determinístico com diff.

## Privacidade

Tudo roda na sua máquina. O servidor escuta só em `127.0.0.1:17290`, usa apenas a biblioteca padrão, tem zero dependências, sem conta, sem nuvem e sem telemetria. Seus dados nunca saem do computador.

## Limites honestos

É um apoio de planejamento, não é orientação médica nem substitui treinador qualificado, arbitragem ou regras oficiais de competição. As estimativas são heurísticas simples e transparentes a partir dos números informados; amostras pequenas são sinalizadas em vez de disfarçadas de precisão. Pare e procure cuidado profissional se sentir dor.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
