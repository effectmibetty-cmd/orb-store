/**
 * checkout.js — המעבר לתשלום ב-Grow.
 *
 * האתר לא אוסף פרטים אישיים ולא מבצע חיוב בעצמו. התשלום, הכתובת והמשלוח
 * מתבצעים בדף הסליקה המאובטח של Grow. כאן רק מחליטים לאן להעביר:
 *  - מוצר אחד, כמות 1: ישר לקישור התשלום של אותו מוצר.
 *  - כמה מוצרים: חלון הוראות עם קוד הקופון, ואז לדף "כל המוצרים".
 */
import { CONFIG } from '../config.js';
import { $, esc } from '../lib/dom.js';
import { storage } from '../lib/storage.js';
import { showToast } from './toast.js';

/** שומר סיכום הזמנה (בלי פרטים אישיים) להצגה בעמוד התודה */
function saveOrderSummary(summary) {
  storage.set(CONFIG.KEYS.order, {
    items: summary.lines.map((l) => ({ name: l.product.name, qty: l.qty, total: l.total })),
    shipping: summary.shipping,
    total: summary.total,
  });
}

/** מעתיק טקסט ללוח. מחזיר true אם הצליח */
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}

/** קישור תשלום ייעודי לצירוף המוצרים שבעגלה, אם קיים וסכומו תואם. אחרת null */
function comboLink(summary) {
  if (summary.lines.some((l) => l.qty !== 1)) return null;
  const key = summary.lines.map((l) => l.product.id).sort().join('+');
  const combo = CONFIG.COMBO_PAY[key];
  return combo && combo.url && combo.total === summary.total ? combo.url : null;
}

export function initCheckout() {
  const dialog = $('#pay-dialog');
  const body = $('#pay-dialog-body');
  let target = CONFIG.ALL_PRODUCTS_PAY;
  let needsCoupon = false;

  dialog.addEventListener('click', async (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) return dialog.close();
    if (e.target.closest('#copy-coupon')) {
      showToast((await copyText(CONFIG.COUPON_CODE)) ? 'הקוד הועתק' : 'סמני והעתיקי את הקוד ידנית');
    }
    if (e.target.closest('#continue-pay')) {
      if (needsCoupon) await copyText(CONFIG.COUPON_CODE);
      window.location.href = target;
    }
  });

  /** נקרא מהעגלה אחרי אישור תנאים */
  return function startCheckout(summary) {
    saveOrderSummary(summary);
    const single = summary.lines.length === 1;

    if (CONFIG.PAYMENT_MODE === 'demo') { window.location.href = 'thanks.html'; return; }
    // צירוף מוצרים שיש לו דף תשלום ייעודי (הסכום כולל הנחה ומשלוח): ישר לתשלום, בלי קופון
    const combo = comboLink(summary);
    if (combo) { window.location.href = combo; return; }
    // Grow לא יכול לחייב משלוח לפי סכום, ולכן בוחרים דף תשלום עם או בלי משלוח לפי סכום ההזמנה
    const free = summary.freeShipping;
    const allPage = free && CONFIG.ALL_PRODUCTS_PAY_FREE ? CONFIG.ALL_PRODUCTS_PAY_FREE : CONFIG.ALL_PRODUCTS_PAY;
    if (single && summary.lines[0].qty === 1) {
      const p = summary.lines[0].product;
      window.location.href = p.bundle && free && CONFIG.KIT_PAY_FREE ? CONFIG.KIT_PAY_FREE : p.pay;
      return;
    }

    needsCoupon = summary.lines.length > 1;
    target = single && !free ? summary.lines[0].product.pay : allPage;

    body.innerHTML = `
      <h2 id="pay-dialog-title">עוד צעד קטן לתשלום</h2>
      <p>בעמוד התשלום המאובטח תבחרי את המוצרים שבעגלה שלך:</p>
      <ul>${summary.lines.map((l) => `<li><strong>${esc(l.product.name)}</strong> × ${l.qty}</li>`).join('')}</ul>
      ${needsCoupon ? `
        <div class="coupon-box">
          הזיני בעמוד התשלום את קוד הקופון, ל־20% הנחה על המוצרים הנוספים:
          <strong dir="auto">${esc(CONFIG.COUPON_CODE)}</strong>
          <button type="button" class="btn btn--ghost" id="copy-coupon">העתקת הקוד</button>
        </div>
        <p>הקוד יועתק אוטומטית כשתלחצי על "המשך לתשלום".</p>` : ''}
      <button type="button" class="btn btn--primary btn--block" id="continue-pay">המשך לתשלום מאובטח</button>`;
    dialog.showModal();
  };
}
