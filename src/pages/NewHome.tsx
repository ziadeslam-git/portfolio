import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Github, Linkedin, Menu, Moon, Sun, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "@/app/themeContext";
import Contact from "@/components/Contact";
import "@/styles/home.css";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const projects = [
  { name: "AlAsma Admin", type: "Publishing platform", image: "publishing-system.png", description: "Book sales, inventory and author reporting in one publishing platform.", tags: ["ASP.NET Core", "SQL Server", "Entity Framework"], url: "https://al-asma-admin.runasp.net/" },
  { name: "Smart Store", type: "E-commerce platform", image: "smart-store-preview.png", description: "A commerce system bringing together customer shopping and admin operations.", tags: ["ASP.NET Core MVC", "EF Core", "Stripe"], url: "/projects/smart-store" },
  { name: "Hospital & Clinics System", type: "Healthcare systems", image: "clinic-system.png", description: "Patient registration, appointments and medical records across clinics.", tags: ["C#", ".NET 8", "PostgreSQL"], url: "" },
];
const skillGroups = [
  ["Backend", "C#", ".NET", "ASP.NET Core", "REST APIs", "MVC"],
  ["Architecture", "N-Tier", "Repository", "Unit of Work", "SOLID", "Dependency Injection"],
  ["Data", "SQL Server", "EF Core", "LINQ", "Dapper", "Database Design"],
  ["Tools", "Git", "GitHub", "Postman", "Visual Studio", "Swagger"],
];

function Header() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a href="#home" className="brand" aria-label="Ziad ELkholy home"><img src={asset("brand/logo.svg")} width="28" height="28" alt=""/><span>ziad<b>elkholy</b></span></a><nav className={open ? "home-nav open" : "home-nav"} aria-label="Main navigation"><a onClick={() => setOpen(false)} href="#home">Home</a><a onClick={() => setOpen(false)} href="#about">About</a><a onClick={() => setOpen(false)} href="#projects">Projects</a><a onClick={() => setOpen(false)} href="#skills">Skills</a><a onClick={() => setOpen(false)} href="#contact">Contact</a></nav><div className="header-actions"><button className="icon-control" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={19}/> : <Moon size={19}/>}</button><button className="icon-control menu-control" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button></div></header>;
}

function Hero() {
  const reduce = useReducedMotion();
  const [intro, setIntro] = useState(() => { try { return !sessionStorage.getItem("intro-seen"); } catch { return false; } });
  useEffect(() => {
    if (!intro || reduce) return;
    const finish = () => { setIntro(false); try { sessionStorage.setItem("intro-seen", "1"); } catch { /* Storage is optional. */ } };
    const timer = window.setTimeout(finish, 1600);
    window.addEventListener("keydown", finish, { once: true }); window.addEventListener("pointerdown", finish, { once: true }); window.addEventListener("wheel", finish, { once: true });
    return () => { clearTimeout(timer); window.removeEventListener("keydown", finish); window.removeEventListener("pointerdown", finish); window.removeEventListener("wheel", finish); };
  }, [intro, reduce]);
  const animate = intro && !reduce;
  return <section id="home" className="hero-shell"><div className="hero-photo"><motion.img className="portrait" src={asset("brand/ziad-portrait.jpg")} alt="Ziad ELkholy" initial={animate ? { clipPath: "inset(50% 50% 50% 50%)" } : false} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} transition={{ delay: animate ? .45 : 0, duration: animate ? .75 : 0 }}/><motion.img className="corner corner-a" src={asset("brand/logo-piece-a.svg")} alt="" initial={animate ? {left:"50%",bottom:"50%",x:"-50%",y:"50%"} : false} animate={{left:28,bottom:28,x:0,y:0}} transition={{delay:animate ? .45 : 0,duration:animate ? .75 : 0}}/><motion.img className="corner corner-b" src={asset("brand/logo-piece-b.svg")} alt="" initial={animate ? {right:"50%",top:"50%",x:"50%",y:"-50%"} : false} animate={{right:28,top:100,x:0,y:0}} transition={{delay:animate ? .45 : 0,duration:animate ? .75 : 0}}/><span className="scroll-cue">scroll <ArrowDown size={14}/></span></div><div className="hero-content"><div><span className="eyebrow">.NET BACKEND DEVELOPER</span><h1>I build the part<br/>you <em>don't see.</em></h1><p>Ziad ELkholy. Backend developer building APIs, data and business logic with ASP.NET Core and Entity Framework.</p></div><div className="hero-actions"><div className="hero-facts"><span>BASED IN<br/><b>Egypt</b></span><span>FOCUS<br/><b>Backend & APIs</b></span></div><a className="home-button primary" href="#projects">Explore projects <ArrowRight size={18}/></a><a className="home-button outline" href="#contact">Get in touch <ArrowRight size={18}/></a></div></div></section>;
}

export default function NewHome() {
  useEffect(() => { document.title = "Ziad ELkholy | .NET Backend Developer"; }, []);
  return <div className="portfolio-home"><Header/><main><Hero/><section id="about" className="home-section split-section"><div><span className="section-label">01 / ABOUT</span><h2>Engineer first.<br/>Builder <em>always.</em></h2></div><div className="about-copy"><p>I'm Ziad ELkholy, a backend developer and student at HICMIS. I build APIs and web applications with ASP.NET Core and modern development practices.</p><p>I believe in clean code, thoughtful architecture and building systems that last.</p><div className="principles"><span>01 <b>Clean code</b></span><span>02 <b>Thoughtful architecture</b></span><span>03 <b>Built to last</b></span></div></div></section><section id="projects" className="home-section"><div className="section-top"><div><span className="section-label">02 / SELECTED WORK</span><h2>Selected <em>projects.</em></h2></div><p>A selection of systems built across publishing, commerce and healthcare.</p></div><div className="project-grid">{projects.map(project => <article className="home-project" key={project.name}><div className="browser-frame"><div className="browser-bar"><span/><span/><span/></div><img src={asset(`uploads/${project.image}`)} alt={`${project.name} preview`} loading="lazy"/></div><div className="project-content"><span className="section-label">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="chips">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.url && (project.url.startsWith("/") ? <Link className="text-link" to={project.url}>Explore project <ArrowRight size={16}/></Link> : <a className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit project <ArrowRight size={16}/></a>)}</div></article>)}</div></section><section id="skills" className="skills-band"><div className="home-section"><span className="section-label">03 / CAPABILITIES</span><h2>The stack, <em>layered.</em></h2><div className="skill-list">{skillGroups.map(([name,...skills]) => <div className="skill-row" key={name}><h3>{name}</h3><div className="chips">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div></div></section><section className="home-section split-section"><div><span className="section-label">04 / LEARNING</span><h2>Always <em>learning.</em></h2></div><div className="learning"><div><span className="section-label">EDUCATION</span><h3>HICMIS</h3><p>Information Systems student</p></div><div><span className="section-label">BACKEND TRACK</span><h3>ASP.NET Core & C#</h3><p>Erasoft</p></div></div></section><section className="cta-band"><div className="home-section"><span className="section-label">LET'S WORK TOGETHER</span><h2>Have a system to <em>build?</em></h2><a href="#contact" className="home-button inverse">Start a conversation <ArrowRight size={18}/></a></div></section><Contact/></main><footer className="home-footer"><a className="brand" href="#home"><img src={asset("brand/logo.svg")} width="28" height="28" alt=""/> Ziad ELkholy</a><span>© {new Date().getFullYear()} Ziad ELkholy</span><div><a href="https://github.com/ziadeslam-git" aria-label="GitHub"><Github size={20}/></a><a href="https://www.linkedin.com/in/ziad-elkholy-065933367" aria-label="LinkedIn"><Linkedin size={20}/></a></div></footer></div>;
}
