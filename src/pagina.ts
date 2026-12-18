export const PAGINA = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ara1729 · Basketball Playbook</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#facc1533,transparent),linear-gradient(160deg,#070b14,#0d1424 55%,#0a0f1c);color:#e8eefc;min-height:100vh}
.wrap{max-width:1120px;margin:0 auto;padding:28px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between}
h1{font-size:clamp(28px,5vw,46px);margin:0;line-height:1.05}h1 .num{color:#facc15}
.sub{color:#a9b8d8;font-size:17px;margin:8px 0 0;max-width:640px}
.langs{display:flex;gap:6px;background:#ffffff14;border:1px solid #ffffff22;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#c7d3ee;padding:7px 14px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#facc15;color:#10131c}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}.chip{border:1px solid #facc1566;color:#facc15;border-radius:999px;padding:5px 12px;font-size:13px;font-weight:650;background:#ffffff0a}
.grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:18px}@media(max-width:820px){.grid{grid-template-columns:minmax(0,1fr)}}
.card{background:linear-gradient(165deg,#ffffff14,#ffffff08);border:1px solid #ffffff1f;border-radius:22px;padding:20px;backdrop-filter:blur(10px);box-shadow:0 18px 44px #0008;min-width:0}
.card h2{margin:0 0 14px;font-size:15px;letter-spacing:.14em;text-transform:uppercase;color:#9fb2d8}
.hero-cap{color:#facc15;font-weight:700;margin:12px 2px 0}
.court{position:relative;height:230px;border-radius:18px;overflow:hidden;border:1px solid #ffffff2a}
.court.sand{background:linear-gradient(90deg,#3a2a16,#6b4a1e 48%,#2a1e10 52%,#5c3f1c),repeating-linear-gradient(0deg,#ffffff10 0 2px,transparent 2px 26px);background-blend-mode:overlay}
.court .net{position:absolute;left:50%;top:0;bottom:0;width:8px;transform:translateX(-50%);background:repeating-linear-gradient(0deg,#facc15 0 3px,#ffffff55 3px 9px)}
.dot{position:absolute;width:22px;height:22px;border-radius:50%;background:#facc15;box-shadow:0 0 0 5px #ffffff22,0 6px 16px #000a}
.dot.big{width:30px;height:30px}.d1{left:22%;top:30%}.d2{left:34%;top:64%}.d3{right:34%;top:34%}.d4{right:20%;top:62%}
.wind{position:absolute;top:14px;left:16px;color:#fff;font-weight:800;letter-spacing:.3em;text-shadow:0 2px 8px #000}
.sun{position:absolute;top:10px;right:16px;font-size:30px;color:#facc15}
.court.wheel{background:radial-gradient(circle at 50% 50%,#facc1526,#0c1426 62%)}
.zone{position:absolute;width:52px;height:52px;border-radius:50%;border:2px solid #facc15;background:#101a30;color:#fff;font-size:19px;font-weight:800;cursor:pointer;transform:translate(-50%,-50%)}
.zone:hover,.zone.on{background:#facc15;color:#10131c}
.z1{left:78%;top:72%}.z2{left:78%;top:28%}.z3{left:50%;top:16%}.z4{left:22%;top:28%}.z5{left:22%;top:72%}.z6{left:50%;top:84%}
.hub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:42px;color:#facc15}
.court-svg{width:100%;height:230px;background:linear-gradient(160deg,#3d2a12,#241708);border-radius:18px;border:1px solid #ffffff2a}
.court-svg rect,.court-svg circle,.court-svg path{fill:none;stroke:#f5e7c8;stroke-width:2.5}
.court-svg .rim{stroke:#facc15;stroke-width:4}.court-svg .player{fill:#facc15;stroke:#fff}
.court-svg .playpath{stroke:#facc15;stroke-width:4;stroke-dasharray:9 7;stroke-linecap:round}
.court-svg .screen{stroke:#fff;stroke-width:5;stroke-linecap:round}
.court.heat{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:8px;padding:10px;background:#0c1426}
.cell{display:flex;align-items:center;justify-content:center;border-radius:14px;font-weight:750;color:#0d1322;text-align:center;padding:8px}
.h1{background:#facc15}.h2{background:#fb923c}.h3{background:#f87171}.h4{background:#38bdf8}.h5{background:#facc15}.h6{background:#facc15}
.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.field{display:flex;flex-direction:column;gap:6px;font-size:13px;color:#b9c8e8;font-weight:650;min-width:0}
input,select{width:100%;min-width:0;background:#0b1222;color:#fff;border:1px solid #ffffff2e;border-radius:12px;padding:11px 12px;font-size:15px}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.actions button{border:0;border-radius:999px;padding:12px 20px;font-weight:800;cursor:pointer;font-size:15px}
#run{background:#facc15;color:#10131c}#demoBtn{background:#ffffff16;color:#e8eefc;border:1px solid #ffffff2e}
.big{font-size:clamp(30px,6vw,52px);font-weight:850;color:#facc15;line-height:1;margin:4px 0 10px;word-break:break-word}
pre{background:#070d1a;border:1px solid #ffffff1c;border-radius:14px;padding:14px;overflow:auto;font-size:12.5px;line-height:1.55;max-height:420px;white-space:pre-wrap;word-break:break-word}
.note{color:#93a7cc;font-size:13.5px;line-height:1.55}footer{color:#7e92ba;font-size:13px;margin-top:20px;text-align:center}
</style></head><body><div class="wrap">
<header><div><h1><span class="num">ara1729</span> Basketball Playbook</h1><p class="sub" data-i18n="subtitle"></p></div>
<nav class="langs" aria-label="Language"><button type="button" data-lang="en">EN</button><button type="button" data-lang="pt">PT</button><button type="button" data-lang="es">ES</button></nav></header>
<div class="chips"><span class="chip">pick-and-roll</span><span class="chip">14s clock</span><span class="chip">wide spacing</span></div>
<div class="grid">
<section class="card"><svg class="court-svg" viewBox="0 0 400 240" aria-hidden="true"><rect x="8" y="8" width="384" height="224" rx="14"/><rect x="150" y="8" width="100" height="110"/><circle cx="200" cy="118" r="34"/><path d="M40 8 V70 A170 170 0 0 0 360 70 V8"/><circle cx="200" cy="42" r="13" class="rim"/><path class="playpath" d="M70 205 L150 150 L205 95 L262 120 L205 60"/><circle cx="70" cy="205" r="7" class="player"/><circle cx="262" cy="120" r="7" class="player"/><path class="screen" d="M190 82 L220 108"/></svg><p class="hero-cap" data-i18n="hero"></p>
<h2 style="margin-top:18px" data-i18n="inputs"></h2><div class="fields"><label class="field"><span data-i18n="f_play">Play</span><select id="in-play" name="play"><option value="pickRoll" data-i18n="o_play_pickRoll" selected>Pick-and-roll</option><option value="iso" data-i18n="o_play_iso">Isolation</option><option value="postUp" data-i18n="o_play_postUp">Post-up</option><option value="offBall" data-i18n="o_play_offBall">Off-ball screen</option><option value="flare" data-i18n="o_play_flare">Flare screen</option></select></label><label class="field"><span data-i18n="f_defense">Defense</span><select id="in-defense" name="defense"><option value="man" data-i18n="o_defense_man">Man-to-man</option><option value="zone" data-i18n="o_defense_zone">Zone</option><option value="switch" data-i18n="o_defense_switch">Switching</option><option value="drop" data-i18n="o_defense_drop" selected>Drop coverage</option><option value="hedge" data-i18n="o_defense_hedge">Hedge / blitz</option></select></label><label class="field"><span data-i18n="f_clockSec">Shot clock (s)</span><input id="in-clockSec" name="clockSec" type="number" step="any" value="14"></label><label class="field"><span data-i18n="f_scoreDiff">Score difference</span><input id="in-scoreDiff" name="scoreDiff" type="number" step="any" value="-2"></label><label class="field"><span data-i18n="f_shooter">Main shooter</span><select id="in-shooter" name="shooter"><option value="guard" data-i18n="o_shooter_guard" selected>Guard</option><option value="wing" data-i18n="o_shooter_wing">Wing</option><option value="big" data-i18n="o_shooter_big">Big</option></select></label><label class="field"><span data-i18n="f_spacing">Spacing</span><select id="in-spacing" name="spacing"><option value="tight" data-i18n="o_spacing_tight">Tight</option><option value="balanced" data-i18n="o_spacing_balanced">Balanced</option><option value="wide" data-i18n="o_spacing_wide" selected>Wide</option></select></label></div>
<div class="actions"><button type="button" id="run" data-i18n="run"></button><button type="button" id="demoBtn" data-i18n="demo"></button></div>
<p class="note" data-i18n="note"></p></section>
<section class="card"><h2 data-i18n="result"></h2><div class="big" id="big">—</div><pre id="out">…</pre></section>
</div><footer data-i18n="footer"></footer></div>
<script>
const I18N = {"en": {"run": "Run analysis", "demo": "Load demo", "result": "Result", "inputs": "Your inputs", "loading": "Working…", "error": "Could not run: ", "footer": "Local and private · 127.0.0.1 only · no account, no cloud, no telemetry", "note": "Planning aid only — not medical or professional coaching advice. Warm up, respect pain and local rules, and check official sources for competition decisions.", "subtitle": "Draw the play, read the defense, pick the option.", "hero": "Hardwood half-court · play path · spacing", "f_play": "Play", "o_play_pickRoll": "Pick-and-roll", "o_play_iso": "Isolation", "o_play_postUp": "Post-up", "o_play_offBall": "Off-ball screen", "o_play_flare": "Flare screen", "f_defense": "Defense", "o_defense_man": "Man-to-man", "o_defense_zone": "Zone", "o_defense_switch": "Switching", "o_defense_drop": "Drop coverage", "o_defense_hedge": "Hedge / blitz", "f_clockSec": "Shot clock (s)", "f_scoreDiff": "Score difference", "f_shooter": "Main shooter", "o_shooter_guard": "Guard", "o_shooter_wing": "Wing", "o_shooter_big": "Big", "f_spacing": "Spacing", "o_spacing_tight": "Tight", "o_spacing_balanced": "Balanced", "o_spacing_wide": "Wide"}, "pt": {"run": "Executar análise", "demo": "Carregar demo", "result": "Resultado", "inputs": "Seus dados", "loading": "Processando…", "error": "Não foi possível executar: ", "footer": "Local e privado · só 127.0.0.1 · sem conta, sem nuvem, sem telemetria", "note": "Apenas apoio de planejamento — não é orientação médica nem de treinador profissional. Aqueça, respeite a dor e as regras locais e confira fontes oficiais para decisões de competição.", "subtitle": "Desenhe a jogada, leia a defesa, escolha a opção.", "hero": "Meia-quadra de madeira · trajeto da jogada · espaçamento", "f_play": "Jogada", "o_play_pickRoll": "Pick-and-roll", "o_play_iso": "Isolamento", "o_play_postUp": "Post-up", "o_play_offBall": "Corta-luz sem bola", "o_play_flare": "Flare", "f_defense": "Defesa", "o_defense_man": "Individual", "o_defense_zone": "Zona", "o_defense_switch": "Troca", "o_defense_drop": "Drop", "o_defense_hedge": "Hedge / blitz", "f_clockSec": "Relógio de arremesso (s)", "f_scoreDiff": "Diferença no placar", "f_shooter": "Arremessador principal", "o_shooter_guard": "Armador", "o_shooter_wing": "Ala", "o_shooter_big": "Pivô", "f_spacing": "Espaçamento", "o_spacing_tight": "Apertado", "o_spacing_balanced": "Equilibrado", "o_spacing_wide": "Aberto"}, "es": {"run": "Ejecutar análisis", "demo": "Cargar demo", "result": "Resultado", "inputs": "Tus datos", "loading": "Procesando…", "error": "No se pudo ejecutar: ", "footer": "Local y privado · solo 127.0.0.1 · sin cuenta, sin nube, sin telemetría", "note": "Solo apoyo de planificación — no es consejo médico ni de entrenador profesional. Calienta, respeta el dolor y las reglas locales y consulta fuentes oficiales para decisiones de competición.", "subtitle": "Dibuja la jugada, lee la defensa, elige la opción.", "hero": "Media cancha de madera · trayectoria · espaciado", "f_play": "Jugada", "o_play_pickRoll": "Pick-and-roll", "o_play_iso": "Aislamiento", "o_play_postUp": "Poste bajo", "o_play_offBall": "Bloqueo sin balón", "o_play_flare": "Flare", "f_defense": "Defensa", "o_defense_man": "Individual", "o_defense_zone": "Zona", "o_defense_switch": "Cambios", "o_defense_drop": "Drop", "o_defense_hedge": "Hedge / blitz", "f_clockSec": "Reloj de tiro (s)", "f_scoreDiff": "Diferencia en el marcador", "f_shooter": "Tirador principal", "o_shooter_guard": "Base", "o_shooter_wing": "Alero", "o_shooter_big": "Pívot", "f_spacing": "Espaciado", "o_spacing_tight": "Cerrado", "o_spacing_balanced": "Equilibrado", "o_spacing_wide": "Abierto"}};
const ENDPOINT = "/api/play";
let lang = localStorage.getItem("ara1729-lang") || "en";
if (!I18N[lang]) lang = "en";
function applyLang(next) {
  lang = I18N[next] ? next : "en";
  localStorage.setItem("ara1729-lang", lang);
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el) {
    const v = I18N[lang][el.getAttribute("data-i18n")];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-lang]").forEach(function(b) {
    b.classList.toggle("on", b.getAttribute("data-lang") === lang);
  });
}
document.querySelectorAll("[data-lang]").forEach(function(b) {
  b.addEventListener("click", function() { applyLang(b.getAttribute("data-lang")); });
});
document.querySelectorAll("[data-rot]").forEach(function(b) {
  b.addEventListener("click", function() {
    const sel = document.getElementById("in-rotation");
    if (sel) sel.value = b.getAttribute("data-rot");
    document.querySelectorAll("[data-rot]").forEach(function(x) { x.classList.toggle("on", x === b); });
  });
});
function collect() {
  const data = {};
  document.querySelectorAll("[name]").forEach(function(el) {
    data[el.name] = el.type === "number" ? Number(el.value) : el.value;
  });
  return data;
}
function show(obj) {
  document.getElementById("out").textContent = JSON.stringify(obj, null, 2);
  let big = "—";
  Object.keys(obj).forEach(function(k) {
    if (big === "—" && typeof obj[k] === "number") big = k + ": " + obj[k];
  });
  document.getElementById("big").textContent = big;
}
async function call(path, opts) {
  document.getElementById("out").textContent = I18N[lang].loading;
  try {
    const r = await fetch(path, opts);
    const obj = await r.json();
    if (!r.ok) throw new Error(obj.error || r.status);
    show(obj);
  } catch (e) {
    document.getElementById("out").textContent = I18N[lang].error + e.message;
    document.getElementById("big").textContent = "—";
  }
}
document.getElementById("run").addEventListener("click", function() {
  call(ENDPOINT, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(collect())});
});
document.getElementById("demoBtn").addEventListener("click", function() { call("/api/demo"); });
applyLang(lang);
call("/api/demo");
</script></body></html>
`;
