import { Link, useParams } from "react-router-dom";
import { education } from "@/content/education";
import { events } from "@/content/events";
import { links } from "@/content/links";
import { profile } from "@/content/profile";

export function PhasePage({ kind }: { kind: "education" | "events" | "event" | "cv" | "contact" | "links" | "not-found" }) {
  const { slug } = useParams();
  const event = events.find(item => item.slug === slug);
  const titles = { education:"Education", events:"Events", event:event?.name ?? "Event", cv:"CV", contact:"Contact", links:"Links", "not-found":"Page not found" };
  return <div className="portfolio-home"><main className="home-section project-intro"><h1>{titles[kind]}</h1>
    {kind === "education" && education.map(item => <section key={item.institution}><h2>{item.title}</h2><p>{item.institution}</p></section>)}
    {kind === "events" && (events.length ? events.map(item => <p key={item.slug}><Link to={`/events/${item.slug}`}>{item.name}</Link></p>) : <p>[Events and photographs]</p>)}
    {kind === "event" && <p>{event?.description ?? "[Event details]"}</p>}
    {kind === "cv" && <><p>{profile.name} · {profile.title}</p><p>[CV content and PDF]</p></>}
    {kind === "contact" && <><p>[Contact form and message delivery configuration]</p><p>{links[0].display}</p></>}
    {kind === "links" && links.map(item => <p key={item.label}>{item.href ? <a href={item.href}>{item.label}: {item.display}</a> : `${item.label}: ${item.display}`}</p>)}
    {kind === "not-found" && <Link to="/">Return home</Link>}
  </main></div>;
}
