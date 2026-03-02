import type { OrderStatus } from "../types";

const STATUS_CONFIG: Record<OrderStatus, { label: string; className: string }> = {
  pendiente: { label: "Pendiente", className: "bg-amber-100 text-amber-800 border-amber-200" },
  "en-preparacion": { label: "En preparación", className: "bg-blue-100 text-blue-800 border-blue-200" },
  listo: { label: "Listo", className: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  entregado: { label: "Entregado", className: "bg-slate-100 text-slate-700 border-slate-200" },
  cancelado: { label: "Cancelado", className: "bg-red-100 text-red-700 border-red-200" },
};

export default function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
}
