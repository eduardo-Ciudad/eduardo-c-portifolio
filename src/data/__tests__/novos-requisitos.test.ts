import { describe, expect, it } from "vitest";
import { certificacoes } from "@/data/certificacoes";
import { skills } from "@/data/skills";
import { SEGUIDORES_LINKEDIN } from "@/data/numeros";
import { parseDataPtBr } from "@/lib/datas";

describe("novos dados do portfólio", () => {
  it("mantém quatro grupos de hard skills e o grupo de cloud, mensageria e IA", () => {
    expect(skills).toHaveLength(4);
    expect(skills.at(-1)).toMatchObject({ titulo: "Cloud, mensageria e IA", itens: expect.arrayContaining(["AWS · EC2, ECR, RDS", "RabbitMQ", "Spring AI", "Gemini API"]) });
  });

  it("mantém 10 certificações, com 9 emitidas em 2026 e ordenadas por grupo", () => {
    expect(certificacoes).toHaveLength(10);
    expect(certificacoes.filter(({ emissao }) => emissao.endsWith("2026"))).toHaveLength(9);
    for (const area of new Set(certificacoes.map(({ area }) => area))) {
      const datas = certificacoes.filter((certificacao) => certificacao.area === area).map(({ emissao }) => parseDataPtBr(emissao).getTime());
      expect(datas).toEqual([...datas].sort((a, b) => b - a));
    }
  });

  it("centraliza a contagem de seguidores do LinkedIn", () => {
    expect(SEGUIDORES_LINKEDIN).toBe("4.500+");
  });
});
