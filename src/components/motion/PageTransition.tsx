import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import Logo from "@/components/brand/Logo";
import { motionTokens } from "./tokens";
import { getRouteMeta } from "@/content/seo";
import "./page-transition.css";

const positions = new Map<string, number>();
const variants = {
  open: { clipPath: "inset(0 50% 0 50%)", transition: { duration: motionTokens.routeOpen, ease: motionTokens.ease } },
  closed: { clipPath: "inset(0 0% 0 0%)", transition: { duration: motionTokens.routeClose, ease: motionTokens.ease } },
};
const pieceVariants = (corner: string) => ({
  open: { transform: corner, opacity: 0, transition: { duration: motionTokens.routeOpen, ease: motionTokens.ease } },
  closed: { transform: "translate(-50%, -50%)", opacity: 1, transition: { duration: motionTokens.routeClose, ease: motionTokens.ease } },
});

function RouteFrame({ children, path, locationKey, navigationType, reduced, initialPage, onAnnounce }: { children: ReactNode; path: string; locationKey: string; navigationType: string; reduced: boolean; initialPage: boolean; onAnnounce: (title: string) => void }) {
  const first = useRef(true);
  useEffect(() => {
    if (!first.current) return;
    first.current = false;
    if (initialPage) return () => { positions.set(locationKey, window.scrollY); };
    if (navigationType === "POP") window.scrollTo(0, positions.get(locationKey) ?? 0);
    else window.scrollTo(0, 0);
    let observer: MutationObserver | undefined;
    const focus = () => {
      const heading = document.querySelector<HTMLElement>("main h1");
      if (!heading) return false;
      const prior = heading.getAttribute("tabindex");
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
      if (prior === null) heading.addEventListener("blur", () => heading.removeAttribute("tabindex"), { once: true });
      onAnnounce(getRouteMeta(path).title);
      return true;
    };
    if (!focus()) { observer = new MutationObserver(() => { if (focus()) observer?.disconnect(); }); observer.observe(document.getElementById("root")!, { childList: true, subtree: true }); }
    return () => { positions.set(locationKey, window.scrollY); observer?.disconnect(); };
  }, [initialPage, locationKey, navigationType, onAnnounce, path]);
  return <motion.div className="route-frame" initial="closed" animate="open" exit="closed">
    {children}
    {!reduced && <div className="route-transition" aria-hidden="true">
      <motion.div className="route-shutter" variants={variants}/>
      <motion.div className="route-piece" variants={pieceVariants("translate(calc(-50vw + 14px), calc(50vh - 42px))")}><Logo variant="pieceA"/></motion.div>
      <motion.div className="route-piece" variants={pieceVariants("translate(calc(50vw - 42px), calc(-50vh + 14px))")}><Logo variant="pieceB"/></motion.div>
    </div>}
  </motion.div>;
}

export function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigationType = useNavigationType();
  const reduced = !!useReducedMotion();
  const [announcement, setAnnouncement] = useState("");
  const lastPath = useRef(location.pathname);
  const initial = useRef(true);
  const entry = useRef({ key: location.key, navigationType });
  const changed = lastPath.current !== location.pathname;
  if (changed) { lastPath.current = location.pathname; initial.current = false; entry.current = {key: location.key, navigationType}; }
  return <>
    <div className="route-announcement" aria-live="polite" aria-atomic="true">{announcement}</div>
    <AnimatePresence mode="wait" initial={false}>
      <RouteFrame key={location.pathname} path={location.pathname} locationKey={entry.current.key} navigationType={entry.current.navigationType} reduced={reduced} initialPage={initial.current} onAnnounce={setAnnouncement}>{children}</RouteFrame>
    </AnimatePresence>
  </>;
}
