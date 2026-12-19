import Image from "next/image";
import { MacWindow } from "@/components/MacWindow";
import { StatusBadge } from "@/components/StatusBadge";
import type { Projeto } from "@/types/conteudo";

const rotulosLinks = { site: "Site", github: "GitHub", artigos: "Artigos" } as const;

export function ProjetoCard({ projeto }: { projeto: Projeto }) {
  return (
    <article className="flex h-full flex-col rounded-[18px] border border-borda bg-white p-3.5 pb-0 shadow-discreta transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-borda-forte">
      <MacWindow titulo={projeto.dominioJanela} variante="claro" className="rounded-[10px] shadow-none">
        {projeto.image ? (
          <div className="group aspect-[16/10] overflow-hidden border-b border-borda">
            <Image src={projeto.image.src} alt={projeto.image.alt} width={1280} height={800} sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" loading="lazy" className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
          </div>
        ) : (
          <div className="grid aspect-[16/10] place-items-center bg-creme-claro px-6 text-center font-serif text-3xl font-semibold text-tinta/70">
            {projeto.nome}
          </div>
        )}
      </MacWindow>
      <div className="flex flex-1 flex-col px-3.5 pb-7 pt-[22px] sm:px-3.5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-semibold leading-tight tracking-[-0.025em]">{projeto.nome}</h3>
          <StatusBadge valor={projeto.status} />
        </div>
        <p className="mt-4 text-[15px] leading-6 text-texto-secundario">{projeto.descricao}</p>
        <p className="mt-5 font-mono text-xs leading-5 text-texto-meta">{projeto.stack.join(" · ")}</p>
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-7">
          {Object.entries(projeto.links).map(([tipo, href]) => href && (
            <a key={tipo} href={href} className="text-sm font-semibold text-azul transition-colors hover:text-azul-hover">{rotulosLinks[tipo as keyof typeof rotulosLinks]} ↗</a>
          ))}
        </div>
      </div>
    </article>
  );
}
