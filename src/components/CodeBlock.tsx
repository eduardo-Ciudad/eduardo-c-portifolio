import { MacWindow } from "@/components/MacWindow";

export type TipoTokenCodigo = "palavra-chave" | "tipo" | "funcao" | "string" | "comentario" | "texto";

export interface TokenCodigo {
  texto: string;
  tipo?: TipoTokenCodigo;
}

interface CodeBlockProps {
  arquivo: string;
  linhas: TokenCodigo[][];
  className?: string;
}

const cores: Record<TipoTokenCodigo, string> = {
  "palavra-chave": "text-codigo-palavra-chave",
  tipo: "text-codigo-tipo",
  funcao: "text-codigo-funcao",
  string: "text-codigo-string",
  comentario: "text-codigo-comentario",
  texto: "text-codigo-texto",
};

export function CodeBlock({ arquivo, linhas, className }: CodeBlockProps) {
  return (
    <MacWindow titulo={arquivo} variante="grafite" className={className}>
      <pre className="overflow-x-auto px-5 py-6 text-left font-mono text-[12px] leading-6 sm:px-8 sm:py-7 sm:text-[13px]">
        <code>
          {linhas.map((linha, indice) => (
            <span key={indice} className="block min-h-6">
              {linha.map((token, tokenIndice) => (
                <span key={tokenIndice} className={cores[token.tipo ?? "texto"]}>
                  {token.texto}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>
    </MacWindow>
  );
}
