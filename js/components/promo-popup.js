/**
 * promo-popup.js — חלון קופון שקופץ כשהעגלה עוברת את סף ההנחה (פעם אחת בכל ביקור).
 * הקוד, גובה ההנחה והסף מוגדרים ב-config.js.
 */
import { CONFIG } from '../config.js';
import { $ } from '../lib/dom.js';
import { calcCart } from '../lib/pricing.js';
import { cart } from '../state/cart.js';
import { showToast } from './toast.js';

const SEEN = 'orb_promo10_seen';

/** @param {object[]} products */
export function initPromoPopup(products) {
  const dialog = $('#promo-dialog');
  if (!dialog) return;
  let seen = false;
  try { seen = Boolean(sessionStorage.getItem(SEEN)); } catch { /* דפדפן בלי אחסון */ }

  dialog.addEventListener('click', async (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) return dialog.close();
    if (!e.target.closest('#promo-copy')) return;
    cart.applyCoupon(CONFIG.COUPON_CODE);
    let copied = true;
    try { await navigator.clipboard.writeText(CONFIG.COUPON_CODE); } catch { copied = false; }
    dialog.close();
    showToast(copied ? 'ההנחה הופעלה והקוד הועתק' : `ההנחה הופעלה. הקוד: ${CONFIG.COUPON_CODE}`);
  });

  cart.subscribe(() => {
    if (seen || cart.coupon || !calcCart(cart.items, products).eligible) return;
    seen = true;
    try { sessionStorage.setItem(SEEN, '1'); } catch { /* מציגים פעם אחת בטעינה */ }
    $('#promo-code').textContent = CONFIG.COUPON_CODE;
    // אחרי שאר הפעולות, כדי שהחלון יופיע מעל העגלה אם היא נפתחת עכשיו
    setTimeout(() => dialog.showModal());
  });
}
