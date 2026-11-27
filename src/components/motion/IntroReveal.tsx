import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Logo from "@/components/brand/Logo";
import { motionTokens } from "./tokens";
import "./intro.css";

export function IntroReveal() {
  const [visible, setVisible] = useState(() => {
    try { return !sessionStorage.getItem("intro-seen") && !matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; }
  });
  const root = useRef<HTMLDivElement>(null);
  const [flying, setFlying] = useState(true);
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
    const oldA = a.style.opacity, oldB = b.style.opacity;
    a.style.opacity = b.style.opacity = "0";
    const pieces = el.querySelectorAll<HTMLElement>(".intro-piece");
    const ease = "cubic-bezier(.7,0,.2,1)";
    const targets = [a,b];
    const frames = (index: number): Keyframe[] => {
      const center = pieces[index].getBoundingClientRect();
      const target = targets[index].getBoundingClientRect();
      const x = target.left + target.width / 2 - (center.left + center.width / 2);
      const y = target.top + target.height / 2 - (center.top + center.height / 2);
      return [{transform:"translate(-50%,-50%) scale(1)"},{transform:`translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) scale(.875)`}];
    };
    const flights = targets.map((_,index) => {
      const animation = pieces[index].animate(frames(index),{delay:450*ratio,duration:750,easing:ease,fill:"both"});
      animations.push(animation);
      return animation;
    });
    const resize = () => {
      flights.forEach((flight,index) => {
        const effect = flight.effect as KeyframeEffect;
        const time = flight.currentTime;
        flight.cancel();
        effect.setKeyframes(frames(index));
        flight.play();
        flight.currentTime = time;
      });
    };
    window.addEventListener("resize",resize);
    flights[1].onfinish = () => {
      a.style.opacity = oldA;
      b.style.opacity = oldB;
      flushSync(() => setFlying(false));
    };
    animate(hero,[{clipPath:"inset(50% 50% 50% 50% round 8px)"},{clipPath:"inset(0% round 0px)"}],{delay:450*ratio,duration:750*ratio,easing:ease});
    animate(el,[{backgroundColor:"var(--ink)"},{backgroundColor:"transparent"}],{delay:450*ratio,duration:750*ratio,easing:ease});
    if (header) animate(header,[{opacity:0,transform:"translateY(-8px)"},{opacity:1,transform:"translateY(0)"}],{delay:1100*ratio,duration:300*ratio,easing:ease});
    const finish = () => { try { sessionStorage.setItem("intro-seen","1"); } catch { /* Storage is optional. */ } window.dispatchEvent(new Event("intro-finished")); setVisible(false); };
    const timer = window.setTimeout(finish,duration*1000);
    for (const event of ["click","keydown","wheel","touchstart"]) window.addEventListener(event,finish,{once:true,passive:true});
    return () => { clearTimeout(timer); window.removeEventListener("resize",resize); animations.forEach(animation => animation.cancel()); a.style.opacity = oldA; b.style.opacity = oldB; document.body.style.overflow = oldOverflow; for (const event of ["click","keydown","wheel","touchstart"]) window.removeEventListener(event,finish); };
  },[visible]);
  return visible ? <div className="intro-overlay" ref={root} aria-hidden="true">{flying && <><Logo variant="pieceA" size={32} className="intro-piece"/><Logo variant="pieceB" size={32} className="intro-piece"/></>}</div> : null;
}
