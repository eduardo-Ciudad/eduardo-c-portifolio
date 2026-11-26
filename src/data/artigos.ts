import type { Artigo } from "@/types/conteudo";

const url = "https://ciudadlab.com.br/blog";

export const artigos: Artigo[] = [
  { titulo: "As fotos da loja começaram a sumir: o link temporário do Bling e a migração para o R2", url, projeto: "gabikids / bling", data: "23 set 2026", minutos: 6, destaque: true },
  { titulo: "Por que a Kelly Academy usa arquitetura hexagonal (e quando eu não usaria)", url, projeto: "kelly / arquitetura", data: "9 nov 2026", minutos: 2, destaque: true },
  { titulo: "O que eu revisei antes de colocar o Radar no ar", url, projeto: "radar / segurança", data: "9 nov 2026", minutos: 2, destaque: true },
  { titulo: "Esse aluno é Pro? Planos Grátis e Pro sem espalhar if pelo código", url, projeto: "kelly", data: "4 nov 2026", minutos: 5, destaque: false },
  { titulo: "Vendeu no balcão. E o site, fica sabendo?", url, projeto: "gabikids", data: "3 nov 2026", minutos: 5, destaque: false },
  { titulo: "Por que a nossa assistente de IA só faz uma coisa", url, projeto: "kelly", data: "22 out 2026", minutos: 4, destaque: false },
  { titulo: "A IA inventou cinco conceitos: como montamos um repertório verificado", url, projeto: "kelly", data: "22 out 2026", minutos: 4, destaque: false },
  { titulo: "Pix aprovava, cartão recusava: o erro de pagamento que não estava no código", url, projeto: "gabikids", data: "16 out 2026", minutos: 4, destaque: false },
  { titulo: "Como a Kelly Academy corrige redação com IA sem deixar a IA decidir tudo", url, projeto: "kelly", data: "15 out 2026", minutos: 4, destaque: false },
];
