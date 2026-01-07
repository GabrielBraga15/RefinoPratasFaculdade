import HomeClient from "@/components/HomeClient";
import Header from "@/components/Header";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false });

  const featuredProduct = products?.[0] || null;
  const otherProducts = products?.slice(1) || [];

  const categories = Array.from(new Set(otherProducts.map((p) => p.category)));

  return (
    <main className="min-h-screen bg-black text-white pb-20">
      <Header />

      <HomeClient
        featuredProduct={featuredProduct}
        products={otherProducts}
        categories={categories}
      />
    </main>
  );
}
