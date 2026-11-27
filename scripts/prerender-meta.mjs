import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parse, serialize, defaultTreeAdapter as tree } from "parse5";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { getRouteMeta, siteUrl, staticPaths } = await server.ssrLoadModule("/src/content/seo.ts");
  const { projects } = await server.ssrLoadModule("/src/content/projects.ts");
  const { events } = await server.ssrLoadModule("/src/content/events.ts");
  const source = await readFile("dist/index.html", "utf8");
  const routes = [...staticPaths, ...projects.map(project => `/projects/${project.slug}`), ...events.map(event => `/events/${event.slug}`)];
  for (const route of routes) {
    const meta = getRouteMeta(route);
    const canonical = `${siteUrl}${route === "/" ? "/" : route}`;
    const doc = parse(source);
    const html = doc.childNodes.find(node => node.nodeName === "html");
    const head = html.childNodes.find(node => node.nodeName === "head");
    const keys = new Set(["description","og:type","og:title","og:description","og:image","og:url","twitter:card","twitter:title","twitter:description","twitter:image"]);
    for (const node of [...head.childNodes]) {
      const attrs = Object.fromEntries((node.attrs ?? []).map(attr => [attr.name,attr.value]));
      if (node.nodeName === "title" || (node.nodeName === "meta" && keys.has(attrs.name ?? attrs.property)) || (node.nodeName === "link" && attrs.rel === "canonical")) tree.detachNode(node);
    }
    const element = (name, attrs, text) => {
      const node = tree.createElement(name, "http://www.w3.org/1999/xhtml", Object.entries(attrs).map(([key,value]) => ({name:key,value})));
      if (text) tree.insertText(node,text);
      tree.appendChild(head,node);
    };
    element("title",{},meta.title);
    element("link",{rel:"canonical",href:canonical});
    for (const [attribute,key,value] of [["name","description",meta.description],["property","og:type","website"],["property","og:title",meta.title],["property","og:description",meta.description],["property","og:image",meta.image],["property","og:url",canonical],["name","twitter:card","summary_large_image"],["name","twitter:title",meta.title],["name","twitter:description",meta.description],["name","twitter:image",meta.image]]) element("meta",{[attribute]:key,content:value});
    const destination = route === "/" ? "dist/index.html" : path.join("dist",route.slice(1),"index.html");
    await mkdir(path.dirname(destination),{recursive:true});
    await writeFile(destination,serialize(doc));
    console.log(`prerendered meta: ${route}`);
  }
} finally { await server.close(); }
