/**
 * cookie-banner.js — הודעה על אחסון בדפדפן והסכמה.
 *
 * מצב נוכחי: האתר משתמש רק באחסון מקומי הכרחי (העגלה וההעדפה הזו עצמה).
 * אין אנליטיקס, פיקסלים או שירותים חיצוניים, ולכן אין קוקיז שדורשים הסכמה.
 * אם בעתיד יתווספו כלי מעקב, צריך לטעון אותם רק אחרי consent === 'accepted'
 * (בדקי את storage.get(CONFIG.KEYS.consent)) ולהוסיף כפתור "דחייה".
 */
import { CONFIG } from '../config.js';
import { $ } from '../lib/dom.js';
import { storage } from '../lib/storage.js';

export function initCookieBanner() {
  const banner = $('#cookie-banner');
  if (!banner) return;

  if (!storage.get(CONFIG.KEYS.consent)) banner.hidden = false;

  $('#cookie-ok').addEventListener('click', () => {
    storage.set(CONFIG.KEYS.consent, 'accepted');
    banner.hidden = true;
  });

  // כפתור "הגדרות קוקיז" בכותרת התחתונה פותח שוב את ההודעה
  document.addEventListener('click', (e) => {
    if (e.target.closest('.js-cookie-settings')) {
      banner.hidden = false;
      $('#cookie-ok').focus();
    }
  });
}
