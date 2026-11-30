/**
 * dom.js — פונקציות עזר קטנות לעבודה עם ה-DOM ועם טקסט.
 */

/** בוחר אלמנט אחד */
export const $ = (selector, root = document) => root.querySelector(selector);

/** בוחר כמה אלמנטים, כמערך */
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/** מעצב מספר כמחיר בשקלים, למשל ₪399 */
export const money = (n) => '₪' + (Math.round(n * 100) / 100).toLocaleString('he-IL');

/** מנקה טקסט לפני הכנסתו ל-HTML */
export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** מערבב מערך (Fisher-Yates) ומחזיר עותק */
export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** טוען קובץ JSON מהאתר */
export async function loadJson(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`לא ניתן לטעון ${path}`);
  return res.json();
}
