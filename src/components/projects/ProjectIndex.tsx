import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { Link } from "react-router-dom";
import { BrowserFrame } from "@/components/ui/DesignSystem";
import type { Project } from "@/content/projects";
import { ProjectCover } from "./ProjectCover";
import "@/styles/project-index.css";

export function ProjectRow({ project, onPreview, onLeave }: { project: Project; onPreview: (project: Project, target: HTMLElement, keyboard: boolean) => void; onLeave: (keyboard: boolean) => void }) {
  const [expanded, setExpanded] = useState(false);
  const id = `cover-${project.slug}`;
  return <div className={`index-row-wrap ${project.tier}`}><div className="index-row"><Link to={`/projects/${project.slug}`} className="index-row-link" onPointerEnter={event => { if (event.pointerType === "mouse") onPreview(project, event.currentTarget, false); }} onPointerLeave={() => onLeave(false)} onFocus={event => { if (event.currentTarget.matches(":focus-visible")) onPreview(project, event.currentTarget, true); }} onBlur={() => onLeave(true)}><span className="index-number">{project.number}</span><strong>{project.name}</strong><span className="index-domain">{project.domain}</span><span className="index-type">{project.type ?? "[type]"}</span><span className="index-year">{project.year}</span><ArrowRight className="index-arrow" size={21}/></Link><button type="button" className="index-expand" aria-label={`${expanded ? "Hide" : "Show"} ${project.name} preview`} aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>{expanded ? <Minus size={20}/> : <Plus size={20}/>}</button></div>{expanded && <div id={id} className="index-inline"><BrowserFrame><ProjectCover project={project}/></BrowserFrame></div>}</div>;
}

export function ProjectPreview({ project, x, y, visible, previewRef }: { project: Project | null; x: MotionValue<number>; y: MotionValue<number>; visible: boolean; previewRef: React.RefObject<HTMLDivElement> }) {
  const reduce = useReducedMotion();
  return createPortal(<motion.div ref={previewRef} className="index-floating-preview" aria-hidden="true" style={{x,y}} transformTemplate={({x: tx, y: ty}) => `translate3d(${tx}, ${ty}, 0)`} initial={false} animate={{opacity:visible ? 1 : 0,clipPath:visible ? "inset(0% 0% 0% 0%)" : "inset(50% 50% 50% 50%)"}} transition={{duration:reduce ? 0 : .3,ease:[.7,0,.2,1]}}>{project && <BrowserFrame><ProjectCover project={project}/></BrowserFrame>}</motion.div>, document.body);
}

export function ProjectIndex({ projects, divider = true }: { projects: Project[]; divider?: boolean }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Project | null>(null);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(0), y = useMotionValue(0);
  const smoothX = useSpring(x, {stiffness:350,damping:35,mass:.6}), smoothY = useSpring(y, {stiffness:350,damping:35,mass:.6});
  const previewRef = useRef<HTMLDivElement>(null);
  const mode = useRef<"pointer" | "keyboard" | null>(null);
  const cursor = useRef({x:0,y:0});
  const frame = useRef<number | null>(null);
  const first = useRef(false);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      cursor.current = {x:event.clientX,y:event.clientY};
      if (mode.current !== "pointer" || frame.current !== null) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = null;
        if (mode.current !== "pointer") return;
        const rect = previewRef.current?.getBoundingClientRect();
        const width = rect?.width || 420, height = rect?.height || 295;
        const nextX = Math.max(16, Math.min(cursor.current.x + 24, window.innerWidth - width - 16));
        const nextY = Math.max(16, Math.min(cursor.current.y - height / 2, window.innerHeight - height - 16));
        x.set(nextX); y.set(nextY);
        if (first.current) { smoothX.jump(nextX); smoothY.jump(nextY); first.current = false; setVisible(true); }
      });
    };
    window.addEventListener("pointermove", onPointerMove, {passive:true});
    return () => { window.removeEventListener("pointermove", onPointerMove); if (frame.current !== null) cancelAnimationFrame(frame.current); };
  }, [x,y,smoothX,smoothY]);

  const preview = (project: Project, target: HTMLElement, keyboard: boolean) => {
    setActive(project);
    mode.current = keyboard ? "keyboard" : "pointer";
    if (!keyboard) { first.current = true; setVisible(false); return; }
    const rect = target.getBoundingClientRect();
    const width = previewRef.current?.offsetWidth || 420, height = previewRef.current?.offsetHeight || 295;
    const nextX = Math.max(16, Math.min(rect.right - width, window.innerWidth - width - 16));
    const nextY = Math.max(16, Math.min(rect.top - height - 8, window.innerHeight - height - 16));
    x.set(nextX); y.set(nextY); smoothX.jump(nextX); smoothY.jump(nextY); setVisible(true);
  };
  const leave = (keyboard: boolean) => { if (mode.current === (keyboard ? "keyboard" : "pointer")) { mode.current = null; setVisible(false); } };
  const featured = projects.filter(project => project.tier === "super"), rest = projects.filter(project => project.tier === "sub");
  const row = (project: Project) => <ProjectRow key={project.slug} project={project} onPreview={preview} onLeave={leave}/>;
  return <div className="project-index">{featured.map(row)}{divider && rest.length > 0 && <div className="index-divider">more projects</div>}{rest.map(row)}<ProjectPreview project={active} x={reduce ? x : smoothX} y={reduce ? y : smoothY} visible={visible} previewRef={previewRef}/></div>;
}
