import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { BrowserFrame, Button, Card, Chip, IconTile, NumberMarker, Reveal, SectionHeading, StatusPill } from "@/components/ui/DesignSystem";
import { education } from "@/content/education";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { testimonials } from "@/content/testimonials";
import "@/styles/home-phase3.css";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const principles = profile.principles;

function Hero() {
  return <section className="home-hero"><div className="home-hero-sticky"><img className="home-hero-portrait" src={asset("images/ziad-portrait.jpg")} alt={profile.name}/><Logo variant="pieceA" className="hero-corner hero-corner-a"/><Logo variant="pieceB" className="hero-corner hero-corner-b"/><span className="hero-scroll">scroll <ArrowDown size={14}/></span></div><div className="home-hero-panel-wrap"><div className="home-hero-panel"><div className="hero-intro"><StatusPill>Available for freelance &amp; full-time</StatusPill><h1>I build the part you <em>don't see.</em></h1><p>{profile.name}. {profile.intro}</p></div><div className="hero-panel-actions"><div className="hero-fact-grid"><span>based in<br/><strong>Egypt</strong></span><span>focus<br/><strong>Backend · APIs</strong></span></div><Button asChild><Link to="/projects">Explore projects <ArrowRight size={18}/></Link></Button><div className="hero-secondary-actions"><Button asChild variant="outline"><Link to="/cv">View CV</Link></Button><Button asChild variant="dark"><Link to="/contact">Contact</Link></Button></div></div></div></div></section>;
}

export default function Home() {
  useEffect(() => { document.title = `${profile.name} | ${profile.title}`; }, []);
  const featured = projects.filter(project => project.tier === "super").slice(0,3);
  const levels = ["outline", "soft", "mid", "solid"] as const;
  return <div className="phase3-home"><main><Hero/>
    <Reveal><section className="p3-section p3-about"><div><SectionHeading label="01 about" title="Engineer first." accent="Builder always."/></div><div><p>{profile.about}</p><p>{profile.philosophy}</p><div className="p3-principles">{principles.map((item,index) => <Card key={item}><NumberMarker variant="serif">{String(index+1).padStart(2,"0")}</NumberMarker><strong>{item}</strong></Card>)}</div></div></section></Reveal>
    <Reveal><section className="p3-section"><div className="p3-section-head"><SectionHeading label="02 featured work" title="Selected" accent="projects."/><Link className="p3-text-link" to="/projects">All projects <ArrowRight size={17}/></Link></div><div className="p3-projects">{featured.map(project => <article className="p3-project" key={project.slug}><Link to={`/projects/${project.slug}`} aria-label={`View ${project.name}`}><BrowserFrame><img src={asset(`uploads/${project.image}`)} alt={`${project.name} preview`} loading="lazy"/></BrowserFrame></Link><div className="p3-project-body"><span className="p3-label">{project.domain}</span><h3>{project.name}</h3><p>{project.summary}</p><div className="p3-chips">{project.stack.slice(0,3).map(tag => <Chip key={tag}>{tag}</Chip>)}</div><Link to={`/projects/${project.slug}`} className="p3-text-link">Explore project <ArrowRight size={16}/></Link></div></article>)}</div></section></Reveal>
    <Reveal><section className="p3-skills" data-theme="dark"><div className="p3-section"><SectionHeading label="03 skills" title="The stack," accent="level by level."/><div className="p3-skill-rows">{skills.map((group,index) => <div className="p3-skill-row" key={group.name}><NumberMarker variant="serif">{String(index+1).padStart(2,"0")}</NumberMarker><h3>{group.name === "Tools" ? "Tools & workflow" : group.name}</h3><div className="p3-chips">{group.skills.map(skill => <Chip level={levels[index]} key={skill}>{skill}</Chip>)}</div></div>)}</div><p className="p3-skill-note">[Skills and proficiency to be confirmed]</p></div></section></Reveal>
    {testimonials.length > 0 && <Reveal><section className="p3-section"><SectionHeading label="04 testimonials" title="Client" accent="feedback."/><div className="p3-testimonials">{testimonials.map(item => <Card key={item.id}><blockquote>{item.quote}</blockquote><p>{item.author}{item.relationship && ` · ${item.relationship}`}</p></Card>)}</div></section></Reveal>}
    <Reveal><section className="p3-section p3-learning"><SectionHeading label="05 learning" title="Always" accent="learning."/><div className="p3-learning-items">{education.map((item,index) => <div key={item.institution}><IconTile variant="soft">{index === 0 ? <GraduationCap size={23}/> : <BookOpen size={23}/>}</IconTile><div><strong>{item.title}</strong><p>{item.institution}</p></div></div>)}<Link to="/education" className="p3-text-link">Education &amp; certificates <ArrowRight size={17}/></Link></div></section></Reveal>
    <Reveal><section className="p3-section"><div className="p3-cta"><div><span className="p3-label">LET'S WORK TOGETHER</span><h2>Have a system to <em>build?</em></h2></div><div className="p3-cta-actions"><Button asChild variant="dark"><Link to="/contact">Start a conversation <ArrowRight size={17}/></Link></Button><Button asChild variant="outline"><Link to="/cv">Download CV</Link></Button></div></div></section></Reveal>
  </main></div>;
}
