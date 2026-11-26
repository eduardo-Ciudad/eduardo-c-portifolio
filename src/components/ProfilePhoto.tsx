"use client";

import Image from "next/image";
import { useState } from "react";

export function ProfilePhoto() {
  const [imagemDisponivel, setImagemDisponivel] = useState(true);

  return (
    <div className="relative grid size-[120px] place-items-center overflow-hidden rounded-full bg-foto-placeholder font-serif text-3xl font-semibold text-tinta shadow-discreta">
      <span aria-hidden={imagemDisponivel}>EC</span>
      {imagemDisponivel && (
        <Image src="/img/foto-perfil-240.webp" alt="Eduardo Ciudad" fill sizes="120px" className="object-cover" onError={() => setImagemDisponivel(false)} />
      )}
    </div>
  );
}
