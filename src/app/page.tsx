import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { SobreSkills } from "@/components/sections/SobreSkills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SobreSkills />
      </main>
    </>
  );
}
