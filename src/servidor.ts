import { createServer } from "node:http";
import { analyze, DEMO } from "./core.ts";
import { PAGINA } from "./pagina.ts";

export const PORTA = 17290;

function json(res: any, code: number, obj: unknown) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(body);
}

export function serve(port = PORTA) {
  const server = createServer((req, res) => {
    const url = req.url || "/";
    if (req.method === "GET" && url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else if (req.method === "GET" && url === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1729", porta: PORTA });
    } else if (req.method === "GET" && url === "/api/demo") {
      json(res, 200, analyze(DEMO));
    } else if (req.method === "POST" && url === "/api/play") {
      let raw = "";
      req.on("data", (c) => { raw += c; });
      req.on("end", () => {
        try {
          json(res, 200, analyze(JSON.parse(raw || "{}")));
        } catch (e) {
          json(res, 400, { error: (e as Error).message });
        }
      });
    } else {
      json(res, 404, { error: "not found" });
    }
  });
  server.listen(port, "127.0.0.1", () => {
    console.log(`ara1729 Basketball Playbook at http://127.0.0.1:${port} (Ctrl+C to stop)`);
  });
  return server;
}
