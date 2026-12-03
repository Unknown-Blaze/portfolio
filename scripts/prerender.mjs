// After `vite build` and `vite build --ssr`: render the app to HTML and put it inside #root in dist/index.html.
import { readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const ssrDir = resolve("dist-ssr");
const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);
const page = resolve("dist/index.html");
const html = await readFile(page, "utf8");
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error(`dist/index.html has no empty ${marker}`);
const body = render();
if (body.length < 1000) throw new Error(`prerender produced only ${body.length} characters`);
await writeFile(page, html.replace(marker, `<div id="root">${body}</div>`));
await rm(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${body.length} characters into dist/index.html`);
