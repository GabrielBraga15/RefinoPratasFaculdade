import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import BookmarkButton from "@/components/BookmarkButton";
import Header from "@/components/Header";
import AddToCartButton from "@/components/BuyButtonCart";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProdutoPage({ params }: Props) {
  const { slug } = await params;

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4">Produto não encontrado</p>
          <Link
            href="/"
            className="inline-block bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-neutral-100 transition-colors"
          >
            Voltar para Home
          </Link>
        </div>
      </div>
    );
  }

  // Busca outros produtos para "Continuar comprando"
  const { data: otherProducts } = await supabase
    .from("products")
    .select("*")
    .eq("active", true)
    .neq("id", product.id)
    .limit(4)
    .order("created_at", { ascending: false });

  // Número do WhatsApp (substitua pelo seu)
  const whatsappNumber = "5534999999999"; // Formato: código do país + DDD + número
  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse no produto: ${product.name} - R$ ${product.price}`
  );

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <Header showBackButton={true} />
      {/* Product Detail */}{" "}
      <div className="px-4 pb-20 ">
        <div className="mx-auto w-full ">
          {/* Product Image - DENTRO DO CARD */}
          <div className="mt-4 mb-6">
            <div className="bg-neutral-900 rounded-3xl overflow-hidden shadow-xl mx-auto max-w-md sm:max-w-lg">
              <div className="relative w-full aspect-square">
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="max-w-6xl text-center mx-auto uppercase">
            <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
            <p className="text-neutral-400 text-sm mb-4 leading-relaxed">
              {product.description}
            </p>
            <p className="text-3xl font-bold text-green-600 mb-6">
              R$ {product.price}
            </p>
            {/* Category Badge */}
            <div className="mb-6">
              <span className="inline-block bg-neutral-900 text-neutral-300 px-4 py-2 rounded-full text-sm">
                {product.category}
              </span>
            </div>
            {/* WhatsApp Button */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-green-600  text-white font-semibold py-4 rounded-xl text-center hover:bg-green-400 transition-colors mb-8"
            >
              Comprar pelo WhatsApp
            </a>
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
      {/* Continue Shopping */}
      {otherProducts && otherProducts.length > 0 && (
        <div className="mt-8 uppercase">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Continuar comprando</h2>
            <Link
              href="/"
              className="text-blue-500 cursor-pointer text-sm font-medium hover:text-blue-400 transition-colors"
            >
              Ver tudo
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {otherProducts.slice(0, 2).map((item) => (
              <div key={item.id} className="group">
                <div className="bg-neutral-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02]">
                  <Link href={`/produto/${item.slug}`} className="block">
                    <div className="relative w-full aspect-square">
                      <Image
                        src={item.image_url}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </Link>
                  <BookmarkButton
                    productId={item.id}
                    className="absolute top-2 right-2 bg-black/60 backdrop-blur-md p-2 rounded-full hover:bg-black/80 transition-all hover:scale-110"
                  />
                  <Link href={`/produto/${item.slug}`}>
                    <div className="p-3">
                      <p className="text-sm font-semibold mb-1 truncate group-hover:text-blue-400 transition-colors">
                        {item.name}
                      </p>
                      <p className="text-base font-bold text-green-600">
                        R$ {item.price}
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
