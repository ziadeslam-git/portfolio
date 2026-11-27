import { access, mkdir, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";
import { createServer } from "vite";

const formats = { cover: [1600, 1000], og: [1200, 630], social: [1080, 1350] };
const server = await createServer({ server: { host: "127.0.0.1", port: 0, strictPort: false } });
let browser;
try {
  await server.listen();
  const address = server.httpServer.address();
  const base = `http://127.0.0.1:${address.port}${server.config.base}`;
  const { projects } = await server.ssrLoadModule("/src/content/projects.ts");
  let bundled = true;
  try { await access(chromium.executablePath(), constants.X_OK); } catch { bundled = false; }
  browser = await chromium.launch(bundled ? {} : { channel: "chrome" });
  const missing = [];
  for (const project of projects) {
    if (project.slug === "alasma-admin") {
      try { await access("public/images/source/alasma-admin.png"); } catch { missing.push(project.slug); console.warn(`Skipping ${project.slug}: real screenshot not found.`); continue; }
    }
    const directory = path.join("public/images/projects", project.slug);
    await mkdir(directory, { recursive: true });
    for (const [format, dimensions] of Object.entries(formats)) {
      for (const theme of format === "cover" ? ["light", "dark"] : ["light"]) {
        const context = await browser.newContext({ viewport: { width: dimensions[0], height: dimensions[1] }, deviceScaleFactor: 2 });
        const page = await context.newPage();
        await page.goto(`${base}tools/cover/${project.slug}?theme=${theme}&format=${format}`, { waitUntil: "networkidle" });
        await page.evaluate(async () => { await document.fonts.ready; await Promise.all(Array.from(document.images, image => image.decode())); });
        const screenshot = await page.screenshot({ type: "png" });
        await context.close();
        const stem = format === "cover" ? `cover-${theme}` : format;
        const image = sharp(screenshot).resize(dimensions[0], dimensions[1]);
        await image.clone().webp({quality:80}).toFile(path.join(directory, `${stem}.webp`));
        await image.clone().avif({quality:55}).toFile(path.join(directory, `${stem}.avif`));
        if (format === "og") await writeFile(path.join(directory, "og.png"), await image.clone().png().toBuffer());
        console.log(`${project.slug}: ${stem}`);
      }
    }
  }
  if (missing.length) { console.error(`Missing required real screenshots: ${missing.join(", ")}`); process.exitCode = 1; }
} finally {
  await browser?.close();
  await server.close();
}
