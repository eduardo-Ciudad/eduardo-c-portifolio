import { Reveal } from "@/components/Reveal";
import { numeros } from "@/data/numeros";
import { skills } from "@/data/skills";
import type { PilarSkill } from "@/types/conteudo";

function SkillIcon({ tipo }: { tipo: PilarSkill["icone"] }) {
  if (tipo === "codigo") {
    return (
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m11 9-7 7 7 7M21 9l7 7-7 7M19 5l-6 22" />
      </svg>
    );
  }

  if (tipo === "banco") {
    return (
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 fill-none stroke-current" strokeWidth="1.8">
        <ellipse cx="16" cy="7" rx="10" ry="4" />
        <path d="M6 7v9c0 2.2 4.5 4 10 4s10-1.8 10-4V7M6 16v9c0 2.2 4.5 4 10 4s10-1.8 10-4v-9" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="13" width="20" height="15" rx="3" />
      <path d="M10 13V9a6 6 0 0 1 12 0v4M16 19v4" />
    </svg>
  );
}

export function SobreSkills() {
  return (
    <section id="sobre" className="scroll-mt-28 px-5 pb-24 sm:px-10 sm:pb-32">
      <Reveal className="mx-auto max-w-[1200px]">
        <div className="rounded-[28px] border border-azul/12 bg-azul-painel px-6 pb-[184px] pt-16 text-center sm:px-12 sm:pb-[200px] sm:pt-20">
          <h2 className="font-serif text-[40px] font-medium leading-none tracking-[-0.025em] sm:text-[52px]">Sobre mim</h2>
          <p className="mx-auto mt-7 max-w-[760px] text-base leading-8 text-texto-painel sm:text-lg">
            Comecei com HTML, CSS e JavaScript e migrei para o backend Java. Sou autodidata. Pela CiudadLab, desenvolvo sistemas para clientes, como a GabiKids e um controle financeiro multi-tenant, e mantenho dois produtos próprios: a Kelly Academy e o Radar. Procuro vaga Júnior, Estágio ou Pleno, em Rio Preto ou remoto. Em 2027 começo Análise e Desenvolvimento de Sistemas.
          </p>
        </div>

        <div className="mx-3 -mt-[136px] grid overflow-hidden rounded-2xl border border-borda bg-white shadow-discreta sm:mx-8 lg:grid-cols-3">
          {skills.map((skill, indice) => (
            <article key={skill.titulo} className={`flex flex-col items-center px-7 py-10 text-center sm:px-10 ${indice > 0 ? "border-t border-borda lg:border-l lg:border-t-0" : ""}`}>
              <div className="grid size-16 place-items-center rounded-full bg-azul-icone text-azul">
                <SkillIcon tipo={skill.icone} />
              </div>
              <h3 className="mt-6 text-[22px] font-semibold">{skill.titulo}</h3>
              <p className="mt-3 max-w-xs text-[15px] leading-6 text-texto-secundario">{skill.descricao}</p>
              <p className="mt-7 text-[13px] font-semibold text-azul">Uso no dia a dia</p>
              <ul className="mt-4 space-y-2 font-mono text-xs leading-5 text-texto-meta">
                {skill.itens.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {numeros.map((numero) => (
            <div key={numero.legenda} className="rounded-2xl border border-borda bg-creme-claro px-6 py-7 text-center shadow-discreta">
              <p className="font-mono text-[30px] font-medium tracking-[-0.04em]">{numero.valor}</p>
              <p className="mt-2 text-sm leading-5 text-texto-secundario">{numero.legenda}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
