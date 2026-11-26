import { MobileMenu } from "@/components/MobileMenu";

const links = [
  ["Sobre", "#sobre"],
  ["Projetos", "#projetos"],
  ["Artigos", "#artigos"],
  ["Certificações", "#certificacoes"],
  ["Contato", "#contato"],
] as const;

export function Navbar() {
  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-[1280px] px-5 sm:px-10">
      <nav className="flex min-h-16 items-center justify-between rounded-full border border-white/70 bg-creme-claro/72 px-5 shadow-discreta backdrop-blur-[22px] backdrop-saturate-150 sm:px-6">
        <a href="#" className="font-serif text-xl font-semibold tracking-[-0.02em] sm:text-2xl">Eduardo Ciudad</a>
        <div className="hidden items-center gap-6 lg:flex">
          {links.map(([rotulo, destino]) => (
            <a key={destino} href={destino} className="text-sm text-texto-secundario transition-colors hover:text-azul">{rotulo}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a href="/curriculo-eduardo-ciudad.pdf" download className="hidden rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-85 sm:inline-flex">Baixar currículo</a>
          <MobileMenu links={links} />
        </div>
      </nav>
    </header>
  );
}
