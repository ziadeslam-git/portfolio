import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Logo from "@/components/brand/Logo";
import { CornerFrame } from "@/components/brand/CornerFrame";
import { BrowserFrame, Chip, NumberMarker, StatusPill } from "@/components/ui/DesignSystem";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { DomainMock } from "./mocks/DomainMock";
import "./covers.css";

export default function CoverTemplate() {
  const { slug } = useParams();
  const [query] = useSearchParams();
  const [imageMissing, setImageMissing] = useState(false);
  const project = projects.find(item => item.slug === slug);
  const theme = query.get("theme") === "dark" ? "dark" : "light";
  const requested = query.get("format");
  const format = requested === "og" || requested === "social" ? requested : "cover";
  useEffect(() => { const meta = document.querySelector<HTMLMetaElement>("#cover-route-robots") ?? document.createElement("meta"); meta.id="cover-route-robots"; meta.name="robots"; meta.content="noindex,nofollow"; document.head.append(meta); return () => meta.remove(); }, []);
  if (!project) return <main className="cover-error">[Project not found]</main>;
  const words = project.name.split(" "); const accent = words.pop();
  return <main data-theme={theme} className={`cover-template cover-${format}`}><header className="cover-header"><Logo/><StatusPill dotColor="var(--brand)">{project.domain}</StatusPill></header><div className="cover-layout"><div className="cover-copy"><NumberMarker variant="serif">{project.number}</NumberMarker><h1>{words.join(" ")} <em>{accent}</em></h1><p>{project.summary}</p><div className="cover-chips">{project.stack.slice(0,4).map(item=><Chip key={item}>{item}</Chip>)}</div><span className="cover-type">{project.type}</span></div><div className="cover-ui"><CornerFrame><BrowserFrame url={`${project.slug}.app`}>{project.slug === "alasma-admin" ? imageMissing ? <div className="cover-missing">[Real AlAsma screenshot needed]</div> : <img className="cover-real" src={`${import.meta.env.BASE_URL}images/source/alasma-admin.png`} alt="AlAsma Admin screenshot" onError={() => setImageMissing(true)}/> : <DomainMock slug={project.slug}/>}</BrowserFrame></CornerFrame></div></div><footer className="cover-footer"><Logo size={24}/><span>{profile.name}</span><span>PROJECT INDEX / {project.number}</span></footer></main>;
}
