import Image from "next/image";
import type { Project } from "@/data/site";

export default function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className="group overflow-hidden rounded-xl border border-paper/10 bg-surface transition-colors hover:border-accent/60">
      <div aria-hidden className="flex gap-1.5 border-b border-paper/10 p-3">
        {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-paper/20" />)}
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.image ? (
                    <Image
            src={project.image}
            alt={`Home page of the ${project.name} concept website for ${project.trade.toLowerCase()}`}
            fill
            sizes="(min-width: 1280px) 730px, (min-width: 1024px) 60vw, 100vw"
            className="object-cover object-top duration-500 motion-safe:transition-transform motion-safe:group-hover:scale-[1.02]"
          />
        ) : (
          <p className="p-6 font-display text-3xl">{project.name}</p>
        )}
      </div>
    </div>
  );
}