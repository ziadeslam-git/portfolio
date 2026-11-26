import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { profile } from '@/content/profile';
import { Button } from '@/components/ui/DesignSystem';
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
export default function Hero() {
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
  return <section id="home" className="hero-shell"><div className="hero-photo"><motion.img key={animate ? "intro" : "ready"} className="portrait" src={asset("brand/ziad-portrait.jpg")} alt={profile.name} initial={animate ? { clipPath: "inset(50% 50% 50% 50%)" } : false} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} transition={{ delay: animate ? .45 : 0, duration: animate ? .75 : 0 }}/><motion.img key={animate ? "intro-a" : "ready-a"} className="corner corner-a" src={asset("brand/logo-piece-a.svg")} alt="" initial={animate ? {left:"50%",bottom:"50%",x:"-50%",y:"50%"} : false} animate={{left:28,bottom:28,x:0,y:0}} transition={{delay:animate ? .45 : 0,duration:animate ? .75 : 0}}/><motion.img key={animate ? "intro-b" : "ready-b"} className="corner corner-b" src={asset("brand/logo-piece-b.svg")} alt="" initial={animate ? {right:"50%",top:"50%",x:"50%",y:"-50%"} : false} animate={{right:28,top:100,x:0,y:0}} transition={{delay:animate ? .45 : 0,duration:animate ? .75 : 0}}/><span className="scroll-cue">scroll <ArrowDown size={14}/></span></div><div className="hero-content"><div><span className="eyebrow">{profile.title}</span><h1>I build the part<br/>you <em>don't see.</em></h1><p>{profile.name}. {profile.intro}</p></div><div className="hero-actions"><div className="hero-facts"><span>BASED IN<br/><b>{profile.location}</b></span><span>FOCUS<br/><b>Backend & APIs</b></span></div><Button asChild><a href="#projects">Explore projects <ArrowRight size={18}/></a></Button><Button asChild variant="outline"><a href="#contact">Get in touch <ArrowRight size={18}/></a></Button></div></div></section>;
}
