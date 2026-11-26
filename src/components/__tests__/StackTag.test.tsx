import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StackTag } from "@/components/StackTag";

describe("StackTag", () => {
  it("diferencia as variantes e mantém rounded-lg nas duas", () => {
    const { rerender } = render(<StackTag variante="principal">Java</StackTag>);
    const principal = screen.getByText("Java");
    const classesPrincipais = principal.className;

    expect(principal).toHaveClass("rounded-lg", "bg-tinta", "text-white");

    rerender(<StackTag variante="secundaria">Java</StackTag>);
    const secundaria = screen.getByText("Java");

    expect(secundaria).toHaveClass("rounded-lg", "bg-white", "text-tinta");
    expect(secundaria.className).not.toBe(classesPrincipais);
  });
});
