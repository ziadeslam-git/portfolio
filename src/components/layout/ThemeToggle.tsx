import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/app/themeContext";
import "@/styles/design-system.css";

type TransitionDocument = Document & { startViewTransition?: (update: () => void) => { ready: Promise<void> } };
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const doc = document as TransitionDocument;
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setTheme(next); return; }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = doc.startViewTransition(() => flushSync(() => { document.documentElement.dataset.theme = next; setTheme(next); }));
    transition.ready.then(() => document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] }, { duration: 400, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
  };
  return <button type="button" className="ds-theme-toggle" onClick={toggle} aria-label={`Switch to ${next} theme`}>{theme === "dark" ? <Sun size={19}/> : <Moon size={19}/>}</button>;
}
