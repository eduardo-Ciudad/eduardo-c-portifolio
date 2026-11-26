import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { numeros } from "@/data/numeros";
import { skills } from "@/data/skills";

vi.mock("@/components/GithubContribuicoes", () => ({ GithubContribuicoes: () => <div data-testid="github-contribuicoes" /> }));

import { Sobre } from "@/components/sections/Sobre";

const paragrafos = [
  "Sou desenvolvedor backend Java em São José do Rio Preto. Trabalho com Java 17, Spring Boot, PostgreSQL e Docker, organizo as APIs em arquitetura hexagonal e cubro as regras de negócio com testes unitários.",
  "Pela CiudadLab, que abri em julho de 2026, desenvolvo sistemas para clientes, como o e-commerce da GabiKids e um controle financeiro multi-tenant. Também mantenho dois produtos próprios: a Kelly Academy e o Radar.",
  "Comecei a programar no fim de 2024, como autodidata, e em 2027 começo Análise e Desenvolvimento de Sistemas na UNIP. Procuro vaga Júnior, Estágio ou Pleno, em Rio Preto ou remoto.",
] as const;

describe("Sobre", () => {
  it("renderiza os textos, GitHub, números e pilares", () => {
    render(<Sobre />);

    for (const texto of paragrafos) expect(screen.getByText(texto)).toBeInTheDocument();
    expect(screen.getByTestId("github-contribuicoes")).toBeInTheDocument();
    for (const numero of numeros) expect(screen.getByText(numero.legenda)).toBeInTheDocument();
    for (const skill of skills) expect(screen.getByRole("heading", { name: skill.titulo })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(skills.length);
  });
});
