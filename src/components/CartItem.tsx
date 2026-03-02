import type { CartItem as CartItemType } from "../types";
import { useCartStore } from "../stores/cartStore";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();
  const { product, quantity } = item;
  const subtotal = product.price * quantity;

  return (
    <li className="flex items-center justify-between gap-3 border-b border-cafe-200 py-3 last:border-0">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-cafe-800">{product.name}</p>
        <p className="text-sm text-cafe-500">
          ${product.price.toFixed(2)} × {quantity}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center rounded-lg border border-cafe-300 bg-cafe-100">
          <button
            type="button"
            onClick={() => updateQuantity(product.id, quantity - 1)}
            className="px-2 py-1 text-cafe-600 hover:bg-cafe-200 hover:text-cafe-800"
            aria-label="Disminuir"
          >
            −
          </button>
          <span className="min-w-[2ch] px-2 text-center text-sm font-medium text-cafe-800">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(product.id, quantity + 1)}
            className="px-2 py-1 text-cafe-600 hover:bg-cafe-200 hover:text-cafe-800"
            aria-label="Aumentar"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={() => removeItem(product.id)}
          className="rounded p-1 text-cafe-500 hover:bg-red-50 hover:text-red-600"
          aria-label="Eliminar"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            <line x1="10" y1="11" x2="10" y2="17" />
            <line x1="14" y1="11" x2="14" y2="17" />
          </svg>
        </button>
      </div>
      <span className="w-16 text-right text-sm font-medium text-cafe-700">
        ${subtotal.toFixed(2)}
      </span>
    </li>
  );
}
