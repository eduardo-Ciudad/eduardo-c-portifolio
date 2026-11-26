import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Certificacoes } from "@/components/sections/Certificacoes";
import { areasCertificacao } from "@/data/areasCertificacao";
import { certificacoes } from "@/data/certificacoes";

describe("Certificacoes", () => {
  it("renderiza uma área por card e cada certificação na área correspondente", () => {
    const { container } = render(<Certificacoes />);

    for (const area of areasCertificacao) {
      const card = container.querySelector(`[data-area="${area.id}"]`);
      expect(card).not.toBeNull();
      for (const certificacao of certificacoes.filter(({ area: id }) => id === area.id)) {
        expect(within(card as HTMLElement).getByText(certificacao.titulo)).toBeInTheDocument();
      }
    }
  });

  it("calcula as contagens a partir dos dados", () => {
    render(<Certificacoes />);
    const em2026 = certificacoes.filter(({ emissao }) => emissao.endsWith("2026")).length;

    expect(screen.getByText(new RegExp(`${certificacoes.length} cursos concluídos`))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`${em2026} deles em 2026`))).toBeInTheDocument();
  });
});
