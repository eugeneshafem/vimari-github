/** Цена с неразрывными пробелами (не переносится по строкам): formatPrice(12325) → «12 325 грн», formatPrice(1011.5, 2) → «1 011,50 грн» */
export function formatPrice(n: number, digits = 0): string {
  const num = n.toLocaleString('uk-UA', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return `${num.replace(/\s/g, ' ')} грн`;
}
