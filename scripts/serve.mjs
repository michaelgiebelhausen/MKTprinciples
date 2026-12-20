import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { extname, join, relative, resolve } from "node:path";

const root = fileURLToPath(new URL("../dist/", import.meta.url));
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".mjs": "text/javascript", ".png": "image/png", ".webp": "image/webp", ".json": "application/json" };
const port = Number(process.env.PORT ?? 4173);

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    let requested = resolve(root, "." + pathname);
    if (relative(root, requested).startsWith("..")) throw new Error("Outside site");
    if ((await stat(requested)).isDirectory()) {
      if (!pathname.endsWith("/")) {
        response.writeHead(308, { Location: encodeURI(pathname + "/") }).end();
        return;
      }
      requested = join(requested, "index.html");
      await stat(requested);
    }
    response.setHeader("Content-Type", types[extname(requested)] ?? "application/octet-stream");
    response.setHeader("Cache-Control", "no-store");
    if (request.method === "HEAD") response.end();
    else createReadStream(requested).pipe(response);
  } catch {
    response.writeHead(404, { "Content-Type": types[".html"] });
    createReadStream(join(root, "404.html")).pipe(response);
  }
}).listen(port, "127.0.0.1", () => console.log(`Preview at http://localhost:${port}/`));
