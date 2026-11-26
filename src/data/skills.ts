import type { PilarSkill } from "@/types/conteudo";

export const skills: PilarSkill[] = [
  { titulo: "Backend", descricao: "APIs REST em Java, organizadas em arquitetura hexagonal.", itens: ["Java 17", "Spring Boot 3", "Spring Data JPA", "JUnit", "Hexagonal · DDD"], icone: "codigo" },
  { titulo: "Banco de dados", descricao: "Modelagem relacional e schema versionado com migrations.", itens: ["PostgreSQL", "Flyway", "SQL", "Multi-tenant"], icone: "banco" },
  { titulo: "Infra e segurança", descricao: "Autenticação, containers e deploy em VPS própria.", itens: ["Spring Security · JWT", "Docker · Compose", "Linux · Nginx", "GitHub Actions"], icone: "cadeado" },
];
