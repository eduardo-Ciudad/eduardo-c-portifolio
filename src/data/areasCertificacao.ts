import type { AreaCertificacao } from "@/types/conteudo";

export interface AreaCertificacaoDetalhe {
  id: AreaCertificacao;
  titulo: string;
  icone: "codigo" | "blocos" | "terminal" | "globo";
  relacionado?: string;
}

export const areasCertificacao: AreaCertificacaoDetalhe[] = [
  { id: "java-spring", titulo: "Java e Spring", icone: "codigo" },
  { id: "arquitetura", titulo: "Arquitetura", icone: "blocos", relacionado: "Projeto relacionado: Kelly Academy (arquitetura hexagonal)." },
  { id: "infra", titulo: "Infra e DevOps", icone: "terminal", relacionado: "Projetos relacionados: Radar e Controle Financeiro (Docker e Nginx em VPS)." },
  { id: "web", titulo: "Web", icone: "globo", relacionado: "Base de HTML, CSS e JavaScript." },
  { id: "ia", titulo: "IA", icone: "codigo", relacionado: "Integrações de IA generativa em aplicações Java." },
];
