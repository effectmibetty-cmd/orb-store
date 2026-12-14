/**
 * checkout.js — המעבר לתשלום ב-Grow.
 *
 * האתר לא אוסף פרטים אישיים ולא מבצע חיוב בעצמו. התשלום, הכתובת והמשלוח
 * מתבצעים בדף הסליקה המאובטח של Grow. כאן רק מחליטים לאן להעביר:
 *  - מוצר אחד, כמות 1: לדף התשלום של המוצר. עם קופון מוצג קודם חלון עם הקוד.
 *  - כמה מוצרים, אחד מכל סוג: לקישור של השילוב (CONFIG.COMBO_PAY).
 *  - אחרת: חלון הוראות, ואז לדף "כל המוצרים" (עם או בלי משלוח לפי סכום ההזמנה).
 *  - הערכה משולמת בקישור משלה (שדה pay שלה ב-products.json).
 */
import { CONFIG, whatsappUrl } from '../config.js';
import { cart } from '../state/cart.js';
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

export function initCheckout() {
  const dialog = $('#pay-dialog');
  const body = $('#pay-dialog-body');

  dialog.addEventListener('click', async (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) return dialog.close();
    if (e.target.closest('#copy-coupon') || (body.querySelector('#copy-coupon') && e.target.closest('[data-pay]'))) {
      const ok = await copyText(CONFIG.COUPON_CODE);
      if (e.target.closest('#copy-coupon')) showToast(ok ? 'הקוד הועתק' : 'סמני והעתיקי את הקוד ידנית');
    }
  });

  const payButton = (url, label, newTab) =>
    `<a class="btn btn--primary btn--block" data-pay href="${url}"${newTab ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
  const list = (lines) => `<ul>${lines
    .map((l) => `<li><strong>${esc(l.product.name)}</strong> × ${l.qty}</li>`).join('')}</ul>`;

  /** נקרא מהעגלה אחרי אישור תנאים */
  return function startCheckout(summary) {
    saveOrderSummary(summary);
    if (CONFIG.PAYMENT_MODE === 'demo') { window.location.href = 'thanks.html'; return; }

    const kits = summary.lines.filter((l) => l.product.bundle);
    const others = summary.lines.filter((l) => !l.product.bundle);
    const free = summary.freeShipping;
    const useCoupon = summary.discount > 0;

    const couponBox = `
      <div class="coupon-box">
        הזיני בעמוד התשלום את קוד הקופון:
        <strong dir="ltr">${esc(CONFIG.COUPON_CODE)}</strong>
        <button type="button" class="btn btn--ghost" id="copy-coupon">העתקת הקוד</button>
      </div>`;

    // מוצר אחד: לדף של אותו מוצר. עם קופון עוצרים בחלון קצר כדי שלא תשכח להזין אותו
    const [first] = summary.lines;
    if (summary.lines.length === 1 && first.qty === 1 && first.product.pay) {
      if (!useCoupon) { window.location.href = first.product.pay; return; }
      body.innerHTML = `<h2 id="pay-dialog-title">עוד צעד קטן לתשלום</h2>${couponBox}${
        payButton(first.product.pay, 'המשך לתשלום מאובטח')}`;
      dialog.showModal();
      return;
    }

    // שילוב עם קישור משלו: אין צורך לבחור מוצרים בדף התשלום
    const comboUrl = others.every((l) => l.qty === 1)
      && CONFIG.COMBO_PAY[others.map((l) => l.product.id).sort().join('+')];
    if (!kits.length && comboUrl) {
      if (!useCoupon) { window.location.href = comboUrl; return; }
      body.innerHTML = `<h2 id="pay-dialog-title">עוד צעד קטן לתשלום</h2>${couponBox}${
        payButton(comboUrl, 'המשך לתשלום מאובטח')}`;
      dialog.showModal();
      return;
    }

    // כמה "חלקים" לתשלום: הערכה בדף משלה, ושאר המוצרים בדף נפרד
    const split = kits.length > 0 && others.length > 0;
    let html = `<h2 id="pay-dialog-title">עוד צעד קטן לתשלום</h2>`;
    if (split) html += `<p>הערכה ושאר המוצרים משולמים בשני תשלומים נפרדים.</p>`;
    if (kits.length) {
      const kit = kits[0];
      html += list(kits) + (kit.product.pay
        ? payButton(kit.product.pay, 'תשלום על הערכה', split)
        : `<p>להזמנת הערכה כתבי לנו ונשלח לך קישור תשלום.</p>${payButton(whatsappUrl(), 'הזמנת הערכה בווצאפ', true)}`);
    }
    const othersFree = others.reduce((sum, l) => sum + l.total, 0) >= CONFIG.FREE_SHIPPING_FROM;
    if (split && comboUrl && othersFree) {
      html += list(others) + (useCoupon ? couponBox : '') + payButton(comboUrl, 'תשלום על שאר המוצרים', true);
    } else if (others.length) {
      html += `<p>בעמוד התשלום המאובטח תבחרי את:</p>${list(others)}`;
      if (!free) html += `<p>בשדה "משלוח" בחרי <strong>משלוח עד הבית</strong> (${CONFIG.SHIPPING_FEE} ₪) או איסוף עצמי מראשון לציון (חינם).</p>`;
      if (useCoupon) html += couponBox;
      html += payButton(free ? CONFIG.ALL_PRODUCTS_PAY_FREE : CONFIG.ALL_PRODUCTS_PAY, 'המשך לתשלום מאובטח', split);
    }
    body.innerHTML = html;
    dialog.showModal();
  };
}
