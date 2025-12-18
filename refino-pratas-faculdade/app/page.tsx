import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import BookmarkButton from "@/components/BookmarkButton";
import Header from "@/components/Header";
export default async function Home() {
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false });

  // Agrupa produtos por categoria
  const categories = Array.from(
    new Set(products?.map((p) => p.category) || [])
  );

  const featuredProduct = products?.[0];
  const otherProducts = products?.slice(1) || [];

  return (
    <main className="min-h-screen bg-black text-white pb-20">
      {/* Header */}
      <Header />

      {/* Categories Filter */}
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
            className="
        snap-start
        px-5 py-2.5
        rounded-full
        whitespace-nowrap
        text-sm font-medium
        bg-white text-black
        flex items-center gap-2
        shrink-0
      "
          >
            Categorias
            <ChevronRight className="w-4 h-4" />
          </button>

          {categories.map((category) => (
            <button
              key={category}
              className="
          snap-start
          px-5 py-2.5
          rounded-full
          whitespace-nowrap
          text-sm font-medium
          bg-neutral-900 text-white
          hover:bg-neutral-800
          transition-colors
          shrink-0
        "
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {featuredProduct && (
        <div
          className="px-4  mb-8 rounded-2xl overflow-hidden  shadow-lg
          hover:shadow-2xl transition-all hover:scale-[1.02]"
        >
          {" "}
          <Link
            href={`/produto/${featuredProduct.slug}`}
            className="
              relative block
              w-full
              aspect-video
              sm:aspect-21/9
              max-w-7xl
              max-h-130
              mx-auto
              rounded-3xl
              overflow-hidden
              shadow-xl
            "
          >
            <Image
              src={featuredProduct.image_url}
              alt={featuredProduct.name}
              fill
              className="object-cover"
              priority
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

            <BookmarkButton
              productId={featuredProduct.id}
              className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md p-2.5 rounded-full"
            />

            <div className="absolute bottom-0 left-0 right-0 z-10 p-4 sm:p-6">
              <h2 className="text-xl px-2 sm:px-0 py-2 sm:py-0 uppercase sm:text-2xl font-bold mb-1">
                {featuredProduct.name}
              </h2>

              <span className="inline-flex  items-center justify-center bg-white text-black px-6 py-2.5 rounded-full text-sm font-semibold">
                Ver produto
              </span>
            </div>
          </Link>
        </div>
      )}

      {/* Continue Shopping Section */}
      <div className="px-4 ">
        <div className="flex justify-between  items-center mb-4">
          <h2 className="text-xl font-bold ">Continuar comprando</h2>
          <button className="text-blue-500  text-sm font-medium hover:text-blue-400 transition-colors">
            Ver tudo
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {otherProducts.map((product) => (
            <div key={product.id} className="group">
              <div className="relative rounded-2xl overflow-hidden bg-neutral-900 shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02]">
                <Link href={`/produto/${product.slug}`}>
                  <div className="relative w-full aspect-square">
                    <Image
                      src={product.image_url}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </Link>

                <BookmarkButton
                  productId={product.id}
                  className="absolute top-2 right-2 bg-black/60 backdrop-blur-md p-2 rounded-full hover:bg-black/80 transition-all hover:scale-110"
                />

                <Link href={`/produto/${product.slug}`} className="block">
                  <div className="p-3">
                    <p className="text-sm font-semibold mb-1 truncate group-hover:text-blue-400 transition-colors">
                      {product.name}
                    </p>
                    <p className="text-base font-bold text-green-600">
                      R$ {product.price}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
