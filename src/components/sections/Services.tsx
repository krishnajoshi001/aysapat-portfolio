import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { contactHref, services } from "@/data/site";
export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-[-1rem] bg-surface py-20 sm:py-28">
      <Container>
        <p className="mb-6 text-sm tracking-widest text-muted">WHAT WE DO / 01—04</p>
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
          <h2 id="services-title" className="text-balance font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl">
            Websites built for businesses with ambition.
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Whether you&rsquo;re starting from scratch or improving an existing website, we create digital experiences that move your business forward.
          </p>
        </div>

        <ol className="mt-14 border-b border-paper/10 sm:mt-20">
          {services.map((s, i) => (
            <li key={s.title} className="group relative grid grid-cols-[2.5rem_1fr_auto] gap-x-3 gap-y-4 border-t border-paper/10 py-8 md:grid-cols-[4rem_1fr_1fr_2rem] md:gap-x-6 md:py-12">
              <span aria-hidden className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-accent duration-300 motion-safe:transition-transform group-hover:scale-x-100 group-has-[:focus-visible]:scale-x-100" />
              <span aria-hidden className="pt-1 font-display text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-3xl lg:text-4xl">
                <Link href={`/?service=${s.slug}#contact`} className="after:absolute after:inset-0">
                {s.title}
                <span className="sr-only">: enquire about this service</span>
                </Link>
              </h3>
              <div className="col-start-2 col-end-4 md:col-end-4 md:col-start-3 md:row-start-1">
                <p className="max-w-md leading-relaxed text-muted">{s.description}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  {s.examples.map((e) => <li key={e}>{e}</li>)}
                </ul>
              </div>
              <ArrowUpRight aria-hidden className="col-start-3 row-start-1 size-6 text-muted duration-300 motion-safe:transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent group-has-[:focus-visible]:-translate-y-1 group-has-[:focus-visible]:translate-x-1 group-has-[:focus-visible]:text-accent md:col-start-4" />
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col gap-6 sm:mt-20 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="font-display text-3xl font-medium">Have something specific in mind?</h3>
            <p className="mt-3 text-lg text-muted">Tell us what your business needs. We&rsquo;ll help you find the right solution.</p>
          </div>
          <a href={contactHref} className="block text-center sm:w-fit shrink-0 rounded-full bg-accent px-7 py-4 font-semibold text-ink transition-colors hover:bg-paper">
            Discuss your project <span aria-hidden>↗</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
