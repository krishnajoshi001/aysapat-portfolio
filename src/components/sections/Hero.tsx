import Container from "@/components/ui/Container";
import { contactHref } from "@/data/site";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="py-14 sm:py-24 lg:py-28">
      <Container>
        <h1 id="hero-title" className="font-display text-[length:clamp(2.25rem,12vw,3.5rem)] font-semibold leading-[0.98] tracking-tight sm:text-[length:clamp(3.5rem,calc((100vw-4rem)/10),6rem)]">
          <span className="block">Digital experiences.</span>{" "}
          <span className="block">Real business impact.</span>
        </h1>
        <div className="mt-8 sm:mt-10 flex flex-col gap-8 border-t border-paper/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            We design and build professional websites for small businesses looking to establish their online presence, earn customer trust and grow.
          </p>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a href={contactHref} className="rounded-full bg-accent px-7 py-4 text-center font-semibold text-ink transition-colors hover:bg-paper">Start a project</a>
            <a href="#projects" className="rounded-full border border-paper/25 px-7 py-4 text-center font-semibold transition-colors hover:border-accent hover:text-accent">Explore our work</a>
          </div>
        </div>
      </Container>
    </section>
  );
}