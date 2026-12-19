import { Navbar } from "@/components/Navbar";
import { Artigos } from "@/components/sections/Artigos";
import { Certificacoes } from "@/components/sections/Certificacoes";
import { Contato } from "@/components/sections/Contato";
import { Hero } from "@/components/sections/Hero";
import { Projetos } from "@/components/sections/Projetos";
import { Referencias } from "@/components/sections/Referencias";
import { Sobre } from "@/components/sections/Sobre";
import { buscarContribuicoesGithub } from "@/lib/github";

export const revalidate = 86400;

export default async function Home() {
  const contribuicoes = await buscarContribuicoesGithub();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Sobre contribuicoes={contribuicoes} />
        <Projetos />
        <Artigos />
        <Certificacoes />
        <Referencias />
        <Contato />
      </main>
    </>
  );
}
