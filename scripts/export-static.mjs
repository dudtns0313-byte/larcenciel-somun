import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(fileURLToPath(new URL("../", import.meta.url)));
const outputRoot = path.resolve(
  fileURLToPath(new URL("../docs/", import.meta.url)),
);
const clientAssets = fileURLToPath(
  new URL("../dist/client/assets/", import.meta.url),
);

if (
  path.basename(outputRoot) !== "docs" ||
  !outputRoot.startsWith(`${projectRoot}${path.sep}`)
) {
  throw new Error(`Refusing to replace unexpected output directory: ${outputRoot}`);
}

const { default: worker } = await import("../dist/server/index.js");
const response = await worker.fetch(
  new Request("http://localhost/", {
    headers: { accept: "text/html" },
  }),
  {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  },
  {
    waitUntil() {},
    passThroughOnException() {},
  },
);

if (!response.ok) {
  throw new Error(`Static render failed with status ${response.status}`);
}

const renderedHtml = await response.text();
const staticHtml = renderedHtml
  .replace(/<link(?=[^>]*\brel=["']modulepreload["'])[^>]*>/gi, "")
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/\sdata-rsc-css-href=["'][^"']*["']/gi, "")
  .replace(/\sdata-precedence=["'][^"']*["']/gi, "")
  .replace(/href=["']\/assets\//gi, 'href="./assets/');

await rm(outputRoot, { recursive: true, force: true });
await mkdir(path.join(outputRoot, "assets"), { recursive: true });

const assetFiles = await readdir(clientAssets, { withFileTypes: true });
for (const asset of assetFiles) {
  if (asset.isFile() && asset.name.endsWith(".css")) {
    await cp(
      path.join(clientAssets, asset.name),
      path.join(outputRoot, "assets", asset.name),
    );
  }
}

await Promise.all([
  writeFile(path.join(outputRoot, "index.html"), staticHtml, "utf8"),
  writeFile(path.join(outputRoot, "404.html"), staticHtml, "utf8"),
  writeFile(path.join(outputRoot, ".nojekyll"), "", "utf8"),
]);

console.log("GitHub Pages static site exported to docs/");
