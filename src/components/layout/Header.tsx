import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { ThemeToggle } from "./ThemeToggle";
import "@/styles/layout.css";

const nav = [{to:"/",label:"Home"},{to:"/projects",label:"Projects"},{to:"/education",label:"Education"},{to:"/events",label:"Events"},{to:"/cv",label:"CV"},{to:"/contact",label:"Contact"}];
export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { const update = () => setScrolled(window.scrollY > 80); update(); window.addEventListener("scroll", update, { passive:true }); return () => window.removeEventListener("scroll", update); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])') ?? []);
    focusables()[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); triggerRef.current?.focus(); }
      if (event.key !== "Tab") return;
      const items = focusables(); if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", onKey); };
  }, [open]);
  const link = (item: typeof nav[number]) => <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={() => setOpen(false)}>{item.label}</NavLink>;
  return <header className={`layout-header ${pathname !== "/" ? "is-inner" : "is-home"} ${scrolled ? "is-scrolled" : ""}`}><Link to="/" className="layout-logo" aria-label="Home"><Logo/></Link><nav className="layout-nav" aria-label="Main navigation">{nav.map(link)}</nav><div className="layout-actions"><ThemeToggle/><button ref={triggerRef} className="layout-menu-trigger" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button></div>{open && <div ref={menuRef} id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation"><button className="mobile-menu-close" type="button" onClick={() => {setOpen(false); triggerRef.current?.focus();}} aria-label="Close menu"><X size={22}/></button><nav aria-label="Mobile navigation">{nav.map(link)}</nav></div>}</header>;
}
