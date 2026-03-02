export type ProductCategory =
  | "bebidas-calientes"
  | "bebidas-frias"
  | "postres"
  | "comidas";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type PaymentMethod = "tarjeta" | "qr" | "efectivo";

export type OrderStatus = "pendiente" | "en-preparacion" | "listo" | "entregado" | "cancelado";

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: Date;
}
