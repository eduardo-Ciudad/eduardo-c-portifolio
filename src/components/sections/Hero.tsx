import { CodeBlock, type TokenCodigo } from "@/components/CodeBlock";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { StackTag } from "@/components/StackTag";
import { perfil } from "@/data/perfil";

const linhasCodigo: TokenCodigo[][] = [
  [
    { texto: "public ", tipo: "palavra-chave" },
    { texto: "class ", tipo: "palavra-chave" },
    { texto: "CorrigirRedacaoService ", tipo: "tipo" },
    { texto: "{" },
  ],
  [
    { texto: "  private final ", tipo: "palavra-chave" },
    { texto: "CorretorIaPort ", tipo: "tipo" },
    { texto: "corretor;" },
  ],
  [
    { texto: "  private final ", tipo: "palavra-chave" },
    { texto: "MatrizInep ", tipo: "tipo" },
    { texto: "matriz;" },
  ],
  [],
  [
    { texto: "  public ", tipo: "palavra-chave" },
    { texto: "Nota ", tipo: "tipo" },
    { texto: "corrigir", tipo: "funcao" },
    { texto: "(" },
    { texto: "Redacao ", tipo: "tipo" },
    { texto: "redacao) {" },
  ],
  [{ texto: "    // nota final calculada pela matriz do INEP", tipo: "comentario" }],
  [
    { texto: "    var ", tipo: "palavra-chave" },
    { texto: "sugestao = corretor." },
    { texto: "avaliar", tipo: "funcao" },
    { texto: "(redacao);" },
  ],
  [
    { texto: "    return ", tipo: "palavra-chave" },
    { texto: "matriz." },
    { texto: "ajustar", tipo: "funcao" },
    { texto: "(sugestao);" },
  ],
  [{ texto: "  }" }],
  [{ texto: "}" }],
];

export function Hero() {
  return (
    <section className="px-5 pb-24 pt-20 sm:px-10 sm:pb-32 sm:pt-28">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center text-center">
        <ProfilePhoto />
        <p className="mt-6 font-mono text-xs text-texto-meta sm:text-sm">
          {perfil.nome} · {perfil.cidade}
        </p>
        <h1 className="mt-5 max-w-5xl font-serif text-[52px] font-medium leading-[0.98] tracking-[-0.035em] sm:text-[76px]">
          Desenvolvedor Backend Java
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-7 text-texto-secundario sm:text-lg">
          Desenvolvo APIs REST com Java, Spring Boot e PostgreSQL. Fundador da CiudadLab.
        </p>

        <div className="mt-8 flex max-w-3xl flex-wrap justify-center gap-2.5">
          {(["Java 17", "Spring Boot 3", "PostgreSQL"] as const).map((tag) => (
            <StackTag key={tag} variante="principal">{tag}</StackTag>
          ))}
          {(["Docker", "Flyway", "Spring Security · JWT"] as const).map((tag) => (
            <StackTag key={tag} variante="secundaria">{tag}</StackTag>
          ))}
        </div>

        <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a href="#projetos" className="rounded-full bg-azul px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-azul-hover">Ver projetos</a>
          <a href={perfil.github} className="rounded-full border border-borda-forte bg-transparent px-6 py-3.5 text-sm font-semibold transition-colors hover:border-azul hover:text-azul">GitHub</a>
          <a href={perfil.linkedin} className="rounded-full border border-borda-forte bg-transparent px-6 py-3.5 text-sm font-semibold transition-colors hover:border-azul hover:text-azul">LinkedIn</a>
        </div>

        <CodeBlock arquivo="CorrigirRedacaoService.java" linhas={linhasCodigo} className="mt-16 w-full max-w-[760px]" />
      </div>
    </section>
  );
}
