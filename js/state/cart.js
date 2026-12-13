/**
 * cart.js — מצב העגלה. מקור אמת יחיד, נשמר בדפדפן, ומודיע לרכיבים כשמשהו משתנה.
 * הרכיבים נרשמים עם cart.subscribe(fn) ומתרנדרים מחדש בכל שינוי.
 */
import { CONFIG } from '../config.js';
import { storage } from '../lib/storage.js';

let items = storage.get(CONFIG.KEYS.cart, []); // [{ id, qty }]
let coupon = storage.get(CONFIG.KEYS.coupon, false) === true;
const listeners = new Set();
const KIT_PARTS = ['book', 'emuna', 'cards', 'ring'];

/** שומר ומודיע לכל המנויים */
function commit() {
  storage.set(CONFIG.KEYS.cart, items);
  listeners.forEach((fn) => fn(items));
}

export const cart = {
  get items() { return items; },
  get coupon() { return coupon; },

  /** מפעיל קופון. מחזיר false אם הקוד שגוי */
  applyCoupon(code) {
    if (String(code).trim().toUpperCase() !== CONFIG.COUPON_CODE) return false;
    coupon = true;
    storage.set(CONFIG.KEYS.coupon, true);
    commit();
    return true;
  },

  removeCoupon() {
    coupon = false;
    storage.set(CONFIG.KEYS.coupon, false);
    commit();
  },

  /**
   * מוסיף יחידה אחת של מוצר.
   * שני הספרים + קלפים + טבעת הם בדיוק ערכת האור שבי, ולכן כשהרביעי נוסף הם מוחלפים בערכה.
   * מחזיר true אם הוחלפו בערכה.
   */
  add(id) {
    const line = items.find((i) => i.id === id);
    line ? line.qty++ : items.push({ id, qty: 1 });
    const upgrade = KIT_PARTS.every((p) => items.some((i) => i.id === p));
    if (upgrade) {
      items = items
        .map((i) => (KIT_PARTS.includes(i.id) ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0);
      const kit = items.find((i) => i.id === 'kit');
      kit ? kit.qty++ : items.push({ id: 'kit', qty: 1 });
    }
    commit();
    return upgrade;
  },

  /** משנה כמות (delta של 1 או -1). כמות 0 מסירה את השורה */
  change(id, delta) {
    const line = items.find((i) => i.id === id);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) items = items.filter((i) => i.id !== id);
    commit();
  },

  remove(id) {
    items = items.filter((i) => i.id !== id);
    commit();
  },

  clear() {
    items = [];
    commit();
  },

  has: (id) => items.some((i) => i.id === id),

  /** נרשם לשינויים. מחזיר פונקציה לביטול הרישום */
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};
