import React from "react";
import { ArrowLeft } from "lucide-react"; // Sugestão de ícone, ou use um SVG
import Link from "next/link"; // Se estiver usando Next.js
import Image from "next/image";
import iconeRefino from "@/public/iconeRefino.jpeg";
import CartButton from "./CartButton";
export default function Header({ showBackButton = false }) {
  return (
    <header className="sticky items-center justify-center top-0 z-50 bg-black border-b border-neutral-800 px-4 py-7 max-h-16">
      {/* Container com grid ou flex relativo para garantir o alinhamento */}
      <div className=" flex items-center justify-between">
        {/* Lado Esquerdo: Botão de Voltar */}
        <div className="w-10 max-h-14">
          {" "}
          {/* Largura fixa para equilibrar o layout */}
          {showBackButton && (
            <Link
              href="/"
              className="text-neutral-400 hover:text-white transition-colors "
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
          )}
        </div>
        {/* Centro: Logo */}
        <div className="flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
          <span className="text-lg text-white font-semibold">
            Refino Pratas
          </span>
          <Image
            width={30}
            height={30}
            className="rounded-full"
            src={iconeRefino}
            alt={""}
          ></Image>
        </div>
        <CartButton />
      </div>
    </header>
  );
}
