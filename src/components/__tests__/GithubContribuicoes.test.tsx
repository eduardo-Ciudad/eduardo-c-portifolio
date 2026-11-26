import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GithubContribuicoes } from "@/components/GithubContribuicoes";
import type { SemanaContribuicao } from "@/lib/github";

function criarSemanas(): SemanaContribuicao[] {
  return Array.from({ length: 53 }, (_, semana) => ({
    dias: Array.from({ length: 7 }, (_, dia) => ({
      data: `2026-${String(semana + 1).padStart(2, "0")}-${String(dia + 1).padStart(2, "0")}`,
      nivel: ((semana + dia) % 5) as 0 | 1 | 2 | 3 | 4,
    })),
  }));
}

describe("GithubContribuicoes", () => {
  it("renderiza 371 quadrados e o total com 53 semanas", () => {
    render(<GithubContribuicoes dados={{ total: 3575, atualizadoEm: "2026-11-26", semanas: criarSemanas() }} />);
    const grafico = screen.getByRole("img", { name: "Gráfico de contribuições no GitHub nos últimos 12 meses" });

    expect(grafico.children).toHaveLength(371);
    expect(screen.getByText("3.575")).toBeInTheDocument();
  });

  it("sem semanas mostra apenas o total e o link, sem grade", () => {
    render(<GithubContribuicoes dados={{ total: 3575, atualizadoEm: "2026-11-26", semanas: [] }} />);

    expect(screen.queryByRole("img", { name: /Gráfico de contribuições/ })).not.toBeInTheDocument();
    expect(screen.getByText("3.575")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver no GitHub ↗" })).toBeInTheDocument();
  });

  it("usa grade fluida e quadrados proporcionais", () => {
    render(<GithubContribuicoes dados={{ total: 3575, atualizadoEm: "2026-11-26", semanas: criarSemanas() }} />);
    const grafico = screen.getByRole("img", { name: "Gráfico de contribuições no GitHub nos últimos 12 meses" });

    expect(grafico.className).not.toMatch(/w-\[[^\]]*px\]/);
    for (const quadrado of grafico.children) expect(quadrado).toHaveClass("aspect-square", "w-full");
  });
});
