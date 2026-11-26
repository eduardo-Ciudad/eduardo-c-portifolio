import { Navbar } from "@/components/Navbar";
import { Artigos } from "@/components/sections/Artigos";
import { Certificacoes } from "@/components/sections/Certificacoes";
import { Contato } from "@/components/sections/Contato";
import { Hero } from "@/components/sections/Hero";
import { Projetos } from "@/components/sections/Projetos";
import { Referencias } from "@/components/sections/Referencias";
import { Sobre } from "@/components/sections/Sobre";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <Projetos />
        <Artigos />
        <Certificacoes />
        <Referencias />
        <Contato />
      </main>
    </>
  );
}
