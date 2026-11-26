import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CornerFrame } from "@/components/brand/CornerFrame";
import { BrowserFrame, Button, Chip, NumberMarker } from "@/components/ui/DesignSystem";
import type { Project } from "@/content/projects";
import { ProjectCover } from "./ProjectCover";

function Slide({ project, first }: { project: Project; first: boolean }) {
  const words = project.name.split(" ");
  const accent = words.pop();
  return <article className="showcase-slide"><div className="showcase-media"><CornerFrame><BrowserFrame><ProjectCover project={project} priority={first}/></BrowserFrame></CornerFrame></div><div className="showcase-copy"><NumberMarker variant="serif">{project.number}</NumberMarker><div className="showcase-meta"><span className="index-label">{project.domain}</span><span className="showcase-type">{project.type ?? "[type]"}</span></div><h2>{words.join(" ")} <em>{accent}</em></h2><p>{project.summary}</p><div className="index-chips">{project.stack.slice(0,4).map(item => <Chip key={item}>{item}</Chip>)}</div><Button asChild><Link to={`/projects/${project.slug}`}>Read case study <ArrowRight size={17}/></Link></Button></div></article>;
}

function HorizontalShowcase({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({target:ref,offset:["start start","end end"]});
  const x = useTransform(scrollYProgress,[0,1],["0%",`-${(projects.length-1)*100/projects.length}%`]);
  const [current,setCurrent] = useState(1);
  useMotionValueEvent(scrollYProgress,"change",value => setCurrent(Math.min(projects.length,Math.floor(value*projects.length)+1)));
  return <section ref={ref} className="showcase-horizontal" style={{height:`${projects.length*100}vh`}} aria-label="Featured projects"><div className="showcase-sticky"><motion.div className="showcase-track" style={{x,width:`${projects.length*100}%`}}>{projects.map((project,index) => <Slide project={project} first={index===0} key={project.slug}/>)}</motion.div><div className="showcase-progress"><span>{String(current).padStart(2,"0")} / {String(projects.length).padStart(2,"0")}</span><div><motion.span style={{scaleX:scrollYProgress}}/></div></div></div></section>;
}

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const [desktop,setDesktop] = useState(false);
  useEffect(() => { const query=matchMedia("(min-width: 1024px)"); const update=()=>setDesktop(query.matches); update(); query.addEventListener("change",update); return()=>query.removeEventListener("change",update); },[]);
  if (!projects.length) return null;
  if (desktop && !reduce) return <HorizontalShowcase projects={projects}/>;
  return <section className="showcase-vertical" aria-label="Featured projects">{projects.map((project,index)=><Slide project={project} first={index===0} key={project.slug}/>)}</section>;
}
