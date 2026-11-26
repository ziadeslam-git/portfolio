import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CornerFrame } from "@/components/brand/CornerFrame";
import { BrowserFrame, Chip } from "@/components/ui/DesignSystem";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { projects } from "@/content/projects";
import type { ProjectType } from "@/content/projects";
import "@/styles/project-index.css";

type Filter = "all" | "client" | "team" | "personal" | "practice";
const filterOptions: Filter[] = ["all","client","team","personal","practice"];
function initialView(): "index" | "grid" { try { return localStorage.getItem("project-view") === "grid" ? "grid" : "index"; } catch { return "index"; } }
export default function ProjectsIndex() {
  const [view,setView] = useState(initialView);
  const [filter,setFilter] = useState<Filter>("all");
  useEffect(() => { document.title="Projects | Ziad ELkholy"; window.scrollTo(0,0); },[]);
  const changeView = (value: "index" | "grid") => { setView(value); try { localStorage.setItem("project-view",value); } catch { /* Storage is optional. */ } };
  const displayed = filter === "all" ? projects : projects.filter(project => project.type === (filter as ProjectType));
  const featured = projects.filter(project => project.tier === "super");
  return <main className="projects-archive"><section className="archive-container archive-hero"><span className="index-label">PROJECT INDEX</span><h1>The <em>work.</em></h1><p>Real systems, explained plainly. Problem → solution → what it changed.</p><div className="archive-toolbar"><span className="index-label">{String(projects.length).padStart(2,"0")} projects · {String(featured.length).padStart(2,"0")} featured</span><div className="view-toggle" aria-label="Project view"><button type="button" aria-pressed={view==="index"} onClick={() => changeView("index")}>Index</button><button type="button" aria-pressed={view==="grid"} onClick={() => changeView("grid")}>Grid</button></div></div></section><ProjectShowcase projects={featured}/><section className="archive-container archive-index"><div className="archive-section-header"><span className="index-label">ALL PROJECTS</span>{projects.length > 8 && <div className="archive-filters" aria-label="Filter projects">{filterOptions.map(item => <button key={item} type="button" aria-pressed={filter===item} onClick={() => setFilter(item)}>{item}</button>)}</div>}</div>{view === "index" ? <ProjectIndex projects={displayed}/> : <div className="archive-grid">{displayed.map(project => <article className={`archive-grid-item ${project.tier}`} key={project.slug}><Link to={`/projects/${project.slug}`} aria-label={`View ${project.name}`}><CornerFrame><BrowserFrame><ProjectCover project={project}/></BrowserFrame></CornerFrame></Link><div><span className="index-label">{project.number} / {project.domain} · {project.type ?? "[type]"} · {project.year}</span><h2>{project.name}</h2><p>{project.summary}</p><div className="index-chips">{project.stack.slice(0,3).map(item => <Chip key={item}>{item}</Chip>)}</div><Link className="index-link" to={`/projects/${project.slug}`}>Read case study <ArrowRight size={16}/></Link></div></article>)}</div>}{!displayed.length && <p>No projects in this category.</p>}</section></main>;
}
