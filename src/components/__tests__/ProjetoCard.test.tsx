import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjetoCard } from "@/components/ProjetoCard";
import type { Projeto } from "@/types/conteudo";

const projeto: Projeto = {
  slug: "sem-imagem-no-teste",
  nome: "Projeto Teste",
  status: "em-producao",
  descricao: "Descrição do projeto.",
  stack: ["Java", "PostgreSQL"],
  dominioJanela: "teste.dev",
  links: { site: "https://example.com", github: "https://github.com/example" },
};

describe("ProjetoCard", () => {
  it("renderiza nome, status, stack, links existentes e fallback da imagem", () => {
    render(<ProjetoCard projeto={projeto} />);

    expect(screen.getAllByText(projeto.nome)).toHaveLength(2);
    expect(screen.getByText("Em produção")).toBeInTheDocument();
    expect(screen.getByText(projeto.stack.join(" · "))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Site/ })).toHaveAttribute("href", projeto.links.site);
    expect(screen.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", projeto.links.github);
    expect(screen.queryByRole("link", { name: /Artigos/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renderiza a imagem e o alt descritivo quando o projeto possui imagem", () => {
    render(<ProjetoCard projeto={{ ...projeto, image: { src: "/img/projetos/teste.webp", alt: "Tela de teste do projeto" } }} />);

    expect(screen.getByRole("img", { name: "Tela de teste do projeto" })).toHaveAttribute("src", expect.stringContaining("teste.webp"));
  });
});
