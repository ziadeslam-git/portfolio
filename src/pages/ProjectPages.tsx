import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects } from "@/content/projects";
import type { Project } from "@/content/projects";
import "@/styles/home.css";
import "@/styles/projects.css";

const imageUrl = (name: string) => `${import.meta.env.BASE_URL}uploads/${name}`;

function ProjectCard({ project }: { project: Project }) {
  return <article className={`project-tile ${project.tier}`}><Link to={`/projects/${project.slug}`} className="project-tile-image"><img src={imageUrl(project.image)} alt={`${project.name} preview`} loading="lazy"/></Link><div className="project-tile-body"><span className="section-label">{project.tier === "super" ? "SUPER PROJECT" : "SUB-PROJECT"} / {project.domain}</span><h3>{project.name}</h3><p>{project.summary}</p><div className="chips">{project.stack.slice(0,3).map(item => <span key={item}>{item}</span>)}</div><Link className="text-link" to={`/projects/${project.slug}`}>Explore project <ArrowRight size={16}/></Link></div></article>;
}

function PageHeader() {
  return <header className="project-header"><Link to="/" className="brand"><img src={`${import.meta.env.BASE_URL}brand/logo.svg`} width="28" height="28" alt=""/> ziad<b>elkholy</b></Link><Link to="/">Home</Link><Link to="/projects" aria-current="page">Projects</Link></header>;
}

export function ProjectsPage() {
  useEffect(() => { document.title = "Projects | Ziad ELkholy"; window.scrollTo(0,0); }, []);
  return <div className="portfolio-home"><PageHeader/><main><section className="home-section project-intro"><span className="section-label">SELECTED WORK / 01</span><h1>The <em>work.</em></h1><p>Systems and applications built across different domains.</p></section><section className="super-section"><div className="home-section"><span className="section-label">01 / FEATURED</span><h2>Super <em>projects.</em></h2><div className="project-list">{projects.filter(p => p.tier === "super").map(p => <ProjectCard key={p.slug} project={p}/>)}</div></div></section><section className="home-section"><span className="section-label">02 / MORE WORK</span><h2>Sub <em>projects.</em></h2><div className="project-list">{projects.filter(p => p.tier === "sub").map(p => <ProjectCard key={p.slug} project={p}/>)}</div></section></main></div>;
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  useEffect(() => { document.title = project ? `${project.name} | Ziad ELkholy` : "Project not found | Ziad ELkholy"; window.scrollTo(0,0); }, [project]);
  if (!project) return <div className="portfolio-home"><PageHeader/><main className="home-section"><h1>Project <em>not found.</em></h1><Link to="/projects">Back to projects</Link></main></div>;
  return <div className="portfolio-home"><PageHeader/><main className="home-section project-detail"><Link className="text-link" to="/projects"><ArrowLeft size={16}/> All projects</Link><div className="detail-heading"><span className="section-label">{project.tier === "super" ? "SUPER PROJECT" : "SUB-PROJECT"} / {project.domain}</span><h1>{project.name}</h1><p>{project.summary}</p><div className="detail-actions">{project.liveUrl ? <a className="home-button primary" href={project.liveUrl} target="_blank" rel="noreferrer">Live project <ExternalLink size={17}/></a> : <span className="home-button disabled" aria-disabled="true">Live project unavailable</span>}{project.sourceUrl ? <a className="home-button outline" href={project.sourceUrl} target="_blank" rel="noreferrer">GitHub <Github size={17}/></a> : <span className="home-button disabled" aria-disabled="true">GitHub unavailable</span>}</div></div><figure className="detail-image"><img src={imageUrl(project.image)} alt={`${project.name} project preview`}/><figcaption>Project preview</figcaption></figure><div className="detail-grid"><div><section><span className="section-label">01 / OVERVIEW</span><h2>Project <em>idea.</em></h2><p>{project.summary}</p></section><section><span className="section-label">02 / FEATURES</span><h2>What we <em>built.</em></h2><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>{project.technical && <section><span className="section-label">03 / ENGINEERING</span><h2>Under the <em>hood.</em></h2>{project.technical.map(item => <p key={item}>{item}</p>)}</section>}<section><span className="section-label">04 / IMPACT</span><h2>Goals & <em>outcomes.</em></h2><p>[Project goals, impact and verified outcomes]</p></section><section><span className="section-label">05 / CLIENT FEEDBACK</span><h2>Client <em>feedback.</em></h2><p>[Client or supervisor testimonial]</p></section></div><aside><span className="section-label">TECHNOLOGIES</span><div className="chips">{project.stack.map(item => <span key={item}>{item}</span>)}</div><p><b>Role</b><br/>[Your role and contribution]</p><p><b>Timeline</b><br/>[Project dates]</p></aside></div><section className="related"><h2>More <em>projects.</em></h2><div className="project-list">{projects.filter(item => item.slug !== slug).slice(0,2).map(item => <ProjectCard key={item.slug} project={item}/>)}</div></section></main></div>;
}
