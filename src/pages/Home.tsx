import { useEffect, useRef, useState } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { BrowserFrame, Button, Card, Chip, IconTile, NumberMarker, Reveal, SectionHeading, StatusPill } from "@/components/ui/DesignSystem";
import { education } from "@/content/education";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { testimonials } from "@/content/testimonials";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import "@/styles/home-phase3.css";
import { IntroReveal } from "@/components/motion/IntroReveal";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const principles = profile.principles;

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [cueVisible, setCueVisible] = useState(() => {
    try { return !!sessionStorage.getItem("intro-seen") || matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return true; }
  });
  useEffect(() => {
    if (cueVisible) return;
    const show = () => setCueVisible(true);
    const timer = window.setTimeout(show, 1400);
    window.addEventListener("intro-finished", show);
    return () => { window.clearTimeout(timer); window.removeEventListener("intro-finished", show); };
  }, [cueVisible]);
  const { scrollYProgress } = useScroll({target:ref,offset:["start start","end start"]});
  const y = useTransform(scrollYProgress,[0,.35],[40,0]);
  const opacity = useTransform(scrollYProgress,[0,.35],[.85,1]);
  const blur = useTransform(scrollYProgress,[0,.35],["blur(0px)","blur(28px)"]);
  const scale = useTransform(scrollYProgress,[0,1],[1,1.04]);
  const cue = useTransform(scrollYProgress,[.1,.15],[1,0]);
return <LazyMotion features={domAnimation}><section ref={ref} className="home-hero"><div className="home-hero-sticky"><m.img style={reduced ? undefined : {scale}} className="home-hero-portrait" src={asset("images/ziad-portrait.jpg")} alt={profile.name}/><Logo variant="pieceA" className="hero-corner hero-corner-a"/><Logo variant="pieceB" className="hero-corner hero-corner-b"/><m.span style={reduced ? undefined : {opacity:cue}} className="hero-scroll"><m.span initial={false} animate={{opacity: cueVisible ? 1 : 0, y: reduced || !cueVisible ? 0 : [0,4,0]}} transition={{opacity:{duration: reduced ? 0 : .2}, y:{duration:1.6,repeat:Infinity,ease:"easeInOut"}}}>scroll <ArrowDown size={14}/></m.span></m.span></div><div className="home-hero-panel-wrap"><m.div style={reduced ? undefined : {y,opacity,backdropFilter:blur}} className="home-hero-panel"><div className="hero-intro"><StatusPill>Available for freelance &amp; full-time</StatusPill><h1>I build the part you <em>don't see.</em></h1><p>{profile.name}. {profile.intro}</p></div><div className="hero-panel-actions"><div className="hero-fact-grid"><span>based in<br/><strong>Egypt</strong></span><span>focus<br/><strong>Backend · APIs</strong></span></div><Button asChild><Link to="/projects">Explore projects <ArrowRight size={18}/></Link></Button><div className="hero-secondary-actions"><Button asChild variant="outline"><Link to="/cv">View CV</Link></Button><Button asChild variant="dark"><Link to="/contact">Contact</Link></Button></div></div></m.div></div></section></LazyMotion>;
}

export default function Home() {
  useEffect(() => { document.title = `${profile.name} | ${profile.title}`; }, []);
  const featured = projects.filter(project => project.tier === "super").slice(0,3);
  const levels = ["outline", "soft", "mid", "solid"] as const;
  return <div className="phase3-home"><IntroReveal/><main><Hero/>
    <Reveal><section className="p3-section p3-about"><div><SectionHeading label="01 about" title="Engineer first." accent="Builder always."/></div><div><p>{profile.about}</p><p>{profile.philosophy}</p><div className="p3-principles">{principles.map((item,index) => <Card key={item}><NumberMarker variant="serif">{String(index+1).padStart(2,"0")}</NumberMarker><strong>{item}</strong></Card>)}</div></div></section></Reveal>
    <Reveal><section className="p3-section"><div className="p3-section-head"><SectionHeading label="02 featured work" title="Selected" accent="projects."/><Link className="p3-text-link" to="/projects">All projects <ArrowRight size={17}/></Link></div><ProjectIndex projects={featured} divider={false}/></section></Reveal>
    <Reveal><section className="p3-skills" data-theme="dark"><div className="p3-section"><SectionHeading label="03 skills" title="The stack," accent="level by level."/><div className="p3-skill-rows">{skills.map((group,index) => <div className="p3-skill-row" key={group.name}><NumberMarker variant="serif">{String(index+1).padStart(2,"0")}</NumberMarker><h3>{group.name === "Tools" ? "Tools & workflow" : group.name}</h3><div className="p3-chips">{group.skills.map(skill => <Chip level={levels[index]} key={skill}>{skill}</Chip>)}</div></div>)}</div><p className="p3-skill-note">[Skills and proficiency to be confirmed]</p></div></section></Reveal>
    {testimonials.length > 0 && <Reveal><section className="p3-section"><SectionHeading label="04 testimonials" title="Client" accent="feedback."/><div className="p3-testimonials">{testimonials.map(item => <Card key={item.id}><blockquote>{item.quote}</blockquote><p>{item.author}{item.relationship && ` · ${item.relationship}`}</p></Card>)}</div></section></Reveal>}
    <Reveal><section className="p3-section p3-learning"><SectionHeading label="05 learning" title="Always" accent="learning."/><div className="p3-learning-items">{education.map((item,index) => <div key={item.institution}><IconTile variant="soft">{index === 0 ? <GraduationCap size={23}/> : <BookOpen size={23}/>}</IconTile><div><strong>{item.title}</strong><p>{item.institution}</p></div></div>)}<Link to="/education" className="p3-text-link">Education &amp; certificates <ArrowRight size={17}/></Link></div></section></Reveal>
    <Reveal><section className="p3-section"><div className="p3-cta"><div><span className="p3-label">LET'S WORK TOGETHER</span><h2>Have a system to <em>build?</em></h2></div><div className="p3-cta-actions"><Button asChild variant="dark"><Link to="/contact">Start a conversation <ArrowRight size={17}/></Link></Button><Button asChild variant="outline"><Link to="/cv">Download CV</Link></Button></div></div></section></Reveal>
  </main></div>;
}
