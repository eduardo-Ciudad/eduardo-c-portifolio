import { ProjetoCard } from "@/components/ProjetoCard";
import { projetos } from "@/data/projetos";

export function Projetos() {
  return (
    <section id="projetos" className="scroll-mt-24 px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <h2 className="font-serif text-[44px] font-medium leading-none tracking-[-0.025em] sm:text-[56px]">Projetos</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-texto-secundario">Sistemas de clientes e produtos próprios, com a stack usada em cada um.</p>
        </div>
        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projetos.map((projeto) => <ProjetoCard key={projeto.slug} projeto={projeto} />)}
          <article className="flex min-h-[470px] flex-col justify-between rounded-[18px] border border-dashed border-borda-forte bg-creme-claro p-8 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-tinta/30">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-texto-meta">CiudadLab</span>
            <div>
              <h3 className="font-serif text-[34px] font-semibold leading-none">Todos os projetos</h3>
              <p className="mt-5 max-w-sm text-[15px] leading-6 text-texto-secundario">Sites, landing pages e sistemas na página de projetos da CiudadLab.</p>
              <a href="https://ciudadlab.com.br/projetos" className="mt-7 inline-flex text-sm font-semibold text-azul hover:text-azul-hover">Ver página de projetos ↗</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
