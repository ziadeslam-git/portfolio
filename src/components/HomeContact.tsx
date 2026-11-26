import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { links } from "@/content/links";

export default function HomeContact() {
  return (
    <section id="contact" className="home-section contact-section">
      <div>
        <span className="section-label">05 / GET IN TOUCH</span>
        <h2>Let's <em>talk.</em></h2>
        <p>Have a project or an opportunity in mind? I'd love to hear about it.</p>
      </div>
      <div className="contact-links">
        {links.slice(0,3).map((link,index) => { const Icon = [Mail,Linkedin,Github][index]; return <a key={link.label} href={link.href} target={index ? "_blank" : undefined} rel={index ? "noreferrer" : undefined}><Icon size={21}/><span><small>{link.label.toUpperCase()}</small>{link.display}</span><ArrowUpRight size={18}/></a>; })}
        <p className="contact-placeholder">[Contact form will be available when message delivery is configured.]</p>
      </div>
    </section>
  );
}
