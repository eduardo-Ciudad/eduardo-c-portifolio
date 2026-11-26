import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CodeBlock, type TokenCodigo } from "@/components/CodeBlock";

describe("CodeBlock", () => {
  it("renderiza uma linha por item e aplica a cor de cada tipo de token", () => {
    const linhas: TokenCodigo[][] = [
      [
        { texto: "keyword", tipo: "palavra-chave" },
        { texto: "type", tipo: "tipo" },
        { texto: "function", tipo: "funcao" },
      ],
      [
        { texto: "string", tipo: "string" },
        { texto: "comment", tipo: "comentario" },
        { texto: "fallback" },
      ],
    ];
    const { container } = render(<CodeBlock arquivo="Teste.java" linhas={linhas} />);

    expect(container.querySelector("code")?.children).toHaveLength(linhas.length);
    expect(screen.getByText("keyword")).toHaveClass("text-codigo-palavra-chave");
    expect(screen.getByText("type")).toHaveClass("text-codigo-tipo");
    expect(screen.getByText("function")).toHaveClass("text-codigo-funcao");
    expect(screen.getByText("string")).toHaveClass("text-codigo-string");
    expect(screen.getByText("comment")).toHaveClass("text-codigo-comentario");
    expect(screen.getByText("fallback")).toHaveClass("text-codigo-texto");
  });
});
