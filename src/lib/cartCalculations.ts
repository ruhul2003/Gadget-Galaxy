export interface CartItem {
  id: string;
  price: number;
  quantity: number;
}

export function computeCartFinancials(items: CartItem[], taxRate = 0.08, freeShippingThreshold = 99) {
  const subtotal = items.reduce(
    (sum, item) => sum + Math.max(0, item.price) * Math.max(0, item.quantity),
    0
  );
  const shipping = subtotal >= freeShippingThreshold || subtotal <= 0 ? 0 : 9.99;
  const estimatedTax = Math.round(subtotal * Math.max(0, taxRate) * 100) / 100;
  const total = Math.round((subtotal + shipping + estimatedTax) * 100) / 100;
  return { subtotal, shipping, estimatedTax, total };
}