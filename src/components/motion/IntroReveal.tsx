import { useEffect, useRef, useState } from "react";
import Logo from "@/components/brand/Logo";
import { motionTokens } from "./tokens";
import "./intro.css";

export function IntroReveal() {
  const [visible, setVisible] = useState(() => {
    try { return !sessionStorage.getItem("intro-seen") && !matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; }
  });
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!visible) return;
    const el = root.current;
    const hero = document.querySelector<HTMLElement>(".home-hero-portrait");
    const a = document.querySelector<HTMLElement>(".hero-corner-a");
    const b = document.querySelector<HTMLElement>(".hero-corner-b");
    const header = document.querySelector<HTMLElement>(".layout-header");
    if (!el || !hero || !a || !b) return;
    const mobile = matchMedia("(max-width:767px)").matches;
    const duration = mobile ? motionTokens.introMobile : motionTokens.intro;
    const ratio = duration / motionTokens.intro;
    const animations: Animation[] = [];
    const animate = (element: HTMLElement, frames: Keyframe[], options: KeyframeAnimationOptions) => {
      const animation = element.animate(frames, {...options, fill:"both"});
      animations.push(animation);
    };
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    a.style.visibility = b.style.visibility = "hidden";
    const pieces = el.querySelectorAll<HTMLElement>(".intro-piece");
    const ease = "cubic-bezier(.7,0,.2,1)";
    [a,b].forEach((target,index) => {
      const rect = target.getBoundingClientRect();
      const x = rect.left + rect.width / 2 - innerWidth / 2;
      const y = rect.top + rect.height / 2 - innerHeight / 2;
      animate(pieces[index],[{transform:"translate(-50%,-50%) scale(1)",opacity:0,offset:0},{transform:"translate(-50%,-50%) scale(1)",opacity:1,offset:.2},{transform:"translate(-50%,-50%) scale(1)",opacity:1,offset:.375},{transform:`translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) scale(.875)`,opacity:1,offset:1}],{duration:1200*ratio,easing:ease});
    });
    animate(hero,[{clipPath:"inset(50% 50% 50% 50% round 8px)"},{clipPath:"inset(0% round 0px)"}],{delay:450*ratio,duration:750*ratio,easing:ease});
    animate(el,[{backgroundColor:"var(--ink)"},{backgroundColor:"transparent"}],{delay:450*ratio,duration:750*ratio,easing:ease});
    if (header) animate(header,[{opacity:0,transform:"translateY(-8px)"},{opacity:1,transform:"translateY(0)"}],{delay:1100*ratio,duration:300*ratio,easing:ease});
    const finish = () => { try { sessionStorage.setItem("intro-seen","1"); } catch { /* Storage is optional. */ } setVisible(false); };
    const timer = window.setTimeout(finish,duration*1000);
    const handoff = window.setTimeout(() => { a.style.visibility = b.style.visibility = ""; pieces.forEach(piece => {piece.style.visibility="hidden";}); },1200*ratio);
    for (const event of ["click","keydown","wheel","touchstart"]) window.addEventListener(event,finish,{once:true,passive:true});
    return () => { clearTimeout(timer); clearTimeout(handoff); animations.forEach(animation => animation.cancel()); a.style.visibility = b.style.visibility = ""; document.body.style.overflow = oldOverflow; for (const event of ["click","keydown","wheel","touchstart"]) window.removeEventListener(event,finish); };
  },[visible]);
  return visible ? <div className="intro-overlay" ref={root} aria-hidden="true"><Logo variant="pieceA" size={32} className="intro-piece"/><Logo variant="pieceB" size={32} className="intro-piece"/></div> : null;
}
