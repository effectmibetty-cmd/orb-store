/**
 * promo-popup.js — חלון קופון שקופץ בכניסה לאתר (פעם אחת בכל ביקור).
 * הקוד וגובה ההנחה מוגדרים ב-config.js.
 */
import { CONFIG } from '../config.js';
import { $ } from '../lib/dom.js';
import { cart } from '../state/cart.js';
import { showToast } from './toast.js';

const SEEN = 'orb_promo_seen';

export function initPromoPopup() {
  const dialog = $('#promo-dialog');
  if (!dialog) return;

  dialog.addEventListener('click', async (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) return dialog.close();
    if (!e.target.closest('#promo-copy')) return;
    cart.applyCoupon(CONFIG.COUPON_CODE);
    let copied = true;
    try { await navigator.clipboard.writeText(CONFIG.COUPON_CODE); } catch { copied = false; }
    dialog.close();
    showToast(copied ? 'הקוד הועתק וההנחה מוצגת בעגלה' : `ההנחה מוצגת בעגלה. הקוד: ${CONFIG.COUPON_CODE}`);
  });

  try {
    if (sessionStorage.getItem(SEEN)) return;
    sessionStorage.setItem(SEEN, '1');
  } catch { /* דפדפן בלי אחסון: מציגים בכל טעינה */ }

  $('#promo-code').textContent = CONFIG.COUPON_CODE;
  dialog.showModal();
}
