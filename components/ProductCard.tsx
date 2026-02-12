"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import Button from "./Button";

interface ProductCardProps {
  product: Product;
}

/**
 * Componente ProductCard para mostrar productos en grid
 * Muestra imagen, nombre, descripción corta, precio y botón
 * Si tiene variantes, muestra un carrusel automático
 */
export default function ProductCard({ product }: ProductCardProps) {
  // Melena de León usa object-cover para ocupar todo el espacio sin mostrar fondo blanco
  const isMelenaDeLeon = product.slug === "melena-de-leon";
  
  // Si tiene variantes, crear un carrusel automático
  const hasVariants = product.variants && product.variants.length > 0;
  const [currentVariantIndex, setCurrentVariantIndex] = useState(0);
  
  // Obtener la imagen y precio actuales
  const currentImage = hasVariants 
    ? product.variants![currentVariantIndex].image 
    : product.image;
  const currentPrice = hasVariants 
    ? product.variants![currentVariantIndex].price 
    : product.price;

  // Carrusel automático cada 3 segundos si tiene variantes
  useEffect(() => {
    if (!hasVariants) return;

    const interval = setInterval(() => {
      setCurrentVariantIndex((prev) => 
        prev === product.variants!.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [hasVariants, product.variants]);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {/* Imagen del producto con carrusel si tiene variantes */}
      <Link href={`/productos/${product.slug}`} className="relative w-full aspect-[3/4] group">
        <Image
          src={currentImage}
          alt={hasVariants ? `${product.name} - ${product.variants![currentVariantIndex].name}` : product.name}
          fill
          className={`transition-opacity duration-500 ${isMelenaDeLeon ? "object-cover" : "object-contain"}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Indicadores del carrusel si tiene variantes */}
        {hasVariants && product.variants!.length > 1 && (
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            {product.variants!.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentVariantIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentVariantIndex 
                    ? "bg-earth-700 w-6" 
                    : "bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Ver variante ${index + 1}`}
              />
            ))}
          </div>
        )}
      </Link>

      {/* Contenido */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Categoría */}
        <span className="text-xs font-semibold text-earth-600 uppercase tracking-wide mb-2">
          {product.category === "medicinal" ? "Medicinal" : "Gourmet"}
        </span>

        {/* Nombre */}
        <Link href={`/productos/${product.slug}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-earth-700 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Descripción corta */}
        <p className="text-gray-600 text-sm mb-4 flex-grow">
          {product.shortDescription}
        </p>

        {/* Precio y botón */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-earth-700">
              {formatPrice(currentPrice)}
            </span>
            {hasVariants && (
              <span className="text-xs text-gray-500 mt-1">
                {product.variants![currentVariantIndex].name}
              </span>
            )}
          </div>
          <Link href={`/productos/${product.slug}`}>
            <Button size="sm" variant="primary">
              Ver más
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
