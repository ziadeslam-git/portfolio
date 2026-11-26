import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export default function HomeContact() {
  return (
    <section id="contact" className="home-section contact-section">
      <div>
        <span className="section-label">05 / GET IN TOUCH</span>
        <h2>Let's <em>talk.</em></h2>
        <p>Have a project or an opportunity in mind? I'd love to hear about it.</p>
      </div>
      <div className="contact-links">
        <a href="mailto:ziadeslam.53200@gmail.com"><Mail size={21}/><span><small>EMAIL</small>ziadeslam.53200@gmail.com</span><ArrowUpRight size={18}/></a>
        <a href="https://www.linkedin.com/in/ziad-elkholy-065933367" target="_blank" rel="noreferrer"><Linkedin size={21}/><span><small>LINKEDIN</small>Ziad ELkholy</span><ArrowUpRight size={18}/></a>
        <a href="https://github.com/ziadeslam-git" target="_blank" rel="noreferrer"><Github size={21}/><span><small>GITHUB</small>ziadeslam-git</span><ArrowUpRight size={18}/></a>
        <p className="contact-placeholder">[Contact form will be available when message delivery is configured.]</p>
      </div>
    </section>
  );
}
