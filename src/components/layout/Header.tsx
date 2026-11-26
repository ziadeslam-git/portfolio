import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/app/themeContext";
import { profile } from "@/content/profile";
import Logo from "@/components/brand/Logo";

const nav = [{to:"/",label:"Home"},{to:"/projects",label:"Projects"},{to:"/education",label:"Education"},{to:"/events",label:"Events"},{to:"/cv",label:"CV"},{to:"/contact",label:"Contact"},{to:"/links",label:"Links"}];
export default function Header() {
  const {theme,setTheme} = useTheme();
  const [open,setOpen] = useState(false);
  return <header className="site-header"><Link className="brand" to="/" aria-label={`${profile.name} home`}><Logo/><span>{profile.name}</span></Link><nav className={open ? "home-nav open" : "home-nav"} aria-label="Main navigation">{nav.map(item => <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav><div className="header-actions"><button className="icon-control" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={19}/> : <Moon size={19}/>}</button><button className="icon-control menu-control" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X size={20}/> : <Menu size={20}/>}</button></div></header>;
}
