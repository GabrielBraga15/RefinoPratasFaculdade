"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

type Props = {
  categories: string[];
  onSelect: (category: string | null) => void;
};

export default function ButtonsCategory({ categories, onSelect }: Props) {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState<string | null>(null);

  function handleSelect(category: string) {
    const next = active === category ? null : category;
    setActive(next);
    onSelect(next);
  }

  return (
    <div className="px-4 py-4">
      <div
        className="
          flex gap-3
          overflow-x-auto
          snap-x snap-mandatory
          scroll-smooth
          scrollbar-hide
          touch-pan-x
          -mx-2 px-4 mb-4
        "
      >
        <button
          onClick={() => setOpen(!open)}
          className={`
            snap-start
            px-5 py-2.5
            rounded-full
            whitespace-nowrap
            text-sm font-medium
            flex items-center gap-2
            shrink-0
            transition-colors
            ${open ? "bg-white text-black" : "bg-neutral-900 text-white"}
          `}
        >
          Categorias
          <ChevronRight
            className={`w-4 h-4 transition-transform ${
              open ? "rotate-90" : ""
            }`}
          />
        </button>

        <div
          className={`
            flex gap-3
            origin-left
            transition-all duration-300
            ${open ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}
          `}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleSelect(category)}
              className={`
                snap-start
                px-5 py-2.5
                rounded-full
                whitespace-nowrap
                text-sm font-medium
                shrink-0
                transition-colors
                ${
                  active === category
                    ? "bg-white text-black"
                    : "bg-neutral-900 text-white hover:bg-neutral-800"
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
