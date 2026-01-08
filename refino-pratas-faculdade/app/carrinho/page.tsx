"use client";

import Image from "next/image";

import { useCart } from "@/components/cart/CartContext";
import Header from "@/components/Header";

export default function CarrinhoPage() {
  const { items, removeFromCart, clearCart } = useCart();

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const whatsappMessage = encodeURIComponent(
    items.map((i) => `${i.name} (${i.quantity}x) - R$ ${i.price}`).join("\n") +
      `\n\nTotal: R$ ${total}`
  );

  if (items.length === 0) {
    return (
      <div>
        <Header showBackButton={true} />
        <main className="min-h-screen bg-black text-white flex items-center justify-center">
          <p>Carrinho vazio</p>
        </main>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-4 pb-20">
      <Header showBackButton={true} />
      <h1 className="text-2xl font-bold mb-6">Carrinho</h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 bg-neutral-900 p-4 rounded-2xl"
          >
            <div className="relative w-20 h-20 rounded-xl overflow-hidden">
              <Image
                src={item.image_url}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex-1">
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-neutral-400">
                {item.quantity}x • R$ {item.price}
              </p>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 text-sm"
            >
              Remover
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <p className="text-xl font-bold mb-4">Total: R$ {total}</p>

        <a
          href={`https://wa.me/5534999999999?text=${whatsappMessage}`}
          target="_blank"
          className="block w-full bg-white text-black py-4 rounded-xl text-center font-semibold"
        >
          Finalizar pedido
        </a>

        <button
          onClick={clearCart}
          className="cursor-pointer w-full mt-4 text-neutral-400 text-sm"
        >
          Limpar carrinho
        </button>
      </div>
    </main>
  );
}
