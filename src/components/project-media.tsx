import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectMedia({ project, sizes, priority = false }: { project: Project; sizes: string; priority?: boolean }) {
  return (
    <div className="project-media">
      <Image src={project.image.src} alt={project.image.alt} sizes={sizes} loading={priority ? "eager" : "lazy"} />
    </div>
  );
}
