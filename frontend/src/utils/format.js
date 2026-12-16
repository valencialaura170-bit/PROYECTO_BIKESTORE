export const money = (n) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Number(n) || 0);

export const specs = (text) =>
  (text || '')
    .split(/\.\s+|\.$/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);
