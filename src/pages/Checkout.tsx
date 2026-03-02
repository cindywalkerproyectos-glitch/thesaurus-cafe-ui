import { useState } from "react";
import { Link } from "react-router-dom";
import type { PaymentMethod } from "../types";
import { useCartStore } from "../stores/cartStore";
import { useOrderStore } from "../stores/orderStore";
import OrderStatusBadge from "../components/OrderStatusBadge";
import CartItem from "../components/CartItem";

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; icon: string }[] = [
  { id: "tarjeta", label: "Tarjeta", icon: "💳" },
  { id: "qr", label: "Pagar con QR", icon: "📱" },
  { id: "efectivo", label: "Efectivo", icon: "💵" },
];

export default function Checkout() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { createOrder, currentOrder } = useOrderStore();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [tip, setTip] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = getTotalPrice();
  const total = subtotal + tip;

  const handleConfirmOrder = async () => {
    if (items.length === 0 || !paymentMethod) return;
    setIsProcessing(true);

    await new Promise((r) => setTimeout(r, 1500));

    const order = createOrder(items);
    clearCart();
    setOrderPlaced(true);
    setIsProcessing(false);

    setTimeout(() => {
      useOrderStore.getState().updateOrderStatus(order.id, "en-preparacion");
    }, 500);
  };

  if (orderPlaced && currentOrder) {
    return (
      <div className="mx-auto max-w-lg px-6 py-16">
        <div className="rounded-2xl border-2 border-cafe-300 bg-cafe-50 p-8 text-center shadow-lg">
          <div className="mb-4 text-5xl text-emerald-500">✓</div>
          <h2 className="mb-2 font-serif text-2xl font-semibold text-cafe-800">
            ¡Pedido confirmado!
          </h2>
          <p className="mb-4 text-cafe-600">
            Tu pedido ha sido enviado a cocina/barra.
          </p>
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-cafe-500">Pedido</span>
            <span className="font-mono font-semibold text-cafe-800">
              {currentOrder.id}
            </span>
            <OrderStatusBadge status={currentOrder.status} />
          </div>
          <p className="mb-6 text-sm text-cafe-500">
            Te avisaremos cuando esté listo para recoger.
          </p>
          <Link
            to="/menu"
            className="inline-block rounded-lg bg-cafe-600 px-6 py-2 font-medium text-white hover:bg-cafe-700"
          >
            Hacer otro pedido
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="mx-auto max-w-lg px-6 py-16 text-center">
        <p className="mb-4 text-cafe-600">Tu carrito está vacío.</p>
        <Link
          to="/menu"
          className="inline-block rounded-lg bg-cafe-600 px-6 py-2 font-medium text-white hover:bg-cafe-700"
        >
          Ver menú
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cafe-100">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <Link
          to="/menu"
          className="mb-6 inline-flex items-center gap-2 text-cafe-600 hover:text-cafe-800"
        >
          ← Volver al menú
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1fr,380px]">
          {/* Columna izquierda: opciones */}
          <div>
            <h1 className="mb-8 font-serif text-2xl font-semibold text-cafe-800">
              Confirmar pedido
            </h1>

            {/* Propina */}
            <section className="mb-8 rounded-xl border-2 border-cafe-300 bg-cafe-50 p-6 shadow-md">
              <h2 className="mb-3 font-medium text-cafe-800">
                Propina (opcional)
              </h2>
              <div className="flex gap-2">
                {[0, 1, 2, 3].map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setTip(amount)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      tip === amount
                        ? "bg-cafe-600 text-white"
                        : "border-2 border-cafe-300 bg-cafe-50 text-cafe-700 hover:border-cafe-500"
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
            </section>

            {/* Método de pago */}
            <section className="mb-8 rounded-xl border-2 border-cafe-300 bg-cafe-50 p-6 shadow-md">
              <h2 className="mb-3 font-medium text-cafe-800">
                Método de pago
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {PAYMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition-colors ${
                      paymentMethod === opt.id
                        ? "border-cafe-500 bg-cafe-200 text-cafe-800"
                        : "border-2 border-cafe-300 bg-cafe-50 text-cafe-700 hover:border-cafe-400"
                    }`}
                  >
                    <span className="text-2xl">{opt.icon}</span>
                    <span className="text-sm font-medium">{opt.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Confirmar */}
            <button
              type="button"
              onClick={handleConfirmOrder}
              disabled={!paymentMethod || isProcessing}
              className="w-full rounded-xl bg-cafe-600 py-3 font-medium text-white transition-colors hover:bg-cafe-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isProcessing ? "Procesando..." : "Confirmar y pagar"}
            </button>
          </div>

          {/* Columna derecha: Tu Pedido (como en el mockup) */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border-2 border-cafe-300 bg-cafe-50 shadow-lg">
              <header className="border-b-2 border-cafe-300 bg-cafe-200 px-6 py-4">
                <h2 className="font-serif text-xl font-semibold text-cafe-800">
                  Tu Pedido
                </h2>
              </header>
              <div className="max-h-[320px] overflow-y-auto px-6 py-4">
                <ul>
                  {items.map((item) => (
                    <CartItem key={item.product.id} item={item} />
                  ))}
                </ul>
              </div>
              <footer className="border-t-2 border-cafe-300 bg-cafe-100 px-6 py-4">
                <div className="mb-2 flex justify-between text-sm text-cafe-500">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {tip > 0 && (
                  <div className="mb-2 flex justify-between text-sm text-cafe-500">
                    <span>Propina</span>
                    <span>${tip.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-semibold text-cafe-800">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </footer>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
