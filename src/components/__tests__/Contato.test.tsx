import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Contato } from "@/components/sections/Contato";
import { perfil } from "@/data/perfil";

describe("Contato", () => {
  it("renderiza os quatro canais com os destinos corretos", () => {
    render(<Contato />);

    expect(screen.getByRole("link", { name: new RegExp(perfil.email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) })).toHaveAttribute("href", `mailto:${perfil.email}`);
    expect(screen.getByRole("link", { name: /\(17\) 99100-9238/ })).toHaveAttribute("href", perfil.whatsapp);
    expect(screen.getByRole("link", { name: /linkedin\.com\/in\/eduardociudadf/ })).toHaveAttribute("href", perfil.linkedin);
    expect(screen.getByRole("link", { name: /github\.com\/eduardo-Ciudad/ })).toHaveAttribute("href", perfil.github);
  });

  it("renderiza o currículo e o mailto", () => {
    render(<Contato />);

    expect(screen.getByRole("link", { name: /Currículo/ })).toHaveAttribute("href", "/curriculo-eduardo-ciudad.pdf");
    expect(screen.getByRole("link", { name: "Enviar e-mail" })).toHaveAttribute("href", `mailto:${perfil.email}`);
  });
});
