import { useState } from "react";
import { Link } from "react-router-dom";
import type { PaymentMethod } from "../types";
import { useCartStore } from "../stores/cartStore";
import { useOrderStore } from "../stores/orderStore";
import CartItem from "./CartItem";
import OrderStatusBadge from "./OrderStatusBadge";

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string }[] = [
  { id: "tarjeta", label: "Pagar con Tarjeta" },
  { id: "qr", label: "Pagar con QR" },
];

export default function OrderPanel() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { createOrder, currentOrder } = useOrderStore();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [tip, setTip] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = getTotalPrice();
  const tipAmount = parseFloat(tip) || 0;
  const total = subtotal + tipAmount;

  const handleConfirm = async () => {
    if (items.length === 0 || !paymentMethod) return;
    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 1500));
    const order = createOrder(items);
    clearCart();
    setOrderPlaced(true);
    setIsProcessing(false);
    setTimeout(() => useOrderStore.getState().updateOrderStatus(order.id, "en-preparacion"), 500);
  };

  if (orderPlaced && currentOrder) {
    return (
      <aside className="flex w-full flex-shrink-0 flex-col rounded-xl border-2 border-cafe-400 bg-cafe-50 p-5 shadow-lg lg:w-[320px]">
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-cafe-700 px-6 py-1.5">
            <span className="font-serif text-base font-semibold text-white">Thesaurus Café</span>
          </div>
        </div>
        <div className="mb-4 flex flex-wrap items-center justify-center gap-2 rounded-full bg-cafe-200 px-3 py-2">
          <span className="text-sm font-medium text-cafe-800">{currentOrder.id}</span>
          <OrderStatusBadge status={currentOrder.status} />
        </div>
        <div className="mb-4 rounded-lg border border-cafe-300 bg-white p-4 text-center">
          <div className="mb-2 text-2xl text-emerald-600">✓</div>
          <h3 className="font-serif font-semibold text-cafe-800">¡Pedido confirmado!</h3>
        </div>
        <Link to="/menu" className="block w-full rounded-lg bg-cafe-600 py-2.5 text-center text-sm font-medium text-white hover:bg-cafe-700">
          Hacer otro pedido
        </Link>
      </aside>
    );
  }

  return (
    <aside className="flex w-full flex-shrink-0 flex-col rounded-xl border-2 border-cafe-400 bg-cafe-50 p-5 shadow-lg lg:w-[320px]">
      <div className="mb-3 flex justify-center">
        <div className="rounded-full bg-cafe-700 px-6 py-1.5">
          <span className="font-serif text-base font-semibold text-white">Thesaurus Café</span>
        </div>
      </div>

      <h2 className="mb-2 font-serif text-lg font-semibold text-cafe-900">Tu Pedido</h2>
      <div className="mb-3 max-h-[180px] overflow-y-auto rounded-lg border border-cafe-300 bg-white p-2">
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-cafe-500">Agrega productos</p>
        ) : (
          <ul>
            {items.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </ul>
        )}
      </div>

      <div className="mb-3 space-y-1 border-t border-cafe-300 pt-2">
        <div className="flex justify-between text-sm text-cafe-600">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-cafe-900">
          <span>TOTAL</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <h2 className="mb-2 font-serif text-sm font-semibold text-cafe-900">PAGOS ELECTRÓNICOS</h2>
      <div className="mb-3 grid grid-cols-2 gap-2">
        {PAYMENT_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setPaymentMethod(opt.id)}
            className={`rounded-lg px-2 py-2 text-xs font-medium transition-colors ${
              paymentMethod === opt.id ? "bg-cafe-600 text-white" : "bg-cafe-300 text-cafe-800 hover:bg-cafe-400"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className="mb-3 flex justify-center gap-2 text-xs text-cafe-600">
        <span>VISA</span>
        <span>Mastercard</span>
      </div>

      <label className="mb-2 block text-xs font-medium text-cafe-700">Añadir Propina Opcional</label>
      <input
        type="number"
        min="0"
        step="0.5"
        placeholder="0.00"
        value={tip}
        onChange={(e) => setTip(e.target.value)}
        className="mb-3 w-full rounded-lg border-2 border-cafe-300 bg-white px-3 py-1.5 text-sm text-cafe-800"
      />

      <button
        type="button"
        onClick={handleConfirm}
        disabled={items.length === 0 || !paymentMethod || isProcessing}
        className="w-full rounded-lg bg-cafe-700 py-2.5 text-sm font-medium text-white hover:bg-cafe-800 disabled:opacity-50"
      >
        {isProcessing ? "Procesando..." : "Confirmar y pagar"}
      </button>
    </aside>
  );
}
