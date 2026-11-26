interface LogoProps { variant?: "full" | "pieceA" | "pieceB"; size?: number; label?: string; className?: string }
export default function Logo({ variant = "full", size = 28, label, className }: LogoProps) {
  const file = { full: "logo.svg", pieceA: "logo-piece-a.svg", pieceB: "logo-piece-b.svg" }[variant];
  const dimension = Math.min(32, Math.max(1, size));
  return <img className={className} src={`${import.meta.env.BASE_URL}brand/${file}`} width={dimension} height={dimension} alt={label ?? ""} aria-hidden={label ? undefined : true} />;
}
