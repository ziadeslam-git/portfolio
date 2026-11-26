import type { CSSProperties, ReactNode } from "react";
import Logo from "./Logo";
import "@/styles/design-system.css";

export function CornerFrame({ children, inset = 24, className = "" }: { children: ReactNode; inset?: number; className?: string }) {
  return <div className={`ds-corner-frame ${className}`} style={{"--corner-inset": `${inset}px`} as CSSProperties}>{children}<Logo variant="pieceA" className="ds-corner-a"/><Logo variant="pieceB" className="ds-corner-b"/></div>;
}
