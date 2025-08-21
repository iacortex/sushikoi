import { useState } from "react";
import { useCategories } from "../hooks/useCategories";
import { useMenu } from "../hooks/useMenu";
import CategorySidebar from "../components/CategorySidebar";
import ProductCard from "../components/ProductCard";

export default function MenuPage() {
  const { categories, loading: loadingCat } = useCategories();
  const [selected, setSelected] = useState<string | null>(null);
  const { products, loading: loadingMenu } = useMenu(selected || undefined);

  return (
    <div className="flex min-h-screen">
      <CategorySidebar
        categories={categories}
        current={selected}
        onSelect={setSelected}
      />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">
          {selected
            ? categories.find((c) => c.slug === selected)?.name
            : "Todos los productos"}
        </h1>
        {loadingCat || loadingMenu ? (
          <p>Cargando...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
