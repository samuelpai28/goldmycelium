# 🍄 Gold Mycelium - Ecommerce de Hongos

Ecommerce moderno para la venta de hongos medicinales y gourmet, desarrollado con Next.js 14, TypeScript y TailwindCSS.

## 🚀 Características

- **Next.js 14** con App Router
- **TypeScript** para tipado fuerte
- **TailwindCSS** para estilos modernos y responsive
- **Zustand** para gestión de estado del carrito
- **Diseño minimalista** con colores naturales
- **Integración con WhatsApp** para finalizar compras
- **SEO optimizado** con metadata dinámica
- **Código modular y escalable**

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn

## 🛠️ Instalación

1. Clona el repositorio o navega al directorio del proyecto

2. Instala las dependencias:
```bash
npm install
```

3. Crea un archivo `.env.local` en la raíz del proyecto:
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=34612345678
```

   **Nota:** Reemplaza el número con tu número de WhatsApp real. Formato: código de país + número (sin + ni espacios)
   - Ejemplo España: `34612345678`
   - Ejemplo México: `521234567890`

4. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

5. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## 📁 Estructura del Proyecto

```
proyecto_setas/
├── app/                    # App Router de Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   ├── globals.css        # Estilos globales
│   ├── productos/         # Páginas de productos
│   │   ├── page.tsx       # Lista de productos
│   │   └── [slug]/        # Página dinámica de producto
│   └── not-found.tsx      # Página 404
├── components/            # Componentes reutilizables
│   ├── Button.tsx
│   ├── ProductCard.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── CartDrawer.tsx
│   ├── AddToCartButton.tsx
│   └── Notification.tsx
├── data/                  # Datos de productos
│   └── products.ts        # Array de productos (fácilmente editable)
├── lib/                   # Utilidades y lógica
│   ├── store/
│   │   └── cart-store.ts  # Store de Zustand para el carrito
│   └── utils.ts           # Funciones utilitarias
├── types/                 # Tipos TypeScript
│   └── index.ts
└── public/                # Archivos estáticos
```

## 🛍️ Gestión de Productos

Los productos se gestionan fácilmente editando el archivo `data/products.ts`. Cada producto incluye:

- `id`: Identificador único
- `name`: Nombre del producto
- `slug`: URL amigable (usado en la ruta)
- `shortDescription`: Descripción corta
- `fullDescription`: Descripción completa
- `benefits`: Array de beneficios
- `price`: Precio en euros
- `image`: URL de la imagen
- `category`: "medicinal" o "gourmet"

## 🎨 Personalización

### Colores

Los colores se pueden personalizar en `tailwind.config.ts`. El tema incluye:
- `primary`: Verde oscuro (colores principales)
- `earth`: Tonos tierra/beige

### Estilos

Los estilos globales están en `app/globals.css`. Puedes modificar:
- Fuentes
- Colores base
- Utilidades personalizadas

## 📱 Funcionalidades

### Carrito de Compras

- Añadir productos con cantidad
- Eliminar productos
- Modificar cantidades
- Ver total del carrito
- Persistencia durante la sesión

### Finalizar Compra

Al hacer clic en "Finalizar compra", se genera automáticamente un mensaje de WhatsApp con:
- Lista de productos
- Cantidades
- Precios individuales
- Total de la compra

### Filtros

En la página de productos puedes filtrar por:
- Todos los productos
- Medicinales
- Gourmet

## 🔧 Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm start`: Inicia el servidor de producción
- `npm run lint`: Ejecuta el linter

## 🚀 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Añade la variable de entorno `NEXT_PUBLIC_WHATSAPP_NUMBER`
3. Vercel detectará automáticamente Next.js y desplegará

### Otros Proveedores

El proyecto es compatible con cualquier proveedor que soporte Next.js:
- Netlify
- AWS Amplify
- Railway
- etc.

## 🔮 Futuras Mejoras

El proyecto está preparado para:
- Integración con Stripe para pagos online
- Sistema de autenticación de usuarios
- Panel de administración
- Base de datos para productos
- Sistema de reviews/valoraciones

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

Desarrollado con ❤️ usando Next.js y TypeScript
