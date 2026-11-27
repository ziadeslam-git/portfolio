import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const gridSelector = ".learning-grid, .archive-grid, .p3-principles, .case-info, .case-gallery-grid, .links-list";
const sectionSelector = "main section:not(.home-hero):not(.archive-hero):not(.case-top), main .education-summary, main .phase-section-head, main .learning-grid, main .event-feature, main .cv-document section, main .cv-panel, main .contact-layout, main .links-list, main .links-icons";

export function SectionReveals() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet<Element>();
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const element = entry.target as HTMLElement;
        const animation = element.animate([{opacity:0,transform:"translateY(24px)"},{opacity:1,transform:"translateY(0)"}],{duration:500,easing:"cubic-bezier(.7,0,.2,1)"});
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
        const grids = element.matches(gridSelector) ? [element] : Array.from(element.querySelectorAll<HTMLElement>(gridSelector));
        for (const grid of grids) Array.from(grid.children).forEach((child,index) => {
          const item = child.animate([{opacity:0,transform:"translateY(24px)"},{opacity:1,transform:"translateY(0)"}],{duration:500,delay:Math.min(index,7)*60,easing:"cubic-bezier(.7,0,.2,1)",fill:"backwards"});
          animations.add(item); item.onfinish = () => animations.delete(item);
        });
      }
    },{threshold:.2});
    const scan = () => document.querySelectorAll<HTMLElement>(sectionSelector).forEach(element => {
      if (seen.has(element)) return;
      seen.add(element);
      const rect = element.getBoundingClientRect();
      if (rect.top < innerHeight || rect.bottom <= 0 || element.closest(".showcase-pin")) return;
      observer.observe(element);
    });
    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(document.getElementById("root")!,{childList:true,subtree:true});
    return () => { mutations.disconnect(); observer.disconnect(); animations.forEach(animation => animation.cancel()); };
  },[pathname]);
  return null;
}
