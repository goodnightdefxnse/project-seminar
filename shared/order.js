export const demoBonusCard = '100000';

/**
 * @param {number} subtotal
 * @param {boolean} bonusApplied
 */
export function orderTotals(subtotal, bonusApplied) {
  const discount = bonusApplied ? Math.round(subtotal * 10) / 100 : 0;
  const tax = 0;
  const shipping = subtotal > 0 ? 290 : 0;
  const total = Math.round((subtotal - discount + tax + shipping) * 100) / 100;
  return { subtotal, discount, tax, shipping, total };
}
