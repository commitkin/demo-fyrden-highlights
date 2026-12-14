import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const resolve = createRequire(new URL("../apps/web/test/highlight.test.ts", import.meta.url)).resolve;
const entry = resolve("@pierre/highlights");
const dist = dirname(entry);
const table = join(dist, "languages.js");
const { default: languages } = await import(pathToFileURL(table));
const labels = Object.keys(languages).filter(name => !["plain", "plaintext", "text", "txt"].includes(name));
const digest = file => createHash("sha256").update(readFileSync(file)).digest("hex");
console.log(process.version, process.platform, process.arch, "Vitest", JSON.parse(readFileSync(resolve("vitest/package.json"))).version);
console.log("Highlights", entry, JSON.parse(readFileSync(resolve("@pierre/highlights/package.json"))).version);
console.log(table, digest(table), labels.length, "non-plain labels");
console.log("Wasm module", digest(join(dist, "highlights.wasm.mjs")));
console.log("Fyrden suite", digest("apps/web/test/highlight.test.ts"));
