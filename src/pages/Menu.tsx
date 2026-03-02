import { useState, useMemo } from "react";
import type { ProductCategory } from "../types";
import { PRODUCTS, CATEGORY_LABELS } from "../data/products";
import ProductCard from "../components/ProductCard";
import OrderPanel from "../components/OrderPanel";
import CategoryIcon from "../components/CategoryIcons";

const CATEGORIES: ProductCategory[] = [
  "bebidas-calientes",
  "bebidas-frias",
  "postres",
  "comidas",
];

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "">("");

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-cafe-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 p-4 lg:flex-row lg:gap-6 lg:px-8 lg:py-6">
        {/* Columna izquierda: Menú */}
        <main className="min-w-0 flex-1">
          {/* Header con MENÚ DIGITAL */}
          <h1 className="mb-4 font-serif text-xl font-bold text-cafe-800">MENÚ DIGITAL</h1>

          {/* Barra de categorías con iconos - SIEMPRE VISIBLE (sticky) */}
          <div
            className="sticky top-[74px] z-10 -mx-4 mb-4 flex flex-wrap gap-2 border-b border-cafe-300 bg-cafe-100 py-3 lg:-mx-6 lg:px-6"
            role="group"
            aria-label="Filtrar por categoría"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("")}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                selectedCategory === ""
                  ? "bg-cafe-600 text-white"
                  : "bg-cafe-200 text-cafe-800 hover:bg-cafe-300"
              }`}
            >
              Todos
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-cafe-600 text-white"
                    : "bg-cafe-200 text-cafe-800 hover:bg-cafe-300"
                }`}
              >
                <CategoryIcon category={cat} />
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          {/* Grid de 2 columnas */}
          <section
            className="grid grid-cols-2 items-stretch gap-3 lg:gap-4"
            aria-label="Lista de productos"
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        </main>

        {/* Columna derecha: Panel de pedido - fijo */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <OrderPanel />
        </div>
      </div>
    </div>
  );
}
