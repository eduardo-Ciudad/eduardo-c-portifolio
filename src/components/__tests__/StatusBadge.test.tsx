import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBadge } from "@/components/StatusBadge";
import type { StatusProjeto } from "@/types/conteudo";

describe("StatusBadge", () => {
  it.each([
    ["em-producao", "Em produção", "bg-status-producao-fundo"],
    ["beta-aberto", "Beta aberto", "bg-status-beta-fundo"],
    ["pausado", "Pausado", "bg-status-pausado-fundo"],
  ] satisfies Array<[StatusProjeto, string, string]>)("renderiza %s com rótulo e classe próprios", (valor, rotulo, classe) => {
    render(<StatusBadge valor={valor} />);
    expect(screen.getByText(rotulo)).toHaveClass(classe);
  });
});
