import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const projectDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = resolve(projectDirectory, "dist");
const indexPath = resolve(outputDirectory, "index.html");
const shell = await readFile(indexPath, "utf8");
const defaultMetadata = {
  title: "Magiapolku – Tarot ja Lenormand",
  description:
    "Opiskele Tarot- ja Lenormand-korttien merkityksiä sekä harjoittele tulkintaa Magiapolun peleissä.",
};

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function createPageHtml(appMarkup, route, metadata) {
  const canonicalPath = route === "/" ? "/" : `${route}/`;
  const canonicalUrl = new URL(
    canonicalPath,
    "https://magiapolku.net",
  ).href;

  return shell
    .replace(
      '<div id="root"></div>',
      `<div id="root">${appMarkup}</div>`,
    )
    .replace(
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapeHtml(metadata.title)}</title>`,
    )
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
    )
    .replace(
      "</head>",
      `  <link rel="canonical" href="${canonicalUrl}" />\n  </head>`,
    );
}

const vite = await createServer({
  root: projectDirectory,
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { default: App, pageMetadata } =
    await vite.ssrLoadModule("/src/App.tsx");
  const routes = ["/", ...Object.keys(pageMetadata)];

  for (const route of routes) {
    const appMarkup = renderToString(
      React.createElement(
        React.StrictMode,
        null,
        React.createElement(App, { initialPath: route }),
      ),
    );
    const metadata = pageMetadata[route] ?? defaultMetadata;
    const html = createPageHtml(appMarkup, route, metadata);

    if (route === "/") {
      await writeFile(indexPath, html);
      continue;
    }

    const routeDirectory = resolve(outputDirectory, route.slice(1));
    await mkdir(routeDirectory, { recursive: true });
    await writeFile(resolve(routeDirectory, "index.html"), html);
  }

  const sitemapPath = resolve(outputDirectory, "sitemap.xml");
  const sitemap = await readFile(sitemapPath, "utf8");
  const existingSitemapUrls = new Set(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]),
  );
  const newBlogUrls = routes
    .filter((route) => route.startsWith("/blog/"))
    .map((route) => new URL(`${route}/`, "https://magiapolku.net").href)
    .filter((url) => !existingSitemapUrls.has(url));

  if (newBlogUrls.length > 0) {
    const sitemapEntries = newBlogUrls
      .map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`)
      .join("\n");
    await writeFile(
      sitemapPath,
      sitemap.replace("</urlset>", `${sitemapEntries}\n</urlset>`),
    );
  }

  await writeFile(resolve(outputDirectory, "404.html"), shell);
} finally {
  await vite.close();
}
