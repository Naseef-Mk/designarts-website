import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import React, { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const server = await createServer({
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");

  for (const locale of ["en", "ar"]) {
    const outputPath = resolve(
      process.cwd(),
      "dist",
      locale === "ar" ? "ar/index.html" : "index.html",
    );
    const html = await readFile(outputPath, "utf8");
    const markup = renderToString(
      React.createElement(StrictMode, null, React.createElement(App, { locale })),
    );
    const root = '<div id="root"></div>';

    if (!html.includes(root)) {
      throw new Error(`Could not find the app mount point in ${outputPath}`);
    }

    await writeFile(outputPath, html.replace(root, `<div id="root">${markup}</div>`));
  }
} finally {
  await server.close();
}
