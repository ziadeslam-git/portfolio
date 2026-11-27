import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { CornerFrame } from "@/components/brand/CornerFrame";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { BrowserFrame, Button, Card, Chip, NumberMarker, SectionHeading } from "@/components/ui/DesignSystem";
import { projects } from "@/content/projects";
import { testimonials } from "@/content/testimonials";
import "@/styles/case-study.css";

export default function CaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex(project => project.slug === slug);
  const project = projects[index];
  useEffect(() => { window.scrollTo(0,0); }, [slug]);
  if (!project) return <main className="case-container case-not-found"><h1>Project <em>not found.</em></h1><Link to="/projects">All projects</Link></main>;
  const related = project.related?.map(item => projects.find(other => other.slug === item)).filter((item): item is NonNullable<typeof item> => !!item && item.slug !== project.slug) ?? [];
  const fallback = projects.filter(item => item.slug !== project.slug && !related.some(other => other.slug === item.slug)).sort((a,b) => Number(b.domain === project.domain) - Number(a.domain === project.domain) || Number(b.tier === project.tier) - Number(a.tier === project.tier));
  const choices = [...related,...fallback].slice(0,2);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const quote = testimonials.find(item => item.id === project.testimonialId);
  const stories = [{number:"01",title:"The problem",text:project.problem},{number:"02",title:"The solution",text:project.solution},{number:"03",title:"Key features",items:project.features},{number:"04",title:"Who it helps",text:project.benefits}];
  return <main className="case-page"><section className="case-container case-top"><Link className="case-back" to="/projects"><ArrowLeft size={17}/> All projects</Link><p className="case-mono">projects / {project.slug}</p><div className="case-badges"><Chip>{project.domain}</Chip>{project.year && <Chip level="outline">{project.year}</Chip>}{project.type && <span className="case-type">{project.type}</span>}</div><h1>{project.name.slice(0,-project.accentWord.length).trim()} <em>{project.accentWord}</em></h1><p className="case-summary">{project.summaryLead} <strong>{project.summaryEmphasis}</strong></p><div className="case-actions">{project.liveUrl && <Button asChild><a href={project.liveUrl} target="_blank" rel="noreferrer">Live project <ExternalLink size={17}/></a></Button>}{project.sourceUrl && <Button asChild variant="outline"><a href={project.sourceUrl} target="_blank" rel="noreferrer">Source code <Github size={17}/></a></Button>}</div><CornerFrame><BrowserFrame><ProjectCover project={project} priority/></BrowserFrame></CornerFrame><div className="case-info">{project.role && <Card><span>ROLE</span><p>{project.role}</p></Card>}{project.timeline && <Card><span>TIMELINE</span><p>{project.timeline}</p></Card>}{project.stack.length > 0 && <Card><span>STACK</span><div className="case-chips">{project.stack.map(item=><Chip key={item}>{item}</Chip>)}</div></Card>}</div></section><section className="case-container case-stories">{stories.filter(story => story.text || story.items?.length).map(story=><article key={story.number}><NumberMarker variant="serif">{story.number}</NumberMarker><h2>{story.title}</h2><div>{story.text && <p>{story.text}</p>}{story.items && <ul>{story.items.map(item=><li key={item}>{item}</li>)}</ul>}</div></article>)}</section>{((project.architecture?.length ?? 0) > 0 || (project.decisions?.length ?? 0) > 0) && <section className="case-technical"><div className="case-container"><SectionHeading label="ENGINEERING" title="Under the" accent="hood."/>{project.architecture && <div className="case-layers">{project.architecture.map((layer,i)=><div key={layer} className={`case-layer case-layer-${Math.min(i,2)}`}>{layer}</div>)}</div>}{project.decisions && <div className="case-decisions">{project.decisions.map(decision=><Card key={decision.title}><h3>{decision.title}</h3><p>{decision.why}</p></Card>)}</div>}</div></section>}<div className="case-container"><ProjectGallery images={project.images}/>{quote && <section className="case-quote"><blockquote>“{quote.quote}”</blockquote><p>{quote.author}{quote.relationship && ` · ${quote.relationship}`}</p></section>}<section className="case-related"><SectionHeading label="RELATED" title="More" accent="projects."/><ProjectIndex projects={choices} divider={false}/><Card className="case-cta"><h2>Need something <em>similar?</em></h2><Button asChild><Link to="/contact">Get in touch <ArrowRight size={17}/></Link></Button></Card></section><nav className="case-pagination" aria-label="Project navigation"><Link to={`/projects/${previous.slug}`}><span>← Previous project</span><strong>{previous.name}</strong></Link><Link to={`/projects/${next.slug}`}><span>Next project →</span><strong>{next.name}</strong></Link></nav></div></main>;
}
