import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { BrowserFrame } from "@/components/ui/DesignSystem";
import type { Project } from "@/content/projects";
import { ProjectCover } from "./ProjectCover";
import "@/styles/project-index.css";

export function ProjectRow({ project, onPreview, onMove, onLeave }: { project: Project; onPreview: (project: Project, target: HTMLElement, keyboard: boolean) => void; onMove: (event: MouseEvent) => void; onLeave: () => void }) {
  const [expanded,setExpanded] = useState(false);
  const id = `cover-${project.slug}`;
  return <div className={`index-row-wrap ${project.tier}`}><div className="index-row"><Link to={`/projects/${project.slug}`} className="index-row-link" onMouseEnter={event => onPreview(project,event.currentTarget,false)} onMouseMove={onMove} onMouseLeave={onLeave} onFocus={event => onPreview(project,event.currentTarget,true)} onBlur={onLeave}><span className="index-number">{project.number}</span><strong>{project.name}</strong><span className="index-domain">{project.domain}</span><span className="index-type">{project.type ?? "[type]"}</span><span className="index-year">{project.year}</span><ArrowRight className="index-arrow" size={21}/></Link><button type="button" className="index-expand" aria-label={`${expanded ? "Hide" : "Show"} ${project.name} preview`} aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>{expanded ? <Minus size={20}/> : <Plus size={20}/>}</button></div>{expanded && <div id={id} className="index-inline"><BrowserFrame><ProjectCover project={project}/></BrowserFrame></div>}</div>;
}

export function ProjectPreview({ project, x, y, visible }: { project: Project | null; x: ReturnType<typeof useSpring>; y: ReturnType<typeof useSpring>; visible: boolean }) {
  const reduce = useReducedMotion();
  return <motion.div className="index-floating-preview" aria-hidden="true" style={{x,y}} initial={false} animate={{opacity:visible ? 1 : 0,clipPath:visible ? "inset(0% 0% 0% 0%)" : "inset(50% 50% 50% 50%)"}} transition={{duration:reduce ? 0 : .3,ease:[.7,0,.2,1]}}>{project && <BrowserFrame><ProjectCover project={project}/></BrowserFrame>}</motion.div>;
}

export function ProjectIndex({ projects, divider = true }: { projects: Project[]; divider?: boolean }) {
  const reduce = useReducedMotion();
  const [active,setActive] = useState<Project | null>(null);
  const [visible,setVisible] = useState(false);
  const x = useMotionValue(0), y = useMotionValue(0);
  const smoothX = useSpring(x,{stiffness:300,damping:30}), smoothY = useSpring(y,{stiffness:300,damping:30});
  const raf = useRef<number | null>(null);
  const rowRect = useRef<DOMRect | null>(null);
  useEffect(() => () => { if (raf.current !== null) cancelAnimationFrame(raf.current); }, []);
  const position = (clientX: number, clientY: number, keyboard = false) => { const w=420, h=295, rect=rowRect.current; x.set(keyboard && rect ? Math.max(12,Math.min(rect.right-w,window.innerWidth-w-12)) : clientX + w + 24 <= window.innerWidth ? clientX + 24 : Math.max(0,clientX-w-24)); const above = rect && rect.top >= h + 12; const below = rect && rect.bottom + h + 12 <= window.innerHeight; if (!above && !below) { setVisible(false); return; } setVisible(true); y.set(above ? rect.top-h-8 : below ? rect.bottom+8 : Math.max(12,Math.min(clientY-100,window.innerHeight-h))); };
  const preview = (project: Project, target: HTMLElement, keyboard: boolean) => { rowRect.current=target.getBoundingClientRect(); setActive(project); if (keyboard) { const rect=rowRect.current; position(rect.right,rect.top,true); } };
  const move = (event: MouseEvent) => { const {clientX,clientY}=event; if (raf.current !== null) cancelAnimationFrame(raf.current); raf.current=requestAnimationFrame(() => { position(clientX,clientY); raf.current=null; }); };
  const featured = projects.filter(project => project.tier === "super"), rest = projects.filter(project => project.tier === "sub");
  const row = (project: Project) => <ProjectRow key={project.slug} project={project} onPreview={preview} onMove={move} onLeave={() => setVisible(false)}/>;
  return <div className="project-index">{featured.map(row)}{divider && rest.length > 0 && <div className="index-divider">more projects</div>}{rest.map(row)}<ProjectPreview project={active} x={reduce ? x : smoothX} y={reduce ? y : smoothY} visible={visible}/></div>;
}
