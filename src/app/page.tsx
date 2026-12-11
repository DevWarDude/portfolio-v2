import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { About } from "@/components/sections/about";
import { TechnicalExpertise } from "@/components/sections/technical-expertise";

import { HomeMotion } from "@/components/motion/home-motion";
import { SkipLink } from "@/components/ui/skip-link";

export default function Home() {
  return (
    <>
      <SkipLink />

      <HomeMotion>
        <Header />

        <main id="main-content" tabIndex={-1}>
          <Hero />
          <SelectedWork />
          <About />
          <TechnicalExpertise />
        </main>

        <Footer />
      </HomeMotion>
    </>
  );
}
