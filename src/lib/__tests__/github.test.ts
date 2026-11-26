import { describe, expect, it } from "vitest";
import resposta from "@/lib/__tests__/fixtures/github-resposta.json";
import { nivelDoGithub, normalizarCalendario, rotulosDeMes, type NivelGithub } from "@/lib/github";

describe("github", () => {
  it.each([
    ["NONE", 0], ["FIRST_QUARTILE", 1], ["SECOND_QUARTILE", 2], ["THIRD_QUARTILE", 3], ["FOURTH_QUARTILE", 4],
  ] satisfies Array<[NivelGithub, number]>)("converte %s para %i", (nivel, valor) => {
    expect(nivelDoGithub(nivel)).toBe(valor);
  });

  it("normaliza total, semanas, níveis e data de atualização", () => {
    const calendario = normalizarCalendario(resposta as Parameters<typeof normalizarCalendario>[0]);

    expect(calendario.total).toBe(12);
    expect(calendario.atualizadoEm).toBe("2026-02-08");
    expect(calendario.semanas).toHaveLength(3);
    expect(calendario.semanas.flatMap(({ dias }) => dias.map(({ nivel }) => nivel))).toEqual([0, 1, 2, 3, 4]);
  });

  it("marca a primeira coluna de cada mês sem repetir o mês", () => {
    const { semanas } = normalizarCalendario(resposta as Parameters<typeof normalizarCalendario>[0]);
    expect(rotulosDeMes(semanas)).toEqual([{ mes: "jan", coluna: 0 }, { mes: "fev", coluna: 1 }]);
  });
});
