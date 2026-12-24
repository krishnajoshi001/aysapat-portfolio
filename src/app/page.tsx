import Navigation from "@/components/layout/Navigation";
import Hero from "@/components/sections/Hero";
import TrustStatement from "@/components/sections/TrustStatement";
import SelectedProjects from "@/components/sections/SelectedProjects";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3 focus:text-ink">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <TrustStatement />
        <SelectedProjects />
        <Services />
        <Contact />
      </main>
    </>
  );
}