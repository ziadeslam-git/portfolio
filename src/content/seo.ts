import { projects } from "./projects";
import { events } from "./events";

export const siteUrl = "https://ziadeslam-git.github.io/portfolio";
export interface RouteMeta { title: string; description: string; path: string; image: string }
const defaults: Record<string, { title: string; description: string }> = {
  "/": { title: "Ziad ELkholy | .NET Backend Developer", description: "Ziad ELkholy builds backend systems, APIs and applications with ASP.NET Core." },
  "/projects": { title: "Projects | Ziad ELkholy", description: "Explore backend systems and applications by Ziad ELkholy." },
  "/education": { title: "Education | Ziad ELkholy", description: "Education and professional learning by Ziad ELkholy." },
  "/events": { title: "Events | Ziad ELkholy", description: "Events and professional activities by Ziad ELkholy." },
  "/cv": { title: "CV | Ziad ELkholy", description: "View Ziad ELkholy's developer CV." },
  "/contact": { title: "Contact | Ziad ELkholy", description: "Contact Ziad ELkholy about a project or opportunity." },
  "/links": { title: "Links | Ziad ELkholy", description: "Find Ziad ELkholy's professional links." },
};
export const staticPaths = Object.keys(defaults);
export function getRouteMeta(pathname: string): RouteMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const project = path.startsWith("/projects/") ? projects.find(item => path === `/projects/${item.slug}`) : undefined;
  const event = path.startsWith("/events/") ? events.find(item => path === `/events/${item.slug}`) : undefined;
  const base = project ? {title:`${project.name} | Ziad ELkholy`,description:project.summary} : event ? {title:`${event.name} | Ziad ELkholy`,description:event.description ?? "An event attended by Ziad ELkholy."} : defaults[path] ?? {title:"Ziad ELkholy | Portfolio",description:"Portfolio of Ziad ELkholy, .NET backend developer."};
  return { ...base, path, image: `${siteUrl}/${project?.og ?? "images/projects/smart-store/og.png"}` };
}
export function applyRouteMeta(meta: RouteMeta) {
  document.title = meta.title;
  const canonical = `${siteUrl}${meta.path === "/" ? "/" : meta.path}`;
  const values: ["name" | "property", string, string][] = [
    ["name","description",meta.description],["property","og:type","website"],["property","og:title",meta.title],
    ["property","og:description",meta.description],["property","og:image",meta.image],["property","og:url",canonical],
    ["name","twitter:card","summary_large_image"],["name","twitter:title",meta.title],
    ["name","twitter:description",meta.description],["name","twitter:image",meta.image],
  ];
  for (const [attribute,key,value] of values) {
    let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
    if (!element) { element = document.createElement("meta"); element.setAttribute(attribute,key); document.head.append(element); }
    element.content = value;
  }
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) { link = document.createElement("link"); link.rel="canonical"; document.head.append(link); }
  link.href = canonical;
}
