import type { ReactNode } from "react";

interface StackTagProps {
  children: ReactNode;
  variante: "principal" | "secundaria";
}

export function StackTag({ children, variante }: StackTagProps) {
  const estilo = variante === "principal"
    ? "border-tinta bg-tinta text-white"
    : "border-borda bg-white text-tinta";

  return (
    <span className={`rounded-lg border px-3.5 py-2 font-mono text-[11px] font-medium sm:text-xs ${estilo}`}>
      {children}
    </span>
  );
}
