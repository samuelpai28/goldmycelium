"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/lib/store/cart-store";

/**
 * Componente Navbar con navegación y carrito
 */
export default function Navbar() {
  const itemCount = useCartStore(state => state.getItemCount());
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 sm:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
            <Image
              src="/media/logos/logoleon.png"
              alt="Gold Mycelium Logo"
              width={60}
              height={60}
              className="object-contain sm:w-[80px] sm:h-[80px] md:w-[100px] md:h-[100px]"
              priority
            />
            <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-earth-700">
              GOLD MYCELIUM
            </span>
          </Link>

          {/* Navegación Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-earth-700 transition-colors font-medium"
            >
              Inicio
            </Link>
            <Link
              href="/productos"
              className="text-gray-700 hover:text-earth-700 transition-colors font-medium"
            >
              Productos
            </Link>
          </div>

          {/* Botones: Carrito y Menú móvil */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Botón del carrito */}
            <button
              onClick={() => {
                const event = new CustomEvent("openCart");
                window.dispatchEvent(event);
              }}
              className="relative p-2 text-gray-700 hover:text-earth-700 transition-colors"
              aria-label="Abrir carrito"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-earth-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Botón menú móvil */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-earth-700 transition-colors"
              aria-label="Abrir menú"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-3">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-2 text-gray-700 hover:text-earth-700 hover:bg-earth-50 transition-colors font-medium rounded-lg"
              >
                Inicio
              </Link>
              <Link
                href="/productos"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-2 text-gray-700 hover:text-earth-700 hover:bg-earth-50 transition-colors font-medium rounded-lg"
              >
                Productos
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
