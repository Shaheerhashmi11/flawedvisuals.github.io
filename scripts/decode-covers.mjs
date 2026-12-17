// Reel covers are stored base64-encoded in src/covers/*.b64 because the
// GitHub connector snapshot push is UTF-8 only (no binary). Decode them
// into public/covers/ before the Astro build so the site serves real
// local cover photos. Generated JPGs are not committed via the connector.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
mkdirSync("public/covers", { recursive: true });
for (const name of readdirSync("src/covers").filter((n) => n.endsWith(".b64"))) {
  const b64 = readFileSync(`src/covers/${name}`, "utf8").replace(/\s/g, "");
  writeFileSync(`public/covers/${name.replace(/\.b64$/, ".jpg")}`, Buffer.from(b64, "base64"));
}
