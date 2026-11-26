import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Artigos } from "@/components/sections/Artigos";
import { artigos } from "@/data/artigos";

describe("Artigos", () => {
  it("renderiza três destaques em janelas e os demais na lista a partir dos dados", () => {
    render(<Artigos />);
    const destaques = artigos.filter(({ destaque }) => destaque);
    const demais = artigos.filter(({ destaque }) => !destaque);

    expect(destaques).toHaveLength(3);
    const listaDestaques = screen.getByRole("list", { name: "Artigos em destaque" });
    expect(within(listaDestaques).getAllByRole("link")).toHaveLength(destaques.length);
    for (const artigo of artigos) expect(screen.getByText(artigo.titulo)).toBeInTheDocument();
    const metadados = demais.map(({ projeto, minutos }) => `${projeto} · ${minutos} min`);
    for (const metadado of new Set(metadados)) {
      expect(screen.getAllByText(metadado)).toHaveLength(metadados.filter((valor) => valor === metadado).length);
    }
  });
});
