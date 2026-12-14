/**
 * pricing.js — חישוב מחירים, הנחה ומשלוח. פונקציה טהורה (בלי DOM), קלה לבדיקה.
 *
 * כללים:
 *  1. עם קופון, כשהמוצרים (בלי הערכה) עולים מעל COUPON_ABOVE: כולם מקבלים הנחה. הערכה כבר מוזלת.
 *  2. משלוח חינם כשהסכום אחרי הנחות מגיע ל-FREE_SHIPPING_FROM, אחרת SHIPPING_FEE.
 */
import { CONFIG } from '../config.js';

/**
 * @param {{id:string, qty:number}[]} items  פריטי העגלה לפי סדר ההוספה
 * @param {object[]} products               רשימת המוצרים
 * @param {boolean} [coupon]                האם הופעל קופון
 */
export function calcCart(items, products, coupon = false) {
  const found = items
    .map((item) => ({ item, product: products.find((p) => p.id === item.id) }))
    .filter((x) => x.product);

  const eligibleTotal = found
    .filter((x) => !x.product.bundle)
    .reduce((sum, x) => sum + x.product.price * x.item.qty, 0);
  const eligible = eligibleTotal > CONFIG.COUPON_ABOVE;

  const lines = found
    .map(({ item, product }) => {
      const discounted = coupon && eligible && !product.bundle;
      const unit = discounted ? product.price * (1 - CONFIG.COUPON_RATE) : product.price;
      return { product, qty: item.qty, discounted, unit, total: unit * item.qty, full: product.price * item.qty };
    });

  const fullTotal = lines.reduce((sum, l) => sum + l.full, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.total, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const freeShipping = subtotal >= CONFIG.FREE_SHIPPING_FROM;
  const shipping = count === 0 || freeShipping ? 0 : CONFIG.SHIPPING_FEE;

  return {
    lines, count, eligible, eligibleTotal, fullTotal, subtotal, shipping, freeShipping,
    discount: fullTotal - subtotal,
    total: subtotal + shipping,
    remainingForFree: Math.max(0, CONFIG.FREE_SHIPPING_FROM - subtotal),
  };
}
