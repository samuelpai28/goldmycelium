"use client";

import Image from "next/image";
import { Product, ProductVariant } from "@/types";

interface ProductImageSelectorProps {
  product: Product;
  selectedVariant: ProductVariant | null;
}

/**
 * Componente que muestra la imagen del producto y cambia según la variante seleccionada
 */
export default function ProductImageSelector({ product, selectedVariant }: ProductImageSelectorProps) {
  const currentImage = selectedVariant ? selectedVariant.image : product.image;

  return (
    <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-lg bg-white">
      <Image
        src={currentImage}
        alt={selectedVariant ? `${product.name} - ${selectedVariant.name}` : product.name}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
        priority
      />
    </div>
  );
}
