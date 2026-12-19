import { GithubContribuicoes } from "@/components/GithubContribuicoes";
import { numeros } from "@/data/numeros";
import { skills } from "@/data/skills";
import type { PilarSkill } from "@/types/conteudo";
import type { GithubContribuicoes as GithubContribuicoesData } from "@/lib/github";

function SkillIcon({ tipo }: { tipo: PilarSkill["icone"] }) {
  if (tipo === "codigo") return <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m11 9-7 7 7 7M21 9l7 7-7 7M19 5l-6 22" /></svg>;
  if (tipo === "banco") return <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 fill-none stroke-current" strokeWidth="1.8"><ellipse cx="16" cy="7" rx="10" ry="4" /><path d="M6 7v9c0 2.2 4.5 4 10 4s10-1.8 10-4V7M6 16v9c0 2.2 4.5 4 10 4s10-1.8 10-4v-9" /></svg>;
  if (tipo === "cadeado") return <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="13" width="20" height="15" rx="3" /><path d="M10 13V9a6 6 0 0 1 12 0v4M16 19v4" /></svg>;
  return <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 23h16a5 5 0 0 0 .5-9.98A8 8 0 0 0 9 11.5 5.5 5.5 0 0 0 8 23Z" /><path d="m13 18 2 2 4-5" /></svg>;
}

const paragrafos = [
  "Sou desenvolvedor backend Java em São José do Rio Preto. Trabalho com Java 17, Spring Boot, PostgreSQL e Docker, organizo as APIs em arquitetura hexagonal e cubro as regras de negócio com testes unitários.",
  "Pela CiudadLab, que abri em julho de 2026, desenvolvo sistemas para clientes, como o e-commerce da GabiKids e um controle financeiro multi-tenant. Também mantenho dois produtos próprios: a Kelly Academy e o Radar.",
  "Comecei a programar no fim de 2024, como autodidata, e em 2027 começo Análise e Desenvolvimento de Sistemas na UNIP. Procuro vaga Júnior, Estágio ou Pleno, em Rio Preto ou remoto.",
] as const;

export function Sobre({ contribuicoes }: { contribuicoes?: GithubContribuicoesData } = {}) {
  return (
    <section id="sobre" className="scroll-mt-24 px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-start">
          <div>
            <h2 className="font-serif text-[44px] font-medium leading-none tracking-[-0.025em] sm:text-[56px]">Sobre mim</h2>
            <div className="mt-7 space-y-5 text-[17px] leading-8 text-texto-secundario">
              {paragrafos.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
            </div>
          </div>
          <GithubContribuicoes dados={contribuicoes} />
        </div>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {numeros.map((numero) => (
            <div key={numero.legenda} className="rounded-2xl border border-borda bg-creme-claro px-6 py-7 text-center shadow-discreta">
              <p className="font-mono text-[30px] font-medium tracking-[-0.04em]">{numero.valor}</p>
              <p className="mt-2 text-sm leading-5 text-texto-secundario">{numero.legenda}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid overflow-hidden rounded-2xl border border-borda bg-white shadow-discreta sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, indice) => (
            <article key={skill.titulo} className={`flex flex-col items-center px-7 py-10 text-center sm:px-10 ${indice > 0 ? "border-t border-borda lg:border-l lg:border-t-0" : ""}`}>
              <div className="grid size-16 place-items-center rounded-full bg-azul-icone text-azul"><SkillIcon tipo={skill.icone} /></div>
              <h3 className="mt-6 text-[22px] font-semibold">{skill.titulo}</h3>
              <p className="mt-3 max-w-xs text-[15px] leading-6 text-texto-secundario">{skill.descricao}</p>
              <p className="mt-7 text-[13px] font-semibold text-azul">Uso no dia a dia</p>
              <ul className="mt-4 space-y-2 font-mono text-xs leading-5 text-texto-meta">{skill.itens.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
