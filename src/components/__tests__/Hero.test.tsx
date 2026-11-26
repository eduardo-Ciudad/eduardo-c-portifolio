import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { perfil } from "@/data/perfil";

vi.mock("@/components/ProfilePhoto", () => ({
  ProfilePhoto: () => <div data-testid="profile-photo" />,
}));

import { Hero } from "@/components/sections/Hero";

describe("Hero", () => {
  it("renderiza o título e os links sociais definidos no perfil", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1, name: "Desenvolvedor Backend Java" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", perfil.github);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", perfil.linkedin);
  });
});
