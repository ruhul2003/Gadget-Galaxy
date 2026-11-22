export const ORDER_STATUS_MAP: Record<string, { label: string; color: string }> = {
  PLACED: { label: 'Order Placed', color: 'text-blue-500' },
  CONFIRMED: { label: 'Confirmed', color: 'text-indigo-500' },
  PROCESSING: { label: 'Processing', color: 'text-amber-500' },
  SHIPPED: { label: 'Shipped', color: 'text-purple-500' },
  OUT_FOR_DELIVERY: { label: 'Out for Delivery', color: 'text-cyan-500' },
  DELIVERED: { label: 'Delivered', color: 'text-emerald-500' },
  CANCELLED: { label: 'Cancelled', color: 'text-rose-500' },
};