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
      <div className={`grid h-11 grid-cols-[52px_minmax(0,1fr)_52px] items-center gap-x-3 px-4 ${barra}`}>
        <div className="flex gap-2" aria-hidden="true">
          <span aria-hidden="true" className="size-3 rounded-full bg-mac-vermelho" />
          <span aria-hidden="true" className="size-3 rounded-full bg-mac-amarelo" />
          <span aria-hidden="true" className="size-3 rounded-full bg-mac-verde" />
        </div>
        <p title={titulo} className="pointer-events-none min-w-0 truncate text-center font-mono text-[11px] text-inherit sm:text-xs">
          {titulo}
        </p>
        <div aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}
