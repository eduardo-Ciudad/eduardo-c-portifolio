import type { StatusProjeto } from "@/types/conteudo";

const status: Record<StatusProjeto, { rotulo: string; classe: string }> = {
  "em-producao": { rotulo: "Em produção", classe: "bg-status-producao-fundo text-status-producao-texto" },
  "beta-aberto": { rotulo: "Beta aberto", classe: "bg-status-beta-fundo text-status-beta-texto" },
  pausado: { rotulo: "Pausado", classe: "bg-status-pausado-fundo text-status-pausado-texto" },
};

export function StatusBadge({ valor }: { valor: StatusProjeto }) {
  const atual = status[valor];
  return <span className={`shrink-0 rounded-lg px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] ${atual.classe}`}>{atual.rotulo}</span>;
}
