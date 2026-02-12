"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Product, ProductVariant } from "@/types";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils";
import Button from "./Button";

interface AddToCartButtonProps {
  product: Product;
  onVariantChange?: (variant: ProductVariant | null) => void;
}

/**
 * Componente para añadir productos al carrito con selector de cantidad y variantes
 */
export default function AddToCartButton({ product, onVariantChange }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants && product.variants.length > 0 ? product.variants[0] : null
  );
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    if (onVariantChange) {
      onVariantChange(selectedVariant);
    }
  }, [selectedVariant, onVariantChange]);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedVariant || undefined);
    
    // Mostrar notificación visual
    const variantName = selectedVariant ? ` - ${selectedVariant.name}` : "";
    const event = new CustomEvent("showNotification", {
      detail: { message: `${product.name}${variantName} añadido al carrito` }
    });
    window.dispatchEvent(event);

    // Abrir el carrito
    setTimeout(() => {
      const openCartEvent = new CustomEvent("openCart");
      window.dispatchEvent(openCartEvent);
    }, 300);
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    if (newQuantity > 99) return;
    setQuantity(newQuantity);
  };

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentImage = selectedVariant ? selectedVariant.image : product.image;

  return (
    <div className="space-y-4">
      {/* Selector de variantes si existen */}
      {product.variants && product.variants.length > 0 && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700 block">
            Selecciona la presentación:
          </label>
          <div className="grid grid-cols-3 gap-3">
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedVariant(variant)}
                className={`relative border-2 rounded-lg p-2 transition-all ${
                  selectedVariant?.id === variant.id
                    ? "border-earth-700 bg-earth-50"
                    : "border-gray-300 hover:border-earth-500"
                }`}
              >
                <div className="relative h-24 w-full mb-2">
                  <Image
                    src={variant.image}
                    alt={variant.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 33vw, 150px"
                  />
                </div>
                <div className="text-xs font-semibold text-gray-900 mb-1">
                  {variant.name}
                </div>
                <div className="text-sm font-bold text-earth-700">
                  {formatPrice(variant.price)}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Precio actual */}
      <div className="text-2xl font-bold text-earth-700">
        {formatPrice(currentPrice)}
      </div>

      {/* Selector de cantidad */}
      <div className="flex items-center gap-4">
        <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
          Cantidad:
        </label>
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button
            type="button"
            onClick={() => handleQuantityChange(quantity - 1)}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Reducir cantidad"
          >
            -
          </button>
          <input
            type="number"
            id="quantity"
            min="1"
            max="99"
            value={quantity}
            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
            className="w-16 text-center border-0 focus:ring-0 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => handleQuantityChange(quantity + 1)}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Aumentar cantidad"
          >
            +
          </button>
        </div>
      </div>

      {/* Botón añadir al carrito */}
      <Button
        variant="primary"
        size="lg"
        className="w-full"
        onClick={handleAddToCart}
      >
        Añadir al carrito
      </Button>
    </div>
  );
}
