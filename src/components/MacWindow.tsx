import type { ReactNode } from "react";

interface MacWindowProps {
  titulo: string;
  variante: "claro" | "grafite";
  children: ReactNode;
  className?: string;
}

export function MacWindow({ titulo, variante, children, className = "" }: MacWindowProps) {
  const tema = variante === "claro"
    ? "border-borda bg-white text-tinta"
    : "border-grafite-barra bg-grafite text-codigo-texto";
  const barra = variante === "claro" ? "bg-barra-janela" : "bg-grafite-barra";

  return (
    <div className={`overflow-hidden rounded-xl border shadow-discreta ${tema} ${className}`}>
      <div className={`relative flex h-11 items-center px-4 ${barra}`}>
        <div className="flex gap-2" aria-hidden="true">
          <span aria-hidden="true" className="size-3 rounded-full bg-mac-vermelho" />
          <span aria-hidden="true" className="size-3 rounded-full bg-mac-amarelo" />
          <span aria-hidden="true" className="size-3 rounded-full bg-mac-verde" />
        </div>
        <p className="pointer-events-none absolute inset-x-16 truncate text-center font-mono text-[11px] text-inherit sm:text-xs">
          {titulo}
        </p>
      </div>
      {children}
    </div>
  );
}
