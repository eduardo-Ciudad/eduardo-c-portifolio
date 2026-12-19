export type StatusProjeto = "em-producao" | "beta-aberto" | "pausado";

export interface Projeto {
  slug: string;
  nome: string;
  status: StatusProjeto;
  descricao: string;
  stack: string[];
  dominioJanela: string;
  links: { site?: string; github?: string; artigos?: string };
  image?: { src: string; alt: string };
}

export interface Artigo {
  titulo: string;
  url: string;
  projeto: string;
  data: string;
  minutos: number;
  destaque: boolean;
}

export interface Certificacao {
  titulo: string;
  instituicao: string;
  emissao: string;
  area: AreaCertificacao;
}

export type AreaCertificacao = "java-spring" | "arquitetura" | "infra" | "web" | "ia";

export interface PilarSkill {
  titulo: string;
  descricao: string;
  itens: string[];
  icone: "codigo" | "banco" | "cadeado" | "nuvem";
}

export interface Numero {
  valor: string;
  legenda: string;
}

export interface Depoimento {
  nome: string;
  cargo: string;
  empresa: string;
  texto: string;
  foto?: string;
}
