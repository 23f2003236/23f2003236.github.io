import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Competitions } from "@/components/competitions";
import { About } from "@/components/about";
import { Stack } from "@/components/stack";
import { Approach } from "@/components/approach";
import { OpenSource } from "@/components/opensource";
import { ResumeSection } from "@/components/resume-section";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Competitions />
        <About />
        <Stack />
        <Approach />
        <OpenSource />
        <ResumeSection />
      </main>
      <Contact />
    </>
  );
}
