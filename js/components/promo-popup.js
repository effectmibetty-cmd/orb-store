/**
 * promo-popup.js — חלון קופון: קופץ בכניסה לאתר, ושוב כשהעגלה עוברת את סף ההנחה
 * והקוד עוד לא הופעל (כל אחד פעם אחת בכל ביקור).
 * הקוד, גובה ההנחה והסף מוגדרים ב-config.js.
 */
import { CONFIG } from '../config.js';
import { $ } from '../lib/dom.js';
import { calcCart } from '../lib/pricing.js';
import { cart } from '../state/cart.js';
import { showToast } from './toast.js';

const SEEN_ENTRY = 'orb_promo10_entry';
const SEEN_CART = 'orb_promo10_seen';

/** true בפעם הראשונה בביקור, ומסמן שכבר הוצג */
function firstTime(key) {
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, '1');
  } catch { /* דפדפן בלי אחסון: מציגים בכל טעינה */ }
  return true;
}

/** @param {object[]} products */
export function initPromoPopup(products) {
  const dialog = $('#promo-dialog');
  if (!dialog) return;
  const show = (title) => {
    $('#promo-title').textContent = title;
    $('#promo-code').textContent = CONFIG.COUPON_CODE;
    dialog.showModal();
  };

  dialog.addEventListener('click', async (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) return dialog.close();
    if (!e.target.closest('#promo-copy')) return;
    cart.applyCoupon(CONFIG.COUPON_CODE);
    let copied = true;
    try { await navigator.clipboard.writeText(CONFIG.COUPON_CODE); } catch { copied = false; }
    dialog.close();
    showToast(copied ? 'הקוד נשמר בעגלה והועתק' : `הקוד נשמר בעגלה: ${CONFIG.COUPON_CODE}`);
  });

  let cartShown = false;
  cart.subscribe(() => {
    if (cartShown || dialog.open || cart.coupon || !calcCart(cart.items, products).eligible) return;
    cartShown = true;
    if (!firstTime(SEEN_CART)) return;
    // אחרי שאר הפעולות, כדי שהחלון יופיע מעל העגלה אם היא נפתחת עכשיו
    setTimeout(() => show('מגיעה לך 10% הנחה!'));
  });

  if (!cart.coupon && firstTime(SEEN_ENTRY)) show('10% הנחה!');
}
