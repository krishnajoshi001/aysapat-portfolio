import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import ProjectPreview from "@/components/ui/ProjectPreview";
import { projects } from "@/data/site";

export default function SelectedProjects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-[-1rem] py-20 sm:py-28">
      <Container>
        <h2 id="projects-title" className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">Selected projects</h2>
        <div className="mt-12 space-y-20 sm:mt-16 lg:space-y-32">
          {projects.map((p, i) => {
            const flipped = i % 2 === 1;
            return (
              <article key={p.name} className={`grid gap-8 lg:items-end lg:gap-12 ${flipped ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]"}`}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} className={flipped ? "lg:order-2" : ""}>
                  <ProjectPreview project={p} />
                </a>
                <div>
                  <p className="w-fit rounded-full border border-paper/20 px-3 py-1 text-sm text-muted">Concept project</p>
                  <h3 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted">{p.trade}</p>
                  <p className="mt-4 max-w-md leading-relaxed text-muted">{p.summary}</p>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 border-b border-accent py-2 font-semibold transition-colors hover:text-accent">
                    View {p.name} demo <ArrowUpRight aria-hidden className="size-4" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}