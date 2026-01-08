"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/components/cart/CartContext";

export default function CartButton() {
  const { totalItems } = useCart();

  return (
    <Link href="/carrinho" className="relative">
      <ShoppingCart className="w-4 h-4 text-white" />

      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2  bg-red-600 text-white text-xs font-bold w-3 h-3 rounded-full flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
