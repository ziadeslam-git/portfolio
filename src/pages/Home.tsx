import { useEffect } from "react";
import Hero from "@/components/motion/Hero";
import { BrowserFrame, Button, Card, Chip, SectionHeading } from "@/components/ui/DesignSystem";
import { ArrowDown, ArrowRight, Github, Linkedin, Menu, Moon, Sun, X } from "lucide-react";
import { Link } from "react-router-dom";
import { skills } from "@/content/skills";
import { profile } from "@/content/profile";
import { education } from "@/content/education";
import { links } from "@/content/links";
import Contact from "@/components/HomeContact";
import { projects as projectData } from "@/content/projects";
import "@/styles/home.css";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const projects = projectData.filter(project => project.tier === "super").map(project => ({
  name: project.name, type: project.domain, image: project.image, description: project.summary,
  tags: project.stack.slice(0, 3), url: `/projects/${project.slug}`,
}));
const skillGroups = skills.map(group => [group.name, ...group.skills]);

export default function NewHome() {
  useEffect(() => { document.title = `${profile.name} | ${profile.title}`; }, []);
  return <div className="portfolio-home"><main><Hero/><section id="about" className="home-section split-section"><div><span className="section-label">01 / ABOUT</span><h2>Engineer first.<br/>Builder <em>always.</em></h2></div><div className="about-copy"><p>{profile.about}</p><p>{profile.philosophy}</p><div className="principles"><span>01 <b>Clean code</b></span><span>02 <b>Thoughtful architecture</b></span><span>03 <b>Built to last</b></span></div></div></section><section id="projects" className="home-section"><div className="section-top"><div><SectionHeading label="02 / SELECTED WORK" title="Selected" accent="projects."/></div><p>A selection of systems built across publishing, commerce and healthcare.</p></div><div className="project-grid">{projects.map(project => <article className="home-project" key={project.name}><BrowserFrame><img src={asset(`uploads/${project.image}`)} alt={`${project.name} preview`} loading="lazy"/></BrowserFrame><div className="project-content"><span className="section-label">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="chips">{project.tags.map(tag => <Chip level="outline" key={tag}>{tag}</Chip>)}</div>{project.url && (project.url.startsWith("/") ? <Link className="text-link" to={project.url}>Explore project <ArrowRight size={16}/></Link> : <a className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit project <ArrowRight size={16}/></a>)}</div></article>)}</div><Link className="text-link" to="/projects">View all projects <ArrowRight size={16}/></Link></section><section id="skills" className="skills-band" data-theme="dark"><div className="home-section"><span className="section-label">03 / CAPABILITIES</span><h2>The stack, <em>layered.</em></h2><div className="skill-list">{skillGroups.map(([name,...skills]) => <div className="skill-row" key={name}><h3>{name}</h3><div className="chips">{skills.map(skill => <Chip level="code" key={skill}>{skill}</Chip>)}</div></div>)}</div></div></section><section id="education" className="home-section split-section"><div><span className="section-label">04 / LEARNING</span><h2>Always <em>learning.</em></h2></div><div className="learning"><Card><span className="section-label">EDUCATION</span><h3>{education[0].institution}</h3><p>{education[0].title}</p></Card><Card><span className="section-label">BACKEND TRACK</span><h3>{education[1].title}</h3><p>{education[1].institution}</p></Card></div></section><section className="cta-band"><div className="home-section"><span className="section-label">LET'S WORK TOGETHER</span><h2>Have a system to <em>build?</em></h2><Button asChild variant="dark"><a href="#contact">Start a conversation <ArrowRight size={18}/></a></Button></div></section><Contact/></main><footer className="home-footer"><a className="brand" href="#home"><img src={asset("brand/logo.svg")} width="28" height="28" alt=""/> {profile.name}</a><span>© {new Date().getFullYear()} {profile.name}</span><div><Link to="/links">All links</Link><a href={links[2].href} aria-label="GitHub"><Github size={20}/></a><a href={links[1].href} aria-label="LinkedIn"><Linkedin size={20}/></a></div></footer></div>;
}
