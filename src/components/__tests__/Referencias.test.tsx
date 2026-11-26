import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Depoimento } from "@/types/conteudo";

const { depoimentosMock } = vi.hoisted(() => ({ depoimentosMock: [] as Depoimento[] }));

vi.mock("@/data/depoimentos", () => ({ depoimentos: depoimentosMock }));

import { Referencias } from "@/components/sections/Referencias";

describe("Referencias", () => {
  beforeEach(() => depoimentosMock.splice(0));

  it("não renderiza placeholder nem card de depoimento quando os dados estão vazios", () => {
    const { container } = render(<Referencias />);

    expect(container.textContent).not.toMatch(/\[[^\]]+\]/);
    expect(screen.queryByTestId("depoimento")).not.toBeInTheDocument();
  });

  it("renderiza um depoimento vindo dos dados", () => {
    depoimentosMock.push({
      nome: "Ana Souza",
      cargo: "Diretora",
      empresa: "Empresa Exemplo",
      texto: "Trabalho cuidadoso e entrega consistente.",
    });
    render(<Referencias />);

    expect(screen.getByText("Ana Souza")).toBeInTheDocument();
    expect(screen.getByText("Diretora · Empresa Exemplo")).toBeInTheDocument();
    expect(screen.getByText(/Trabalho cuidadoso e entrega consistente/)).toBeInTheDocument();
  });

  it("mostra a contagem atual do LinkedIn", () => {
    render(<Referencias />);
    expect(screen.getByText("4.150+")).toBeInTheDocument();
  });
});
