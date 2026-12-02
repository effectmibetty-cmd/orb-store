/**
 * pricing.js — חישוב מחירים, הנחה ומשלוח. פונקציה טהורה (בלי DOM), קלה לבדיקה.
 *
 * כללים:
 *  1. המוצר היקר ביותר בעגלה במחיר מלא.
 *  2. כל מוצר נוסף ושונה מקבל 20% הנחה (חוץ מהערכה, שכבר מוזלת).
 *  3. משלוח חינם כשהסכום אחרי הנחות מגיע ל-FREE_SHIPPING_FROM, אחרת SHIPPING_FEE.
 */
import { CONFIG } from '../config.js';

/**
 * @param {{id:string, qty:number}[]} items  פריטי העגלה לפי סדר ההוספה
 * @param {object[]} products               רשימת המוצרים
 */
export function calcCart(items, products) {
  // המוצר היקר ביותר במחיר מלא, כך שסכום ההזמנה קבוע לכל צירוף מוצרים (נדרש לקישורי התשלום)
  const ordered = items
    .map((item) => ({ item, product: products.find((p) => p.id === item.id) }))
    .filter((x) => x.product)
    .sort((a, b) => b.product.price - a.product.price);
  const lines = ordered
    .map(({ item, product }, index) => {
      const discounted = index > 0 && !product.bundle;
      const unit = discounted ? product.price * (1 - CONFIG.UPSELL_DISCOUNT) : product.price;
      return { product, qty: item.qty, discounted, unit, total: unit * item.qty, full: product.price * item.qty };
    })
    .filter(Boolean);

  const fullTotal = lines.reduce((sum, l) => sum + l.full, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.total, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const freeShipping = subtotal >= CONFIG.FREE_SHIPPING_FROM;
  const shipping = count === 0 || freeShipping ? 0 : CONFIG.SHIPPING_FEE;

  return {
    lines, count, fullTotal, subtotal, shipping, freeShipping,
    discount: fullTotal - subtotal,
    total: subtotal + shipping,
    remainingForFree: Math.max(0, CONFIG.FREE_SHIPPING_FROM - subtotal),
  };
}
