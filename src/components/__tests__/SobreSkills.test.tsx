import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { numeros } from "@/data/numeros";
import { skills } from "@/data/skills";

vi.mock("@/components/Reveal", () => ({
  Reveal: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));

import { SobreSkills } from "@/components/sections/SobreSkills";

describe("SobreSkills", () => {
  it("renderiza os pilares, todos os itens e os números vindos dos dados", () => {
    render(<SobreSkills />);

    expect(screen.getAllByRole("article")).toHaveLength(skills.length);
    for (const skill of skills) {
      expect(screen.getByRole("heading", { name: skill.titulo })).toBeInTheDocument();
      for (const item of skill.itens) expect(screen.getByText(item)).toBeInTheDocument();
    }
    for (const numero of numeros) {
      expect(screen.getByText(numero.valor)).toBeInTheDocument();
      expect(screen.getByText(numero.legenda)).toBeInTheDocument();
    }
  });
});
