import Image from "next/image";
import { depoimentos } from "@/data/depoimentos";
import { perfil } from "@/data/perfil";
import { SEGUIDORES_LINKEDIN } from "@/data/numeros";

export function Referencias() {
  const colunas = depoimentos.length > 0 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <section id="referencias" className="scroll-mt-24 border-y border-borda bg-creme-claro px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-center font-serif text-[44px] font-medium leading-none tracking-[-0.025em] sm:text-[56px]">Referências</h2>
        <div className={`mt-12 grid gap-6 ${colunas}`}>
          <article className="flex min-h-72 flex-col rounded-[18px] border border-borda bg-white p-7 shadow-discreta">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-azul">FUNDADOR</p>
            <h3 className="mt-8 font-serif text-4xl font-semibold">CiudadLab</h3>
            <p className="mt-5 text-[15px] leading-6 text-texto-secundario">Estúdio de software em Rio Preto: sites, e-commerce e sistemas sob medida.</p>
            <a href={perfil.ciudadlab} className="mt-auto pt-8 text-sm font-semibold text-azul hover:text-azul-hover">ciudadlab.com.br ↗</a>
          </article>

          <article className="flex min-h-72 flex-col rounded-[18px] border border-borda bg-white p-7 shadow-discreta">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-azul">LINKEDIN</p>
            <p className="mt-8 font-mono text-[40px] font-medium tracking-[-0.05em]">{SEGUIDORES_LINKEDIN}</p>
            <p className="mt-4 text-[15px] leading-6 text-texto-secundario">seguidores. Publico sobre Java, Docker e arquitetura de software.</p>
            <a href={perfil.linkedin} className="mt-auto pt-8 text-sm font-semibold text-azul hover:text-azul-hover">Ver perfil ↗</a>
          </article>

          {depoimentos.map((depoimento) => (
            <article key={`${depoimento.nome}-${depoimento.empresa}`} data-testid="depoimento" className="flex min-h-72 flex-col rounded-[18px] border border-borda bg-white p-7 shadow-discreta">
              <div className="flex items-center gap-4">
                {depoimento.foto ? (
                  <Image src={depoimento.foto} alt={depoimento.nome} width={48} height={48} className="size-12 shrink-0 rounded-full object-cover" />
                ) : (
                  <div className="grid size-12 shrink-0 place-items-center rounded-full bg-foto-placeholder font-serif font-semibold" aria-hidden="true">{depoimento.nome.charAt(0)}</div>
                )}
                <div>
                  <p className="text-sm font-semibold">{depoimento.nome}</p>
                  <p className="mt-1 font-mono text-[10px] text-texto-meta">{depoimento.cargo} · {depoimento.empresa}</p>
                </div>
              </div>
              <blockquote className="mt-8 font-serif text-2xl italic leading-8 text-texto-secundario">“{depoimento.texto}”</blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
