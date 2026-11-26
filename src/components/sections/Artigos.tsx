import { MacWindow } from "@/components/MacWindow";
import { artigos } from "@/data/artigos";

export function Artigos() {
  const destaques = artigos.filter(({ destaque }) => destaque);
  const demais = artigos.filter(({ destaque }) => !destaque);

  return (
    <section id="artigos" className="scroll-mt-24 border-y border-borda bg-creme-claro px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div>
          <h2 className="font-serif text-[44px] font-medium leading-none tracking-[-0.025em] sm:text-[56px]">Artigos técnicos</h2>
          <p className="mt-5 text-base text-texto-secundario">Publicados no <a href="https://ciudadlab.com.br/blog" className="font-semibold text-azul hover:text-azul-hover">blog da CiudadLab ↗</a>.</p>
        </div>

        <ul aria-label="Artigos em destaque" className="mt-12 grid gap-6 lg:grid-cols-3">
          {destaques.map((artigo) => (
            <li key={artigo.titulo}>
              <a href={artigo.url} className="block h-full transition-transform duration-200 hover:-translate-y-0.5">
                <MacWindow titulo={artigo.projeto} variante="claro" className="h-full rounded-[10px]">
                  <div className="flex min-h-52 flex-col justify-between px-6 py-7">
                    <h3 className="text-[19px] font-semibold leading-7 tracking-[-0.015em]">{artigo.titulo}</h3>
                    <p className="mt-8 font-mono text-xs text-texto-meta">{artigo.data} · {artigo.minutos} min</p>
                  </div>
                </MacWindow>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 border-t border-borda">
          {demais.map((artigo) => (
            <a key={artigo.titulo} href={artigo.url} className="grid gap-3 border-b border-borda py-5 transition-colors hover:text-azul sm:grid-cols-[1fr_auto] sm:items-center">
              <span className="text-[15px] font-medium leading-6">{artigo.titulo}</span>
              <span className="font-mono text-xs text-texto-meta">{artigo.projeto} · {artigo.minutos} min</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
