import Link from "next/link";
import Image from "next/image";
import { getFeaturedProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/Button";

/**
 * Página principal del ecommerce
 * Incluye: Hero section, productos destacados y sección informativa
 */
export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-earth-800 to-earth-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Hongos Premium
              <br />
              <span className="text-earth-300">Medicinales y Gourmet</span>
            </h1>
            <p className="text-xl md:text-2xl text-earth-100 mb-8 max-w-3xl mx-auto">
              Descubre la excelencia en hongos cultivados de forma orgánica.
              Beneficios para tu salud y sabor excepcional en tu cocina.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/productos">
                <Button variant="secondary" size="lg">
                  Ver Productos
                </Button>
              </Link>
              <Link href="/productos#medicinal">
                <Button variant="outline" size="lg" className="bg-white/10 border-white text-white hover:bg-white/20">
                  Hongos Medicinales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Productos Destacados
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Selección de nuestros hongos más populares, cultivados con los más altos estándares de calidad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/productos">
              <Button variant="primary" size="lg">
                Ver Todos los Productos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Sección Informativa sobre Beneficios */}
      <section className="py-16 bg-earth-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Imagen */}
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/productos/melenaleon/melenadeleon2.webp"
                alt="Hongos medicinales"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Contenido */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Beneficios de los Hongos
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-earth-600 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Propiedades Medicinales</h3>
                    <p className="text-gray-600">
                      Los hongos medicinales contienen compuestos activos que fortalecen el sistema inmunológico,
                      mejoran la función cognitiva y promueven el bienestar general.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-earth-600 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Valor Nutricional</h3>
                    <p className="text-gray-600">
                      Ricos en proteínas, vitaminas del grupo B, minerales esenciales y antioxidantes naturales.
                      Una excelente adición a cualquier dieta saludable.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-earth-600 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Cultivo Orgánico</h3>
                    <p className="text-gray-600">
                      Todos nuestros hongos son cultivados de forma orgánica y sostenible, sin pesticidas ni químicos,
                      garantizando la máxima pureza y calidad.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-earth-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para comenzar?
          </h2>
          <p className="text-xl text-earth-100 mb-8">
            Explora nuestra selección de hongos premium y descubre sus increíbles beneficios.
          </p>
          <Link href="/productos">
            <Button variant="secondary" size="lg">
              Explorar Productos
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
