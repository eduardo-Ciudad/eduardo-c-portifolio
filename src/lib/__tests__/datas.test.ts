import { describe, expect, it } from "vitest";
import { parseDataPtBr } from "@/lib/datas";

describe("parseDataPtBr", () => {
  it("converte mês e data completa em português", () => {
    expect(parseDataPtBr("nov 2026").toISOString()).toBe("2026-11-01T00:00:00.000Z");
    expect(parseDataPtBr("4 nov 2026").toISOString()).toBe("2026-11-04T00:00:00.000Z");
  });

  it("lança erro para mês inválido", () => {
    expect(() => parseDataPtBr("4 abc 2026")).toThrow("Mês inválido: abc");
  });
});
