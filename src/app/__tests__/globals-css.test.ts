import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

function removerBlocos(css: string, atRule: string) {
  let resultado = css;
  let inicio = resultado.indexOf(atRule);

  while (inicio >= 0) {
    const abre = resultado.indexOf("{", inicio);
    if (abre < 0) break;
    let nivel = 1;
    let fim = abre + 1;
    while (fim < resultado.length && nivel > 0) {
      if (resultado[fim] === "{") nivel += 1;
      if (resultado[fim] === "}") nivel -= 1;
      fim += 1;
    }
    resultado = `${resultado.slice(0, inicio)}${resultado.slice(fim)}`;
    inicio = resultado.indexOf(atRule);
  }

  return resultado;
}

describe("globals.css", () => {
  it("não declara seletores de elemento fora de @layer", () => {
    const caminho = fileURLToPath(new URL("../globals.css", import.meta.url));
    const css = readFileSync(caminho, "utf8");
    const foraDeLayer = removerBlocos(css, "@layer");
    const seletorElemento = /(?:^|})\s*(?:html|body|a|button|h[1-6]|p)(?:\s|,|\{|:)/gm;

    expect(foraDeLayer).not.toMatch(seletorElemento);
  });
});
