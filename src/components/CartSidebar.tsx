import { Link } from "react-router-dom";
import { useCartStore } from "../stores/cartStore";
import CartItem from "./CartItem";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { items, getTotalPrice } = useCartStore();
  const total = getTotalPrice();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col overflow-y-auto border-l-2 border-cafe-300 bg-cafe-50 shadow-2xl"
        role="dialog"
        aria-label="Carrito de compras"
      >
        <header className="flex shrink-0 items-center justify-between border-b-2 border-cafe-300 bg-cafe-200 px-6 py-4">
          <h2 className="font-serif text-xl font-bold text-cafe-800">Tu Pedido</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-cafe-600 transition-colors hover:bg-cafe-100 hover:text-cafe-800"
            aria-label="Cerrar carrito"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="py-8 text-center text-cafe-500">
              El carrito está vacío. Explora nuestro menú.
            </p>
          ) : (
            <ul>
              {items.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
            </ul>
          )}

          <div className="mt-4 space-y-1 border-t border-cafe-300 pt-4">
            <div className="flex justify-between text-sm text-cafe-600">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-cafe-800">
              <span>TOTAL</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <footer className="border-t-2 border-cafe-300 bg-cafe-100 px-6 py-4">
          {items.length > 0 ? (
            <Link
              to="/checkout"
              onClick={onClose}
              className="block w-full rounded-lg bg-cafe-600 py-3 text-center font-medium text-white transition-colors hover:bg-cafe-700"
            >
              Ir a finalizar pedido
            </Link>
          ) : (
            <span className="block w-full rounded-lg bg-cafe-200 py-3 text-center font-medium text-cafe-500">
              Ir a finalizar pedido
            </span>
          )}
        </footer>
      </aside>
    </>
  );
}
