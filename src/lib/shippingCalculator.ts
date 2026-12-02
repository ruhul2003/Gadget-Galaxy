export function calculateShippingFee(orderTotal: number, threshold = 99, standardRate = 9.99): number {
  if (orderTotal <= 0) return 0;
  return orderTotal >= threshold ? 0 : standardRate;
}

export function getEstimatedDeliveryDate(shippingType: 'standard' | 'express' = 'standard'): string {
  const now = new Date();
  const addedDays = shippingType === 'express' ? 2 : 5;
  now.setDate(now.getDate() + addedDays);
  return now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}