// Reel covers are stored base64-encoded in src/covers/*.b64 because the
// GitHub connector snapshot push is UTF-8 only (no binary). Decode them
// into public/covers/ before the Astro build so the site serves real
// local cover photos. Generated JPGs are not committed via the connector.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
mkdirSync("public/covers", { recursive: true });
// Favicons (from public/avatar.png) use the same base64 storage.
for (const name of readdirSync("src/favicon").filter((n) => n.endsWith(".b64"))) {
  const b64 = readFileSync(`src/favicon/${name}`, "utf8").replace(/\s/g, "");
  writeFileSync(`public/${name.replace(/\.b64$/, "")}`, Buffer.from(b64, "base64"));
}
for (const name of readdirSync("src/covers").filter((n) => n.endsWith(".b64"))) {
  const b64 = readFileSync(`src/covers/${name}`, "utf8").replace(/\s/g, "");
  writeFileSync(`public/covers/${name.replace(/\.b64$/, ".jpg")}`, Buffer.from(b64, "base64"));
}
