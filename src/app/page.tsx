import { Hero } from "@/components/hero";
import { ModelLab } from "@/components/model-lab";
import { Activity } from "@/components/activity";
import { Work } from "@/components/work";
import { About } from "@/components/about";
import { Stack } from "@/components/stack";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-background">
        Skip to projects
      </a>
      <main>
        <Hero />
        <Work />
        <ModelLab />
        <About />
        <Stack />
        <Activity />
      </main>
      <Contact />
    </>
  );
}
