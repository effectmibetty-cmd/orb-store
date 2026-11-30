/**
 * cart.js — מצב העגלה. מקור אמת יחיד, נשמר בדפדפן, ומודיע לרכיבים כשמשהו משתנה.
 * הרכיבים נרשמים עם cart.subscribe(fn) ומתרנדרים מחדש בכל שינוי.
 */
import { CONFIG } from '../config.js';
import { storage } from '../lib/storage.js';

let items = storage.get(CONFIG.KEYS.cart, []); // [{ id, qty }]
const listeners = new Set();

/** שומר ומודיע לכל המנויים */
function commit() {
  storage.set(CONFIG.KEYS.cart, items);
  listeners.forEach((fn) => fn(items));
}

export const cart = {
  get items() { return items; },

  /** מוסיף יחידה אחת של מוצר */
  add(id) {
    const line = items.find((i) => i.id === id);
    line ? line.qty++ : items.push({ id, qty: 1 });
    commit();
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
