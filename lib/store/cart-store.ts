import { create } from "zustand";
import { CartStore, CartItem, Product, ProductVariant } from "@/types";

// Store del carrito usando Zustand
export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  // Añadir producto al carrito
  addItem: (product: Product, quantity: number, variant?: ProductVariant) => {
    const items = get().items;
    const itemKey = variant ? `${product.id}-${variant.id}` : product.id;
    const existingItem = items.find(item => {
      if (variant) {
        return item.product.id === product.id && item.variant?.id === variant.id;
      }
      return item.product.id === product.id && !item.variant;
    });

    if (existingItem) {
      // Si el producto con la misma variante ya existe, actualizar la cantidad
      set({
        items: items.map(item => {
          if (variant) {
            return item.product.id === product.id && item.variant?.id === variant.id
              ? { ...item, quantity: item.quantity + quantity }
              : item;
          }
          return item.product.id === product.id && !item.variant
            ? { ...item, quantity: item.quantity + quantity }
            : item;
        })
      });
    } else {
      // Si es un producto nuevo o con variante diferente, añadirlo
      set({
        items: [...items, { product, variant, quantity }]
      });
    }
  },

  // Eliminar producto del carrito
  removeItem: (itemId: string) => {
    set({
      items: get().items.filter((item, index) => {
        const currentItemId = item.variant 
          ? `${item.product.id}-${item.variant.id}`
          : item.product.id;
        return currentItemId !== itemId;
      })
    });
  },

  // Actualizar cantidad de un producto
  updateQuantity: (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeItem(itemId);
      return;
    }

    set({
      items: get().items.map(item => {
        const currentItemId = item.variant 
          ? `${item.product.id}-${item.variant.id}`
          : item.product.id;
        return currentItemId === itemId
          ? { ...item, quantity }
          : item;
      })
    });
  },

  // Vaciar carrito
  clearCart: () => {
    set({ items: [] });
  },

  // Calcular total del carrito
  getTotal: () => {
    return get().items.reduce(
      (total, item) => {
        const price = item.variant ? item.variant.price : item.product.price;
        return total + price * item.quantity;
      },
      0
    );
  },

  // Obtener cantidad total de items
  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  }
}));
