import { preview } from "astro";
import { fileURLToPath } from "node:url";

// Each test run previews the same combined static output as npm run preview.
export async function serve() {
  const server = await preview({
    root: fileURLToPath(new URL(".", import.meta.url)),
    logLevel: "silent",
    server: { host: "127.0.0.1", port: 4321 },
  });
  return { origin: "http://127.0.0.1:" + server.port, close: () => server.stop() };
}
