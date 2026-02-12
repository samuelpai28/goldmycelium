"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice, generateWhatsAppMessage, getWhatsAppUrl } from "@/lib/utils";
import Button from "./Button";

/**
 * Componente CartDrawer - Drawer lateral para el carrito
 */
export default function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const items = useCartStore(state => state.items);
  const removeItem = useCartStore(state => state.removeItem);
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const clearCart = useCartStore(state => state.clearCart);
  const getTotal = useCartStore(state => state.getTotal);

  // Escuchar evento para abrir el carrito
  useEffect(() => {
    const handleOpenCart = () => setIsOpen(true);
    window.addEventListener("openCart", handleOpenCart);
    return () => window.removeEventListener("openCart", handleOpenCart);
  }, []);

  // Cerrar al hacer clic fuera
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleCheckout = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    if (!whatsappNumber) {
      // Si no está configurado, usar un número de ejemplo pero mostrar un mensaje más amigable
      const defaultNumber = "+573006169616"; // Número de ejemplo
      const message = generateWhatsAppMessage(items);
      const url = getWhatsAppUrl(defaultNumber, message);
      window.open(url, "_blank");
      return;
    }

    const message = generateWhatsAppMessage(items);
    const url = getWhatsAppUrl(whatsappNumber, message);
    window.open(url, "_blank");
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Carrito</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Cerrar carrito"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Tu carrito está vacío</p>
              <p className="text-gray-400 text-sm mt-2">
                Añade productos para comenzar
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => {
                const itemId = item.variant 
                  ? `${item.product.id}-${item.variant.id}`
                  : item.product.id;
                const itemImage = item.variant ? item.variant.image : item.product.image;
                const itemPrice = item.variant ? item.variant.price : item.product.price;
                const itemName = item.variant 
                  ? `${item.product.name} - ${item.variant.name}`
                  : item.product.name;

                return (
                  <div key={itemId} className="flex gap-4 border-b pb-4">
                    {/* Imagen */}
                    <div className="relative w-20 h-20 flex-shrink-0">
                      <Image
                        src={itemImage}
                        alt={itemName}
                        fill
                        className="object-contain rounded"
                        sizes="80px"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
                      {item.variant && (
                        <p className="text-xs text-gray-500">{item.variant.name}</p>
                      )}
                      <p className="text-sm text-gray-600">{formatPrice(itemPrice)}</p>

                      {/* Controles de cantidad */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(itemId, item.quantity - 1)}
                          className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100 flex items-center justify-center"
                          aria-label="Reducir cantidad"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(itemId, item.quantity + 1)}
                          className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100 flex items-center justify-center"
                          aria-label="Aumentar cantidad"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeItem(itemId)}
                          className="ml-auto text-red-600 hover:text-red-800 text-sm"
                          aria-label="Eliminar producto"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer con total y botón */}
        {items.length > 0 && (
          <div className="border-t p-6 space-y-4">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Total:</span>
              <span className="text-earth-700">{formatPrice(getTotal())}</span>
            </div>
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleCheckout}
            >
              Finalizar compra por WhatsApp
            </Button>
            <Button
              variant="outline"
              size="md"
              className="w-full"
              onClick={clearCart}
            >
              Vaciar carrito
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
