"use client";

import { Bookmark } from "lucide-react";
import { useState } from "react";

interface BookmarkButtonProps {
  productId: string;
  className?: string;
}

export default function BookmarkButton({
  productId,
  className = "",
}: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
    // Aqui você pode adicionar lógica para salvar no localStorage ou banco
    console.log(
      `Produto ${productId} ${
        isBookmarked ? "removido dos" : "adicionado aos"
      } favoritos`
    );
  };

  return (
    <button
      onClick={handleClick}
      className={`bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-colors ${className}`}
    >
      <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-white" : ""}`} />
    </button>
  );
}
