import { useId } from "react";
import type { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { Slot } from "@radix-ui/react-slot";
import { LoaderCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import "@/styles/design-system.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "dark" | "outline"; size?: "md" | "lg"; asChild?: boolean; loading?: boolean; loadingLabel?: string };
export function Button({ variant = "primary", size = "lg", asChild = false, loading = false, loadingLabel = "Sending…", disabled, children, className = "", ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={`ds-button ds-button-${variant} ds-button-${size} ${className}`} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>{loading ? <><LoaderCircle className="ds-spinner" size={16}/>{loadingLabel}</> : children}</Comp>;
}
export function Chip({ level = "soft", children }: { level?: "outline" | "soft" | "mid" | "solid" | "code"; children: ReactNode }) { return <span className={`ds-chip ds-chip-${level}`}>{level === "code" && <span className="ds-code-dollar">$ </span>}{children}</span>; }
export function NumberMarker({ variant = "tile", children }: { variant?: "tile" | "serif" | "label"; children: ReactNode }) { return <span className={`ds-number ds-number-${variant}`}>{children}</span>; }
export function StatusPill({ children, dotColor = "var(--red)" }: { children: ReactNode; dotColor?: string }) { return <span className="ds-status"><span className="ds-dot" style={{backgroundColor: dotColor}}/>{children}</span>; }
export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) { return <div className={`ds-card ${className}`} {...props}/>; }
export function BrowserFrame({ children, url }: { children: ReactNode; url?: string }) { return <div className="ds-browser"><div className="ds-browser-bar"><span/><span/><span/>{url && <small>{url}</small>}</div><div className="ds-browser-media">{children}</div></div>; }
type FieldCommon = { label: string; hint?: string; error?: string; id?: string };
export function Field({ label, hint, error, id, ...props }: FieldCommon & InputHTMLAttributes<HTMLInputElement>) { const auto = useId(); const name = id ?? auto; const description = error ? `${name}-error` : hint ? `${name}-hint` : undefined; return <div className="ds-field"><label htmlFor={name}>{label}</label><input {...props} id={name} aria-invalid={!!error} aria-describedby={description}/>{error ? <span id={`${name}-error`} className="ds-field-error">{error}</span> : hint && <span id={`${name}-hint`} className="ds-field-hint">{hint}</span>}</div>; }
export function Textarea({ label, hint, error, id, ...props }: FieldCommon & TextareaHTMLAttributes<HTMLTextAreaElement>) { const auto = useId(); const name = id ?? auto; const description = error ? `${name}-error` : hint ? `${name}-hint` : undefined; return <div className="ds-field"><label htmlFor={name}>{label}</label><textarea {...props} id={name} aria-invalid={!!error} aria-describedby={description}/>{error ? <span id={`${name}-error`} className="ds-field-error">{error}</span> : hint && <span id={`${name}-hint`} className="ds-field-hint">{hint}</span>}</div>; }
export function IconTile({ variant = "outline", children }: { variant?: "outline" | "brand" | "soft" | "ink"; children: ReactNode }) { return <span className={`ds-icon-tile ds-icon-${variant}`}>{children}</span>; }
export function Placeholder({ children = "[placeholder]" }: { children?: ReactNode }) { return <div className="ds-placeholder">{children}</div>; }
export function SectionHeading({ label, title, accent }: { label: string; title: string; accent: string }) { return <div className="ds-heading"><span>{label}</span><h2>{title} <em>{accent}</em></h2></div>; }
export function Reveal({ children, className }: { children: ReactNode; className?: string }) { const reduce = useReducedMotion(); return <motion.div className={className} initial={reduce ? false : {opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:reduce ? 0 : .5}}>{children}</motion.div>; }
