export const isAvailableInStock = (quantity: number): boolean => {
  return quantity > 0;
};

export const getStockBadgeClass = (quantity: number): string => {
  if (quantity <= 0) {
    return 'bg-rose-500/20 border-rose-500/40 text-rose-400';
  }
  if (quantity <= 2) {
    return 'bg-amber-500/20 border-amber-500/40 text-amber-300';
  }
  return 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400';
};
