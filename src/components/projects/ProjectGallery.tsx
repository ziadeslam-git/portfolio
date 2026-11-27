import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Project } from "@/content/projects";

type GalleryImage = Project["images"][number];
export function ProjectGallery({ images, title = "Project gallery.", label = "Project image gallery" }: { images: GalleryImage[]; title?: string; label?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);
  const isOpen = active !== null;
  useEffect(() => {
    if (!isOpen) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowLeft") setActive(current => current === null ? null : (current - 1 + images.length) % images.length);
      if (event.key === "ArrowRight") setActive(current => current === null ? null : (current + 1) % images.length);
      if (event.key !== "Tab") return;
      const controls = Array.from(dialog.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])") ?? []);
      if (!controls.length) return;
      if (event.shiftKey && document.activeElement === controls[0]) { event.preventDefault(); controls[controls.length - 1].focus(); }
      else if (!event.shiftKey && document.activeElement === controls[controls.length - 1]) { event.preventDefault(); controls[0].focus(); }
    };
    document.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = oldOverflow; document.removeEventListener("keydown", handleKey); };
  }, [isOpen, images.length]);
  const close = () => { setActive(null); };
  useEffect(() => { if (active === null && previousFocus.current) { previousFocus.current.focus(); previousFocus.current = null; } }, [active]);
  if (!images.length) return null;
  return <section className="case-gallery"><h2>{title}</h2><div className="case-gallery-grid">{images.map((image,index) => <figure key={image.src}><button type="button" onClick={event => { previousFocus.current = event.currentTarget; setActive(index); }} aria-label={`Open ${image.alt}`}><img src={`${import.meta.env.BASE_URL}${image.src}`} alt={image.alt} loading="lazy"/></button>{image.caption && <figcaption>{image.caption}</figcaption>}</figure>)}</div>{active !== null && createPortal(<div className="lightbox-backdrop" ref={dialog} role="dialog" aria-modal="true" aria-label={label} onTouchStart={event => {touchStart.current = event.touches[0].clientX;}} onTouchEnd={event => { if (touchStart.current === null) return; const distance = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(distance) > 50) setActive(current => current === null ? null : (current + (distance < 0 ? 1 : -1) + images.length) % images.length); touchStart.current = null; }}><button type="button" className="lightbox-close" aria-label="Close gallery" onClick={close}><X/></button><button type="button" className="lightbox-prev" aria-label="Previous image" onClick={() => setActive((active - 1 + images.length) % images.length)}><ArrowLeft/></button><figure><img src={`${import.meta.env.BASE_URL}${images[active].src}`} alt={images[active].alt}/>{images[active].caption && <figcaption>{images[active].caption}</figcaption>}<span className="lightbox-count">{String(active+1).padStart(2,"0")} / {String(images.length).padStart(2,"0")}</span></figure><button type="button" className="lightbox-next" aria-label="Next image" onClick={() => setActive((active + 1) % images.length)}><ArrowRight/></button></div>, document.body)}</section>;
}
