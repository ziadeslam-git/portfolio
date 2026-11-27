import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects } from "@/content/projects";
import type { Project } from "@/content/projects";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { BrowserFrame, Button, Chip, SectionHeading } from "@/components/ui/DesignSystem";
import "@/styles/home.css";
import "@/styles/projects.css";



function ProjectCard({ project }: { project: Project }) {
  return <article className={`project-tile ${project.tier}`}><Link to={`/projects/${project.slug}`} className="project-tile-image"><BrowserFrame><ProjectCover project={project}/></BrowserFrame></Link><div className="project-tile-body"><span className="section-label">{project.tier === "super" ? "SUPER PROJECT" : "SUB-PROJECT"} / {project.domain}</span><h3>{project.name}</h3><p>{project.summary}</p><div className="chips">{project.stack.slice(0,3).map(item => <Chip level="outline" key={item}>{item}</Chip>)}</div><Link className="text-link" to={`/projects/${project.slug}`}>Explore project <ArrowRight size={16}/></Link></div></article>;
}


export function ProjectsPage() {
  useEffect(() => { document.title = "Projects | Ziad ELkholy"; window.scrollTo(0,0); }, []);
  return <div className="portfolio-home"><main><section className="home-section project-intro"><span className="section-label">SELECTED WORK / 01</span><h1>The <em>work.</em></h1><p>Systems and applications built across different domains.</p></section><section className="super-section"><div className="home-section"><SectionHeading label="01 / FEATURED" title="Super" accent="projects."/><div className="project-list">{projects.filter(p => p.tier === "super").map(p => <ProjectCard key={p.slug} project={p}/>)}</div></div></section><section className="home-section"><SectionHeading label="02 / MORE WORK" title="Sub" accent="projects."/><div className="project-list">{projects.filter(p => p.tier === "sub").map(p => <ProjectCard key={p.slug} project={p}/>)}</div></section></main></div>;
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  useEffect(() => { document.title = project ? `${project.name} | Ziad ELkholy` : "Project not found | Ziad ELkholy"; window.scrollTo(0,0); }, [project]);
  useEffect(() => {
    if (!project?.og) return;
    const tag = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (!tag) return;
    const previous = tag.content;
    tag.content = new URL(`${import.meta.env.BASE_URL}${project.og}`, window.location.origin).href;
    return () => { tag.content = previous; };
  }, [project]);
  if (!project) return <div className="portfolio-home"><main className="home-section"><h1>Project <em>not found.</em></h1><Link to="/projects">Back to projects</Link></main></div>;
  return <div className="portfolio-home"><main className="home-section project-detail"><Link className="text-link" to="/projects"><ArrowLeft size={16}/> All projects</Link><div className="detail-heading"><span className="section-label">{project.tier === "super" ? "SUPER PROJECT" : "SUB-PROJECT"} / {project.domain}</span><h1>{project.name}</h1><p>{project.summary}</p><div className="detail-actions">{project.liveUrl ? <Button asChild><a href={project.liveUrl} target="_blank" rel="noreferrer">Live project <ExternalLink size={17}/></a></Button> : <Button disabled>Live project unavailable</Button>}{project.sourceUrl ? <Button asChild variant="outline"><a href={project.sourceUrl} target="_blank" rel="noreferrer">GitHub <Github size={17}/></a></Button> : <Button disabled>GitHub unavailable</Button>}</div></div><figure className="detail-image"><ProjectCover project={project}/><figcaption>Concept cover</figcaption></figure><div className="detail-grid"><div><section><span className="section-label">01 / OVERVIEW</span><h2>Project <em>idea.</em></h2><p>{project.summary}</p></section><section><span className="section-label">02 / FEATURES</span><h2>What we <em>built.</em></h2><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>{project.technical && <section><span className="section-label">03 / ENGINEERING</span><h2>Under the <em>hood.</em></h2>{project.technical.map(item => <p key={item}>{item}</p>)}</section>}<section><span className="section-label">04 / IMPACT</span><h2>Goals & <em>outcomes.</em></h2><p>[Project goals, impact and verified outcomes]</p></section><section><span className="section-label">05 / CLIENT FEEDBACK</span><h2>Client <em>feedback.</em></h2><p>[Client or supervisor testimonial]</p></section></div><aside><span className="section-label">TECHNOLOGIES</span><div className="chips">{project.stack.map(item => <Chip level="outline" key={item}>{item}</Chip>)}</div><p><b>Role</b><br/>[Your role and contribution]</p><p><b>Timeline</b><br/>[Project dates]</p></aside></div><section className="related"><h2>More <em>projects.</em></h2><div className="project-list">{projects.filter(item => item.slug !== slug).slice(0,2).map(item => <ProjectCard key={item.slug} project={item}/>)}</div></section></main></div>;
}
