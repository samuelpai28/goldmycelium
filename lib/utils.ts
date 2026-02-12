// Utilidades generales

/**
 * Formatea un número como precio en pesos colombianos
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
}

/**
 * Genera el mensaje de WhatsApp con los productos del carrito
 */
export function generateWhatsAppMessage(items: Array<{ product: { name: string; price: number }; variant?: { name: string; price: number } | null; quantity: number }>): string {
  let message = "Hola! Me gustaria realizar el siguiente pedido :\n\n";
  
  items.forEach((item, index) => {
    const price = item.variant ? item.variant.price : item.product.price;
    const subtotal = price * item.quantity;
    const itemName = item.variant 
      ? `${item.product.name} - ${item.variant.name}`
      : item.product.name;
    
    message += `${index + 1}. ${itemName}\n`;
    message += `   Cantidad: ${item.quantity}\n`;
    message += `   Precio unitario: ${formatPrice(price)}\n`;
    message += `   Subtotal: ${formatPrice(subtotal)}\n\n`;
  });

  const total = items.reduce((sum, item) => {
    const price = item.variant ? item.variant.price : item.product.price;
    return sum + price * item.quantity;
  }, 0);
  message += ` Total: ${formatPrice(total)}\n\n`;
  message += " Podrias confirmarme la disponibilidad y el metodo de pago? Gracias!";

  return message;
}

/**
 * Genera la URL de WhatsApp con el mensaje codificado
 */
export function getWhatsAppUrl(phoneNumber: string, message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}
