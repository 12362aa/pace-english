import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const portIndex = process.argv.indexOf("--port");
const port = Number(portIndex >= 0 ? process.argv[portIndex + 1] : process.env.PORT || 4177);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Port must be an integer from 1 to 65535.");

export function resolvePublicPath(requestPath, base = root) {
  let decoded;
  try { decoded = decodeURIComponent(String(requestPath).split("?")[0]); }
  catch { return null; }
  const relative = decoded.replace(/^[/\\]+/, "") || "index.html";
  const candidate = resolve(base, relative);
  return candidate === base || candidate.startsWith(base + sep) ? candidate : null;
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

export function contentTypeForPath(path) {
  return types[extname(path).toLowerCase()] || "application/octet-stream";
}

const server = createServer((request, response) => {
  const path = resolvePublicPath(request.url || "/");
  if (!path) { response.writeHead(403).end("Forbidden"); return; }
  if (!existsSync(path) || !statSync(path).isFile()) { response.writeHead(404).end("Not found"); return; }
  response.writeHead(200, {
    "content-type": contentTypeForPath(path),
    "x-content-type-options": "nosniff",
    "cache-control": "no-store"
  });
  response.end(readFileSync(path));
});

const invokedFile = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";
if (invokedFile === import.meta.url) {
  server.listen(port, "127.0.0.1", () => console.log(`Pace English available at http://localhost:${port}/`));
}
