import Container from "@/components/ui/Container";

export default function TrustStatement() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="scroll-mt-[-1rem] bg-surface py-20 sm:py-28">
      <Container className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
        <h2 id="approach-title" className="text-balance font-display text-3xl font-medium leading-[1.12] tracking-tight sm:text-5xl">
          Your website should make it easy to understand your business and get in touch.
        </h2>
        <p className="max-w-md text-lg leading-relaxed text-muted">
          We are a small studio, and we show our work honestly. The projects here are concepts we built to demonstrate our approach, not client commissions.
        </p>
      </Container>
    </section>
  );
}