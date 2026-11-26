"use client";

import { useRef } from "react";

interface MobileMenuProps {
  links: ReadonlyArray<readonly [rotulo: string, destino: string]>;
}

export function MobileMenu({ links }: MobileMenuProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const fecharMenu = () => detailsRef.current?.removeAttribute("open");

  return (
    <details ref={detailsRef} className="relative lg:hidden">
      <summary className="flex cursor-pointer list-none items-center rounded-full border border-borda bg-white px-4 py-2.5 text-sm font-medium marker:content-none">Menu</summary>
      <div className="absolute right-0 mt-3 flex w-52 flex-col rounded-2xl border border-borda bg-creme-claro p-2 shadow-discreta">
        {links.map(([rotulo, destino]) => (
          <a key={destino} href={destino} onClick={fecharMenu} className="rounded-xl px-4 py-3 text-sm hover:bg-white hover:text-azul">{rotulo}</a>
        ))}
        <a href="/curriculo-eduardo-ciudad.pdf" download onClick={fecharMenu} className="mt-1 rounded-xl bg-tinta px-4 py-3 text-sm font-medium text-white sm:hidden">Baixar currículo</a>
      </div>
    </details>
  );
}
