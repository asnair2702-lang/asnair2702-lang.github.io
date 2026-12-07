import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Work } from "@/components/sections/Work";
import { Projects } from "@/components/sections/Projects";
import { Expertise } from "@/components/sections/Expertise";
import { Education } from "@/components/sections/Education";
import { Beyond } from "@/components/sections/Beyond";
import { Contact } from "@/components/sections/Contact";

const TOTAL = 8;

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About index={1} total={TOTAL} />
        <Experience index={2} total={TOTAL} />
        <Work index={3} total={TOTAL} />
        <Projects index={4} total={TOTAL} />
        <Expertise index={5} total={TOTAL} />
        <Education index={6} total={TOTAL} />
        <Beyond index={7} total={TOTAL} />
        <Contact index={8} total={TOTAL} />
      </main>
      <Footer />
    </>
  );
}
