import type { Product } from "../types";
import { useCartStore } from "../stores/cartStore";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-cafe-300 bg-white shadow-sm transition-all hover:border-cafe-500 hover:shadow-md">
      <div className="aspect-[4/3] shrink-0 overflow-hidden bg-cafe-100">
        <img
          src={product.image ?? "https://picsum.photos/seed/cafe/400/300"}
          alt={product.name}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="min-w-0 flex-1 font-serif text-lg font-semibold text-cafe-800 line-clamp-2">
            {product.name}
          </h3>
          <span className="shrink-0 rounded-md bg-cafe-100 px-2 py-0.5 text-sm font-medium text-cafe-800">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="mb-4 min-h-[2.5rem] text-sm text-cafe-600 line-clamp-2">
          {product.description}
        </p>
        <button
          type="button"
          onClick={() => addItem(product)}
          className="mt-auto w-full shrink-0 rounded-lg bg-cafe-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-cafe-700"
        >
          Agregar
        </button>
      </div>
    </article>
  );
}
