import { useState } from "react";
import { useTheme } from "@/app/themeContext";
import { Placeholder } from "@/components/ui/DesignSystem";
import type { Project } from "@/content/projects";

export function ProjectCover({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { theme } = useTheme();
  const source = project.cover[theme];
  const [failed, setFailed] = useState<string | null>(null);
  if (!source || failed === source) return <Placeholder>[ cover coming in phase 5 ]</Placeholder>;
  const url = `${import.meta.env.BASE_URL}${source}`;
  return <picture><source type="image/avif" srcSet={url.replace(/\.webp$/, ".avif")}/><img src={url} alt={`${project.name} cover`} width="1600" height="1000" loading={priority ? "eager" : "lazy"} onError={() => setFailed(source)}/></picture>;
}
