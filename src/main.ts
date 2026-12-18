import { readFileSync, writeFileSync } from "node:fs";
import { analyze, DEMO } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args = process.argv.slice(2);
const cmd = args[0];
try {
  if (cmd === "--version" || cmd === "version") {
    console.log("ara1729 1.0.0");
  } else if (cmd === "demo") {
    console.log(JSON.stringify(analyze(DEMO), null, 2));
  } else if (cmd === "play") {
    if (!args[1]) throw new Error("usage: ara1729 play <file.json>");
    console.log(JSON.stringify(analyze(JSON.parse(readFileSync(args[1], "utf-8"))), null, 2));
  } else if (cmd === "grafico") {
    if (args[1]) {
      writeFileSync(args[1], graficoSvg());
      console.log("wrote " + args[1]);
    } else {
      process.stdout.write(graficoSvg());
    }
  } else if (cmd === "serve") {
    serve();
  } else {
    console.error("usage: ara1729 <demo|play <file.json>|grafico [out.svg]|serve|--version>");
    process.exit(1);
  }
} catch (e) {
  console.error("error: " + (e as Error).message);
  process.exit(1);
}
