import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Projetos } from "@/components/sections/Projetos";
import { projetos } from "@/data/projetos";

describe("Projetos", () => {
  it("renderiza um card por projeto e o acesso a todos os projetos", () => {
    render(<Projetos />);

    for (const projeto of projetos) expect(screen.getByRole("heading", { name: projeto.nome })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(projetos.length + 1);
    expect(screen.getByRole("link", { name: /Ver página de projetos/ })).toHaveAttribute("href", "https://ciudadlab.com.br/projetos");
  });
});
