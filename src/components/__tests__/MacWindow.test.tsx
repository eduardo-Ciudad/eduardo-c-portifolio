import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MacWindow } from "@/components/MacWindow";

describe("MacWindow", () => {
  it("renderiza o título, os filhos e as três bolinhas decorativas", () => {
    const { container } = render(
      <MacWindow titulo="app.ts" variante="claro"><p>Conteúdo</p></MacWindow>,
    );

    expect(screen.getByText("app.ts")).toBeInTheDocument();
    expect(screen.getByText("Conteúdo")).toBeInTheDocument();
    expect(container.querySelectorAll("span[aria-hidden='true'].size-3")).toHaveLength(3);
  });

  it("aplica classes diferentes nas variantes clara e grafite", () => {
    const { container, rerender } = render(
      <MacWindow titulo="clara" variante="claro">conteúdo</MacWindow>,
    );
    const classesClaras = container.firstElementChild?.className;

    rerender(<MacWindow titulo="grafite" variante="grafite">conteúdo</MacWindow>);

    expect(classesClaras).toContain("bg-white");
    expect(container.firstElementChild).toHaveClass("bg-grafite");
    expect(container.firstElementChild?.className).not.toBe(classesClaras);
  });

  it("trunca visualmente um título longo e preserva o texto completo no atributo title", () => {
    const titulo = "controle-financeiro-lab.vercel.app";
    render(<MacWindow titulo={titulo} variante="claro">conteúdo</MacWindow>);

    expect(screen.getByText(titulo)).toHaveClass("truncate");
    expect(screen.getByText(titulo)).toHaveAttribute("title", titulo);
  });
});
