import { describe, expect, it } from "vitest";
import { artigos } from "@/data/artigos";
import { areasCertificacao } from "@/data/areasCertificacao";
import { certificacoes } from "@/data/certificacoes";
import { perfil } from "@/data/perfil";
import { projetos } from "@/data/projetos";
import { parseDataPtBr } from "@/lib/datas";
import type { StatusProjeto } from "@/types/conteudo";

const statusValidos: StatusProjeto[] = ["em-producao", "beta-aberto", "pausado"];

describe("conteúdo do portfólio", () => {
  it("mantém todos os projetos completos e válidos", () => {
    for (const projeto of projetos) {
      expect(projeto.nome).toBeTruthy();
      expect(projeto.descricao).toBeTruthy();
      expect(statusValidos).toContain(projeto.status);
      expect(projeto.stack.length).toBeGreaterThanOrEqual(1);
      expect(Object.values(projeto.links).filter(Boolean).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("mantém os slugs dos projetos únicos", () => {
    const slugs = projetos.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("usa somente os três status de projeto previstos", () => {
    const statusEncontrados = new Set(projetos.map(({ status }) => status));
    expect([...statusEncontrados].sort()).toEqual([...statusValidos].sort());
  });

  it("mantém projeto e duração em todo artigo sem destaque", () => {
    for (const artigo of artigos.filter(({ destaque }) => !destaque)) {
      expect(artigo.projeto).toBeTruthy();
      expect(artigo.minutos).toBeGreaterThan(0);
    }
  });

  it("usa HTTPS em todas as URLs de links, artigos e perfil", () => {
    const urlsProjetos = projetos.flatMap(({ links }) => Object.values(links));
    const urlsArtigos = artigos.map(({ url }) => url);
    const urlsPerfil = [perfil.github, perfil.linkedin, perfil.whatsapp, perfil.ciudadlab];

    for (const url of [...urlsProjetos, ...urlsArtigos, ...urlsPerfil]) {
      expect(url).toMatch(/^https:\/\//);
    }
  });

  it("tem exatamente três artigos em destaque", () => {
    expect(artigos.filter(({ destaque }) => destaque)).toHaveLength(3);
  });

  it("mantém todos os artigos com data no formato D mmm AAAA", () => {
    const formatoData = /^(?:[1-9]|[12]\d|3[01]) (?:jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez) \d{4}$/;

    for (const { data } of artigos) {
      expect(data).toMatch(formatoData);
      expect(() => parseDataPtBr(data)).not.toThrow();
    }
  });

  it("mantém os artigos sem destaque em ordem decrescente de data", () => {
    const timestamps = artigos
      .filter(({ destaque }) => !destaque)
      .map(({ data }) => parseDataPtBr(data).getTime());

    expect(timestamps).toEqual([...timestamps].sort((a, b) => b - a));
  });

  it("mantém as certificações em ordem decrescente de emissão", () => {
    const timestamps = certificacoes.map(({ emissao }) => parseDataPtBr(emissao).getTime());
    const ordemDecrescente = [...timestamps].sort((a, b) => b - a);

    expect(timestamps).toEqual(ordemDecrescente);
  });

  it("mantém áreas válidas e pelo menos uma certificação em cada área", () => {
    const areasValidas = areasCertificacao.map(({ id }) => id);
    for (const certificacao of certificacoes) expect(areasValidas).toContain(certificacao.area);
    for (const area of areasValidas) expect(certificacoes.some((certificacao) => certificacao.area === area)).toBe(true);
  });
});
