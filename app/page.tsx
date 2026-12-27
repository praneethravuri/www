import Hero from "@/components/Hero";
import { WorkExperience } from "@/components/WorkExperience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Skills } from "@/components/Skills";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-[600px] px-6 pb-20 max-[600px]:px-6">
      <Hero />
      <WorkExperience />
      <Projects />
      <Education />
      <Skills />
      <Footer />
    </main>
  );
}
