import Link from "next/link";
import Button from "@/components/Button";

/**
 * Página 404 personalizada
 */
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-earth-700 mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-gray-900 mb-4">
          Página no encontrada
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" size="lg">
              Volver al inicio
            </Button>
          </Link>
          <Link href="/productos">
            <Button variant="outline" size="lg">
              Ver productos
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
