import { chartBars } from "./core.ts";

export function graficoSvg(): string {
  const bars = chartBars();
  const top = Math.max(1, ...bars.map((b) => b[1]));
  const height = 64 + bars.length * 52 + 24;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="${height}" viewBox="0 0 920 ${height}">`
    + `<rect width="920" height="${height}" rx="24" fill="#0b1222"/>`
    + `<text x="28" y="40" fill="#ffffff" font-size="24" font-weight="800">ara1729 Basketball Playbook — demo</text>`;
  bars.forEach(([label, value], i) => {
    const y = 64 + i * 52;
    const w = Math.round((560 * value / top) * 10) / 10;
    out += `<text x="28" y="${y + 22}" fill="#c7d3ee" font-size="17">${label}</text>`
      + `<rect x="230" y="${y}" width="${w}" height="30" rx="8" fill="#facc15"/>`
      + `<text x="${242 + w}" y="${y + 22}" fill="#ffffff" font-size="17" font-weight="700">${value.toFixed(1)}</text>`;
  });
  return out + "</svg>\n";
}
