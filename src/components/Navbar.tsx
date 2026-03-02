import { Link } from "react-router-dom";
import { useState } from "react";
import { useCartStore } from "../stores/cartStore";
import CartSidebar from "./CartSidebar";

export default function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <>
      <nav className="sticky top-0 z-20 flex items-center justify-between border-b-2 border-cafe-300 bg-cafe-200 px-6 py-4 shadow-md">
        <Link to="/" className="font-serif text-xl font-bold text-cafe-800">
          Thesaurus Café
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-cafe-700 transition-colors hover:text-cafe-900"
          >
            Inicio
          </Link>
          <Link
            to="/menu"
            className="text-cafe-700 transition-colors hover:text-cafe-900"
          >
            Menú
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 rounded-lg border border-cafe-400 bg-cafe-300 px-3 py-2 text-cafe-800 transition-colors hover:bg-cafe-400 hover:border-cafe-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            Carrito
            {totalItems > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-cafe-600 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
