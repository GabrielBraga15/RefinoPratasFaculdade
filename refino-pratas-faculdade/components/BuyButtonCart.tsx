"use client";

import { useCart } from "@/components/cart/CartContext";
import { Product } from "@/types/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart, items } = useCart();

  const cartItem = items.find((i) => i.id === product.id);
  const reachedLimit = cartItem && cartItem.quantity >= product.stock;
  return (
    <button
      onClick={() => addToCart(product)}
      className="cursor-pointer uppercase block w-full bg-white  text-green-600 font-semibold py-4 rounded-xl text-center hover:bg-neutral-300 transition-colors mb-8"
    >
      {reachedLimit ? "Estoque máximo atingido" : "Adicionar ao carrinho"}
    </button>
  );
}
