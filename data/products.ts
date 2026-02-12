import { Product } from "@/types";

// Array de productos - Fácilmente editable
export const products: Product[] = [
  {
    id: "1",
    name: "Melena de León",
    slug: "melena-de-leon",
    shortDescription: "Hongo medicinal conocido por sus propiedades neuroregenerativas y cognitivas.",
    fullDescription: "La Melena de León (Hericium erinaceus) es un hongo medicinal excepcional originario de Asia, Europa y América del Norte. Este hongo único, con su apariencia de melena blanca, ha sido utilizado durante siglos en la medicina tradicional china y japonesa. Sus propiedades neuroregenerativas lo convierten en un complemento ideal para la salud cerebral y cognitiva. Además, es rico en polisacáridos beta-glucanos que fortalecen el sistema inmunológico y promueven la salud digestiva. Cultivado de forma orgánica y sostenible, garantizamos la máxima calidad y pureza en cada producto.",
    benefits: [
      "Mejora la función cognitiva y la memoria",
      "Promueve la regeneración de células nerviosas",
      "Fortalece el sistema inmunológico",
      "Ayuda a reducir la ansiedad y el estrés",
      "Mejora la salud digestiva",
      "Rico en antioxidantes naturales"
    ],
    price: 99900,
    image: "/productos/melenaleon/melenadeleon.png",
    category: "medicinal",
    variants: [
      {
        id: "30cap",
        name: "30 Cápsulas",
        price: 49900,
        image: "/productos/melenaleon/melenadeleon30cap.png"
      },
      {
        id: "60cap",
        name: "60 Cápsulas",
        price: 79900,
        image: "/productos/melenaleon/melenadeleon60cap.png"
      },
      {
        id: "90cap",
        name: "90 Cápsulas",
        price: 99900,
        image: "/productos/melenaleon/melenadeleon90cap.png"
      }
    ]
  },
  {
    id: "2",
    name: "Orellanas",
    slug: "orellanas",
    shortDescription: "Hongo gourmet con sabor delicado y textura suave, perfecto para cocinar.",
    fullDescription: "Las Orellanas (Pleurotus ostreatus), también conocidas como setas de ostra, son uno de los hongos gourmet más apreciados en la gastronomía mundial. Su sabor suave y delicado, con notas ligeramente dulces, las convierte en un ingrediente versátil para múltiples preparaciones culinarias. Además de su excelente perfil gastronómico, las orellanas son ricas en proteínas, vitaminas del grupo B y minerales esenciales como el potasio y el fósforo. Su textura carnosa y suave las hace ideales para salteados, guisos, sopas y como sustituto de la carne en platos vegetarianos. Cultivadas en condiciones óptimas para garantizar su frescura y sabor excepcional.",
    benefits: [
      "Sabor delicado y versátil en la cocina",
      "Alto contenido en proteínas vegetales",
      "Rica en vitaminas del grupo B",
      "Baja en calorías y grasas",
      "Textura carnosa ideal para múltiples recetas",
      "Fuente natural de minerales esenciales"
    ],
    price: 75900,
    image: "/productos/orellanas/orellanas.png",
    category: "gourmet"
  },
  {
    id: "3",
    name: "Shiitake",
    slug: "shiitake",
    shortDescription: "Hongo gourmet y medicinal con sabor umami intenso y múltiples beneficios para la salud.",
    fullDescription: "El Shiitake (Lentinula edodes) es uno de los hongos más valorados tanto en la gastronomía como en la medicina tradicional asiática. Originario de Japón, China y Corea, este hongo se caracteriza por su sabor umami intenso y su textura firme y carnosa. En la cocina, el shiitake aporta profundidad y riqueza a los platos, siendo fundamental en la cocina asiática. Desde el punto de vista medicinal, contiene lentinano, un polisacárido con propiedades inmunomoduladoras, y eritadenina, que puede ayudar a mantener niveles saludables de colesterol. Además, es rico en vitamina D, especialmente cuando se expone a la luz solar durante el cultivo.",
    benefits: [
      "Sabor umami intenso y versátil",
      "Fortalece el sistema inmunológico",
      "Ayuda a mantener niveles saludables de colesterol",
      "Rico en vitamina D y minerales",
      "Alto contenido en proteínas y fibra",
      "Propiedades antiinflamatorias naturales"
    ],
    price: 91900,
    image: "/productos/shiitake/shiitake.png",
    category: "gourmet"
  }
];

// Función helper para obtener un producto por slug
export function getProductBySlug(slug: string): Product | undefined {
  return products.find(product => product.slug === slug);
}

// Función helper para obtener productos por categoría
export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return products;
  return products.filter(product => product.category === category);
}

// Función helper para obtener productos destacados
export function getFeaturedProducts(): Product[] {
  return products.slice(0, 3); // Los primeros 3 productos como destacados
}
