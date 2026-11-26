import { StackTag } from "@/components/StackTag";
import { perfil } from "@/data/perfil";

const canais = [
  { nome: "E-mail", valor: perfil.email, href: `mailto:${perfil.email}` },
  { nome: "WhatsApp", valor: perfil.whatsappExibicao, href: perfil.whatsapp },
  { nome: "LinkedIn", valor: "linkedin.com/in/eduardociudadf", href: perfil.linkedin },
  { nome: "GitHub", valor: "github.com/eduardo-Ciudad", href: perfil.github },
] as const;

export function Contato() {
  return (
    <>
      <section id="contato" className="scroll-mt-24 border-t border-borda bg-creme-claro px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-serif text-[48px] font-medium leading-none tracking-[-0.025em] sm:text-[64px]">Contato</h2>
          <div className="mt-10 grid border-t border-borda lg:grid-cols-3">
            <div className="py-8 lg:pr-8">
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-azul">DISPONIBILIDADE</p>
              <p className="mt-6 text-[15px] leading-7 text-texto-secundario">Vagas Júnior, Estágio ou Pleno. Presencial ou híbrido em São José do Rio Preto, ou remoto.</p>
              <div className="mt-7 flex flex-wrap gap-2">
                <StackTag variante="secundaria">Júnior</StackTag>
                <StackTag variante="secundaria">Estágio</StackTag>
                <StackTag variante="secundaria">Pleno</StackTag>
                <span className="rounded-lg border border-azul/10 bg-azul-icone px-3.5 py-2 font-mono text-[11px] font-medium text-azul sm:text-xs">Rio Preto ou remoto</span>
              </div>
            </div>

            <div className="border-t border-borda py-8 lg:border-l lg:border-t-0 lg:px-8">
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-azul">CANAIS</p>
              <div className="mt-5">
                {canais.map((canal) => (
                  <a key={canal.nome} href={canal.href} className="block border-b border-borda py-4 hover:text-azul">
                    <span className="block text-sm font-medium">{canal.nome}</span>
                    <span className="mt-1 block break-all font-mono text-xs text-texto-meta">{canal.valor} ↗</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="border-t border-borda py-8 lg:border-l lg:border-t-0 lg:pl-8">
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-azul">CURRÍCULO</p>
              <a href="/curriculo-eduardo-ciudad.pdf" download className="mt-5 flex items-center gap-4 rounded-2xl border border-borda bg-white p-5 shadow-discreta hover:border-borda-forte">
                <svg aria-hidden="true" viewBox="0 0 32 32" className="size-9 shrink-0 fill-none stroke-azul" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3h11l6 6v20H8z" /><path d="M19 3v7h6M12 17h9M12 22h7" /></svg>
                <span className="min-w-0"><strong className="block text-sm">Currículo</strong><span className="mt-1 block font-mono text-[11px] text-texto-meta">PDF · 1 página</span></span>
              </a>
              <a href={`mailto:${perfil.email}`} className="mt-4 flex justify-center rounded-full bg-azul px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-azul-hover">Enviar e-mail</a>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-creme-claro px-5 pb-10 sm:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 border-t border-borda pt-7 text-sm text-texto-secundario sm:flex-row sm:items-center sm:justify-between">
          <p>Eduardo Ciudad · São José do Rio Preto, SP</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={perfil.github} className="hover:text-azul">GitHub</a>
            <a href={perfil.linkedin} className="hover:text-azul">LinkedIn</a>
            <a href={perfil.whatsapp} className="hover:text-azul">WhatsApp</a>
            <a href={perfil.ciudadlab} className="hover:text-azul">CiudadLab</a>
          </div>
        </div>
      </footer>
    </>
  );
}
