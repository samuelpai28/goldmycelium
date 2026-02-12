"use client";

import { useState } from "react";
import { products } from "@/data/products";
import { Category } from "@/types";
import ProductCard from "@/components/ProductCard";

/**
 * Página de productos con filtros por categoría
 */
export default function ProductosPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const categories: Array<{ value: Category | "all"; label: string }> = [
    { value: "all", label: "Todos" },
    { value: "medicinal", label: "Medicinales" },
    { value: "gourmet", label: "Gourmet" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestros Productos
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre nuestra selección de hongos premium, cultivados con los más altos estándares de calidad.
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                selectedCategory === category.value
                  ? "bg-earth-700 text-white shadow-md"
                  : "bg-white text-gray-700 hover:bg-earth-50 border border-gray-300"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Grid de productos */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No hay productos disponibles en esta categoría.
            </p>
          </div>
        )}

        {/* Información adicional */}
        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            ¿Necesitas ayuda para elegir?
          </h2>
          <p className="text-gray-600 mb-4">
            Si tienes dudas sobre qué producto es el más adecuado para ti, no dudes en contactarnos.
            Estamos aquí para ayudarte a encontrar el hongo perfecto según tus necesidades.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <h3 className="font-semibold text-gray-900 mb-2">Hongos Medicinales</h3>
              <p className="text-sm text-gray-600">
                Ideales para mejorar la salud, fortalecer el sistema inmunológico y promover el bienestar general.
              </p>
            </div>
            <div className="flex-1 min-w-[200px]">
              <h3 className="font-semibold text-gray-900 mb-2">Hongos Gourmet</h3>
              <p className="text-sm text-gray-600">
                Perfectos para la cocina, con sabores excepcionales y texturas únicas que elevan cualquier plato.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
