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
  const portfolio = JSON.parse(
    await readFile(resolve(process.cwd(), "src", "data", "portfolio.json"), "utf8"),
  );
  const sitemapPath = resolve(process.cwd(), "dist", "sitemap.xml");
  const sitemap = await readFile(sitemapPath, "utf8");
  const homeLocation = "    <loc>https://www.designartsalalah.com/</loc>";

  if (
    !Array.isArray(portfolio) ||
    portfolio.some(
      (item) =>
        !item ||
        typeof item.image !== "string" ||
        !item.image.startsWith("/gallery/"),
    )
  ) {
    throw new Error("Portfolio contains an invalid image path; cannot generate image sitemap.");
  }
  if (!sitemap.includes(homeLocation)) {
    throw new Error(`Could not find the English homepage URL in ${sitemapPath}`);
  }

  const imageEntries = portfolio
    .map(
      ({ image }) =>
        `    <image:image><image:loc>https://www.designartsalalah.com${image}</image:loc></image:image>`,
    )
    .join("\n");
  const updatedSitemap = sitemap.replace(homeLocation, `${homeLocation}\n${imageEntries}`);
  await writeFile(sitemapPath, updatedSitemap);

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
