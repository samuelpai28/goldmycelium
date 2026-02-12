import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getProductBySlug, products } from "@/data/products";
import ProductPageClient from "./ProductPageClient";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

/**
 * Genera metadata dinámica para cada producto
 */
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProductBySlug(params.slug);

  if (!product) {
    return {
      title: "Producto no encontrado",
    };
  }

  return {
    title: `${product.name} - Gold Mycelium`,
    description: product.shortDescription,
  };
}

/**
 * Genera las rutas estáticas para todos los productos
 */
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

/**
 * Página dinámica de producto individual
 */
export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return <ProductPageClient product={product} />;
}
