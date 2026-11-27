import { MacWindow } from "@/components/MacWindow";
import contribuicoes from "@/data/github-contribuicoes.json";
import { perfil } from "@/data/perfil";
import { rotulosDeMes, type NivelContribuicao, type SemanaContribuicao } from "@/lib/github";

interface GithubContribuicoesProps {
  dados?: { total: number; atualizadoEm: string; semanas: SemanaContribuicao[] };
}

const contribuicoesTipadas = contribuicoes as NonNullable<GithubContribuicoesProps["dados"]>;

const cores: Record<NivelContribuicao, string> = {
  0: "bg-github-0",
  1: "bg-github-1",
  2: "bg-github-2",
  3: "bg-github-3",
  4: "bg-github-4",
};

export function GithubContribuicoes({ dados = contribuicoesTipadas }: GithubContribuicoesProps) {
  const temGrade = dados.semanas.length > 0;
  const rotulos = rotulosDeMes(dados.semanas);

  return (
    <MacWindow titulo="github.com/eduardo-Ciudad" variante="grafite" className="w-full rounded-[10px]">
      <div className="p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-baseline gap-3">
            <strong className="font-mono text-[30px] font-medium tracking-[-0.04em] text-grafite-texto">{dados.total.toLocaleString("pt-BR")}</strong>
            <span className="text-sm text-grafite-meta">contribuições no último ano</span>
          </div>
          <a href={perfil.github} className="shrink-0 text-sm font-semibold text-grafite-link hover:text-grafite-link-hover">Ver no GitHub ↗</a>
        </div>

        {temGrade && (
          <div className="mt-8 overflow-x-auto pb-1 sm:overflow-x-visible">
            <div className="min-w-[520px] sm:min-w-0">
              <div className="mb-2 grid h-4 grid-cols-[repeat(53,minmax(0,1fr))] gap-[3px]" aria-hidden="true">
                {rotulos.map(({ mes, coluna }) => <span key={mes} style={{ gridColumnStart: coluna + 1 }} className="font-mono text-[11px] text-grafite-meta">{mes}</span>)}
              </div>
              <div role="img" aria-label="Gráfico de contribuições no GitHub nos últimos 12 meses" className="grid grid-flow-col grid-cols-[repeat(53,minmax(0,1fr))] grid-rows-[repeat(7,minmax(0,1fr))] gap-[3px]">
                {dados.semanas.flatMap((semana) => semana.dias).map((dia) => (
                  <span key={dia.data} title={dia.data} className={`aspect-square w-full rounded-[2px] ${cores[dia.nivel]}`} />
                ))}
              </div>
              <div className="mt-4 flex items-center justify-end gap-2 font-mono text-[11px] text-grafite-meta">
                <span>menos</span>
                <div className="flex gap-[3px]" aria-hidden="true">{([0, 1, 2, 3, 4] as NivelContribuicao[]).map((nivel) => <span key={nivel} className={`size-[11px] rounded-[2px] ${cores[nivel]}`} />)}</div>
                <span>mais</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </MacWindow>
  );
}
