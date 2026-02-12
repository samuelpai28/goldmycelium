// Tipos para los productos del ecommerce

export type Category = "medicinal" | "gourmet";

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  price: number;
  image: string;
  category: Category;
  variants?: ProductVariant[]; // Variantes opcionales del producto
}

export interface CartItem {
  product: Product;
  variant?: ProductVariant; // Variante seleccionada
  quantity: number;
}

export interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity: number, variant?: ProductVariant) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}
