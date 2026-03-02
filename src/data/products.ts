import type { Product } from "../types";

export const PRODUCTS: Product[] = [
  { id: "cafe-americano", name: "Café Americano", description: "Café espresso con agua caliente", price: 2.5, category: "bebidas-calientes", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop" },
  { id: "cappuccino", name: "Cappuccino", description: "Espresso con leche espumada", price: 3.5, category: "bebidas-calientes", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop" },
  { id: "latte", name: "Latte", description: "Espresso suave con leche vaporizada", price: 3.8, category: "bebidas-calientes", image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&h=300&fit=crop" },
  { id: "te-verde", name: "Té Verde", description: "Té verde japonés aromático", price: 2.8, category: "bebidas-calientes", image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&h=300&fit=crop" },
  { id: "chocolate-caliente", name: "Chocolate Caliente", description: "Chocolate belga artesanal", price: 3.2, category: "bebidas-calientes", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=300&fit=crop" },
  { id: "cafe-frio", name: "Café Frío", description: "Cold brew con hielo", price: 3.5, category: "bebidas-frias", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop" },
  { id: "smoothie-frutas", name: "Smoothie de Frutas", description: "Mezcla de frutas tropicales", price: 4.0, category: "bebidas-frias", image: "https://images.unsplash.com/photo-1505252585461-04db1ebf25ed?w=400&h=300&fit=crop" },
  { id: "limonada", name: "Limonada Natural", description: "Limonada fresca con menta", price: 2.5, category: "bebidas-frias", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop" },
  { id: "frappe-mocha", name: "Frappé Mocha", description: "Mocha helado con crema", price: 4.2, category: "bebidas-frias", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop" },
  { id: "croissant", name: "Croissant", description: "Croissant de mantequilla francés", price: 2.8, category: "postres", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop" },
  { id: "brownie", name: "Brownie", description: "Brownie de chocolate con nueces", price: 3.5, category: "postres", image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&h=300&fit=crop" },
  { id: "cheesecake", name: "Cheesecake", description: "Cheesecake de frutos rojos", price: 4.5, category: "postres", image: "/images/cheesecake-cherry.png" },
  { id: "tarta-manzana", name: "Tarta de Manzana", description: "Tarta casera con canela", price: 3.8, category: "postres", image: "https://images.unsplash.com/photo-1562007908-17c67e878c88?w=400&h=300&fit=crop" },
  { id: "sandwich-club", name: "Sandwich Club", description: "Pollo, tocino, lechuga y tomate", price: 6.5, category: "comidas", image: "/images/sandwich-club.png" },
  { id: "ensalada-cesar", name: "Ensalada César", description: "Lechuga romana, parmesano y aderezo", price: 5.5, category: "comidas", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop" },
  { id: "quiche", name: "Quiche Lorraine", description: "Quiche de jamón y queso", price: 5.8, category: "comidas", image: "/images/quiche.png" },
  { id: "wrap-vegetariano", name: "Wrap Vegetariano", description: "Verduras asadas con hummus", price: 5.2, category: "comidas", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop" },
];

export const CATEGORY_LABELS: Record<string, string> = {
  "bebidas-calientes": "Bebidas Calientes",
  "bebidas-frias": "Bebidas Frías",
  postres: "Postres",
  comidas: "Comidas",
};
