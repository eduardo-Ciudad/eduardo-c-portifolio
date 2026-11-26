import type { Projeto } from "@/types/conteudo";

export const projetos: Projeto[] = [
  {
    slug: "kelly-academy",
    nome: "Kelly Academy",
    status: "beta-aberto",
    descricao: "Plataforma de treino da redação do ENEM. A IA avalia o texto e o backend calcula a nota pela matriz do INEP. Planos Grátis e Pro cobrados pelo Stripe. 1.300+ testes e 26 migrations.",
    stack: ["Java 17", "Spring Boot", "PostgreSQL", "Flyway", "Gemini", "Stripe"],
    dominioJanela: "kellyacademy.com.br",
    links: { site: "https://kellyacademy.com.br", github: "https://github.com/eduardo-Ciudad", artigos: "https://ciudadlab.com.br/blog" },
  },
  {
    slug: "radar-ciudadlab",
    nome: "Radar CiudadLab",
    status: "em-producao",
    descricao: "Dashboard que lê dados do Google Analytics 4 dos sites de clientes e organiza os leads recebidos. Autenticação com Spring Security e JWT, deploy em Docker.",
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "Docker", "GA4 API"],
    dominioJanela: "radar.ciudadlab.com.br",
    links: { site: "https://radar.ciudadlab.com.br", github: "https://github.com/eduardo-Ciudad", artigos: "https://ciudadlab.com.br/blog" },
  },
  {
    slug: "gabikids",
    nome: "GabiKids",
    status: "em-producao",
    descricao: "E-commerce de cliente integrado ao Bling ERP. Sincroniza estoque e vendas da loja física, armazena 1.241 fotos no Cloudflare R2 e processa pagamentos pelo Mercado Pago.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Bling API", "Mercado Pago", "R2"],
    dominioJanela: "gabikidstore.com",
    links: { site: "https://gabikidstore.com", artigos: "https://ciudadlab.com.br/blog" },
  },
  {
    slug: "controle-financeiro",
    nome: "Controle Financeiro",
    status: "em-producao",
    descricao: "Sistema multi-tenant de estoque, vendas e compras para um revendedor. Ledger append-only, verificação de e-mail, CI no GitHub Actions e 46+ testes. Deploy em VPS com Docker e Nginx.",
    stack: ["Java 17", "Spring Boot 3", "PostgreSQL", "Flyway", "JWT"],
    dominioJanela: "controle-financeiro-lab.vercel.app",
    links: { site: "https://controle-financeiro-lab.vercel.app", github: "https://github.com/eduardo-Ciudad" },
  },
  {
    slug: "promobot",
    nome: "PromoBot",
    status: "pausado",
    descricao: "Coleta promoções do Mercado Livre com Playwright, enfileira no RabbitMQ, gera a descrição com Gemini e publica no Telegram usando o padrão outbox.",
    stack: ["Java", "Spring Boot", "RabbitMQ", "PostgreSQL", "Playwright", "Gemini"],
    dominioJanela: "github.com/eduardo-Ciudad",
    links: { github: "https://github.com/eduardo-Ciudad/promo-bot-mercadolivre" },
  },
];
