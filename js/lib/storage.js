/**
 * storage.js — עטיפה בטוחה ל-localStorage.
 * בדפדפן פרטי או חסום האחסון עלול להיכשל, ולכן כל קריאה וכתיבה עטופות ב-try/catch
 * והאתר ממשיך לעבוד גם בלעדיו.
 */
export const storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* מתעלמים */ }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch { /* מתעלמים */ }
  },
};
