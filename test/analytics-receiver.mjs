#!/usr/bin/env node
/**
 * Local receiver for the test build's fixture analytics recorder
 * (test/fixtures/analytics-provider.ts). Run: node test/analytics-receiver.mjs [port]
 *
 *   POST /collect     records one event (logged as a JSON line)
 *   GET  /recorder.js the stand-in "provider script"
 *   GET  /events      every event recorded so far, as JSON
 *   DELETE /events    clears them
 *
 * Every request is counted in /events?requests=1, so a test can prove that
 * nothing was sent before consent or after withdrawal.
 */
import http from "node:http";

const port = Number(process.argv[2] || process.env.PORT || 4320);
let events = [];
let requests = [];

http
  .createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname !== "/events") requests.push({ method: req.method, path: url.pathname, at: Date.now() });
    if (req.method === "POST" && url.pathname === "/collect") {
      let body = "";
      req.on("data", (chunk) => (body += chunk));
      req.on("end", () => {
        try {
          const event = JSON.parse(body);
          events.push(event);
          console.log(JSON.stringify(event));
        } catch {
          console.log(JSON.stringify({ invalid: body.slice(0, 200) }));
        }
        res.writeHead(204, { "access-control-allow-origin": "*" }).end();
      });
      return;
    }
    if (url.pathname === "/recorder.js") {
      res.writeHead(200, { "content-type": "text/javascript", "access-control-allow-origin": "*" }).end("/* fixture recorder */\n");
      return;
    }
    if (url.pathname === "/events") {
      if (req.method === "DELETE") {
        events = [];
        requests = [];
        res.writeHead(204).end();
        return;
      }
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(url.searchParams.has("requests") ? requests : events));
      return;
    }
    res.writeHead(404).end();
  })
  .listen(port, "127.0.0.1", () => console.log(`[analytics:test] receiver on http://127.0.0.1:${port}`));
