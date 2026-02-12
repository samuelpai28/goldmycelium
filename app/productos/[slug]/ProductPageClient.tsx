"use client";

import { useState } from "react";
import Link from "next/link";
import { Product, ProductVariant } from "@/types";
import { formatPrice } from "@/lib/utils";
import AddToCartButton from "@/components/AddToCartButton";
import ProductImageSelector from "@/components/ProductImageSelector";

interface ProductPageClientProps {
  product: Product;
}

/**
 * Componente cliente para la página de producto
 */
export default function ProductPageClient({ product }: ProductPageClientProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants && product.variants.length > 0 ? product.variants[0] : null
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center space-x-2 text-gray-600">
            <li>
              <Link href="/" className="hover:text-earth-700">
                Inicio
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/productos" className="hover:text-earth-700">
                Productos
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Imagen del producto - Cambia según la variante seleccionada */}
          <ProductImageSelector 
            product={product} 
            selectedVariant={selectedVariant}
          />

          {/* Información del producto */}
          <div className="bg-white rounded-lg shadow-md p-8">
            {/* Categoría */}
            <span className="inline-block text-xs font-semibold text-earth-600 uppercase tracking-wide mb-4">
              {product.category === "medicinal" ? "Medicinal" : "Gourmet"}
            </span>

            {/* Nombre */}
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            {/* Precio - Solo mostrar si no hay variantes */}
            {(!product.variants || product.variants.length === 0) && (
              <div className="mb-6">
                <span className="text-4xl font-bold text-earth-700">
                  {formatPrice(product.price)}
                </span>
              </div>
            )}

            {/* Descripción corta */}
            <p className="text-lg text-gray-600 mb-6">
              {product.shortDescription}
            </p>

            {/* Botón añadir al carrito */}
            <AddToCartButton 
              product={product} 
              onVariantChange={setSelectedVariant}
            />

            {/* Descripción completa */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Descripción
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {/* Beneficios */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Beneficios
              </h2>
              <ul className="space-y-3">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-earth-600 mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-600">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
