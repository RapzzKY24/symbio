export function formatPrice(value: number): string {
  return `Rp ${formatNumber(value)}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString("id-ID");
}

export function formatCompact(value: number): string {
  if (value >= 1000) {
    const compact = (value / 1000).toFixed(1).replace(".0", "");
    return `${compact}k`;
  }
  return String(value);
}
