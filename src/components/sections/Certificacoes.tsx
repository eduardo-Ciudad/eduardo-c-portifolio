import { areasCertificacao, type AreaCertificacaoDetalhe } from "@/data/areasCertificacao";
import { certificacoes } from "@/data/certificacoes";
import { perfil } from "@/data/perfil";

function AreaIcon({ tipo }: { tipo: AreaCertificacaoDetalhe["icone"] }) {
  const base = { "aria-hidden": true, viewBox: "0 0 32 32", className: "size-7 fill-none stroke-current", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (tipo === "codigo") return <svg {...base}><path d="m11 9-7 7 7 7M21 9l7 7-7 7M19 5l-6 22" /></svg>;
  if (tipo === "blocos") return <svg {...base}><rect x="4" y="5" width="9" height="7" rx="2" /><rect x="19" y="20" width="9" height="7" rx="2" /><path d="M13 8.5h5a5 5 0 0 1 5 5V20M19 23.5h-5a5 5 0 0 1-5-5V12" /></svg>;
  if (tipo === "terminal") return <svg {...base}><rect x="3" y="5" width="26" height="22" rx="3" /><path d="m8 12 4 4-4 4M15 21h8" /></svg>;
  return <svg {...base}><circle cx="16" cy="16" r="12" /><path d="M4 16h24M16 4a18 18 0 0 1 0 24M16 4a18 18 0 0 0 0 24" /></svg>;
}

export function Certificacoes() {
  const total = certificacoes.length;
  const em2026 = certificacoes.filter(({ emissao }) => emissao.endsWith("2026")).length;

  return (
    <section id="certificacoes" className="scroll-mt-24 px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-[44px] font-medium leading-none tracking-[-0.025em] sm:text-[56px]">Certificações</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-texto-secundario">{total} cursos concluídos, {em2026} deles em 2026, organizados pela parte da stack que cobrem.</p>
          </div>
          <a href={perfil.linkedin} className="shrink-0 text-sm font-semibold text-azul hover:text-azul-hover">Ver certificados no LinkedIn ↗</a>
        </div>

        <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {areasCertificacao.map((area) => {
            const cursos = certificacoes.filter((certificacao) => certificacao.area === area.id);
            const instituicoes = [...new Set(cursos.map(({ instituicao }) => instituicao))].join(" · ");
            return (
              <article key={area.id} data-area={area.id} className="flex min-h-[460px] flex-col rounded-[18px] border border-borda bg-white p-6 shadow-discreta">
                <div className="grid size-[52px] place-items-center rounded-full bg-azul-icone text-azul"><AreaIcon tipo={area.icone} /></div>
                <h3 className="mt-6 text-xl font-semibold">{area.titulo}</h3>
                <p className="mt-2 font-mono text-[11px] text-texto-meta">{cursos.length} {cursos.length === 1 ? "curso" : "cursos"} · {instituicoes}</p>
                <ul className="mt-6 border-t border-borda">
                  {cursos.map((curso) => <li key={curso.titulo} className="border-b border-borda py-4"><p className="text-sm font-medium leading-5">{curso.titulo}</p><p className="mt-2 font-mono text-[10px] text-texto-meta">{curso.emissao}</p></li>)}
                </ul>
                {area.relacionado && <p className="mt-auto pt-6 text-xs leading-5 text-texto-secundario">{area.relacionado}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
