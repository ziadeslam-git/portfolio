import { Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "@/components/brand/Logo";
import { links } from "@/content/links";
import { profile } from "@/content/profile";

const icons = { Email: Mail, LinkedIn: Linkedin, GitHub: Github };
export default function Footer() {
  return <footer className="layout-footer"><div className="layout-footer-inner"><Link to="/" aria-label={`${profile.name} home`}><Logo size={24}/></Link><span>© {new Date().getFullYear()} {profile.name}</span><div className="layout-footer-links">{links.filter(item => item.href && item.label in icons).map(item => { const Icon = icons[item.label as keyof typeof icons]; return <a key={item.label} href={item.href} aria-label={item.label} target={item.label === "Email" ? undefined : "_blank"} rel={item.label === "Email" ? undefined : "noreferrer"}><Icon size={19}/></a>; })}<Link className="all-links" to="/links">All links →</Link></div></div></footer>;
}
