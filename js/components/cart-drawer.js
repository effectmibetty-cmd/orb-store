/**
 * cart-drawer.js — מגירת העגלה: שורות מוצר, כמויות, פס משלוח חינם,
 * הצעת ההנחה של 20% (מוצגת רק כאן), סיכום ואישור תנאים לפני תשלום.
 */
import { CONFIG } from '../config.js';
import { $, esc, money } from '../lib/dom.js';
import { calcCart } from '../lib/pricing.js';
import { cart } from '../state/cart.js';
import { confetti } from './confetti.js';
import { showToast } from './toast.js';
import { bumpCartButton, updateCartButton } from './site-chrome.js';

/**
 * @param {object[]} products
 * @param {(summary:object)=>void} onCheckout  נקרא כשלוחצים "להמשך לתשלום" עם תנאים מאושרים
 */
export function initCartDrawer(products, onCheckout) {
  const dialog = $('#cart-dialog');
  const body = $('#cart-body');
  const foot = $('#cart-foot');
  let wasFree = false;
  let prevCount = cart.items.reduce((s, i) => s + i.qty, 0);

  /** מצייר את תוכן העגלה לפי המצב הנוכחי */
  function render() {
    const termsWasChecked = Boolean($('#terms-ok')?.checked); // לשמור סימון בין רינדורים
    const c = calcCart(cart.items, products);
    updateCartButton(c.count);

    if (!c.count) {
      body.innerHTML = `
        <div class="cart-empty">
          <h3>העגלה שלך ריקה</h3>
          <p>בחרי מוצר ראשון, ובעגלה נציע לך עוד מוצרים בהנחה.</p>
          <button type="button" class="btn btn--primary" data-close>לבחירת מוצר</button>
        </div>`;
      foot.hidden = true;
      return c;
    }
    foot.hidden = false;

    const pct = Math.min(100, (c.subtotal / CONFIG.FREE_SHIPPING_FROM) * 100);
    const progress = `
      <div class="ship-progress ${c.freeShipping ? 'is-done' : ''}">
        ${c.freeShipping ? 'המשלוח אליך חינם!' : `חסרים עוד ${money(c.remainingForFree)} למשלוח חינם`}
        <div class="ship-progress__bar" role="presentation"><span style="width:${pct}%"></span></div>
      </div>`;

    const lines = c.lines.map((l) => `
      <li class="cart-line">
        <img src="${l.product.image}" alt="" width="68" height="68">
        <div>
          <span class="cart-line__name">${esc(l.product.name)}</span>
          <span class="cart-line__price">${money(l.unit)}${l.discounted ? `<s>${money(l.product.price)}</s>` : ''}</span>
          ${l.discounted ? `<span class="cart-line__disc"> הנחה 20%</span>` : ''}
          <div class="qty">
            <button type="button" data-qty="-1" data-id="${l.product.id}" aria-label="הפחתת כמות של ${esc(l.product.name)}">−</button>
            <output aria-label="כמות">${l.qty}</output>
            <button type="button" data-qty="1" data-id="${l.product.id}" aria-label="הוספת יחידה של ${esc(l.product.name)}">+</button>
          </div>
        </div>
        <button type="button" class="cart-line__remove" data-remove="${l.product.id}" aria-label="הסרת ${esc(l.product.name)} מהעגלה">✕</button>
      </li>`).join('');

    // הצעת ההנחה: רק מוצרים שעוד לא בעגלה, ולא הערכה (כבר מוזלת)
    const offers = products.filter((p) => !p.bundle && !cart.has(p.id));
    const upsell = offers.length ? `
      <section class="upsell" aria-labelledby="upsell-title">
        <h3 id="upsell-title">הנחה של 20% על מוצר נוסף</h3>
        <p>בגלל שכבר בחרת מוצר מאיתנו, שאר המוצרים ב־20% הנחה:</p>
        <ul>${offers.map((p) => `
          <li>
            <img src="${p.image}" alt="" width="52" height="52">
            <div><strong>${esc(p.name)}</strong>
              <div class="price">${money(p.price * (1 - CONFIG.UPSELL_DISCOUNT))}<s>${money(p.price)}</s></div></div>
            <button type="button" data-offer="${p.id}" aria-label="הוספת ${esc(p.name)} בהנחה">הוסיפי</button>
          </li>`).join('')}
        </ul>
      </section>` : '';

    body.innerHTML = `${progress}<ul class="cart-lines">${lines}</ul>${upsell}`;

    foot.innerHTML = `
      <div class="totals">
        <div><span>סכום ביניים</span><span>${money(c.fullTotal)}</span></div>
        ${c.discount ? `<div class="is-save"><span>הנחת מוצרים נוספים</span><span>−${money(c.discount)}</span></div>` : ''}
        <div><span>משלוח</span><span>${c.freeShipping ? 'חינם' : money(c.shipping)}</span></div>
        <div class="is-total"><span>סה״כ לתשלום</span><span>${money(c.total)}</span></div>
      </div>
      <p class="drawer__note">משלוח חינם לכל הארץ מעל ${CONFIG.FREE_SHIPPING_FROM} ₪. מתחת לסכום זה: משלוח עם שליח עד הבית (עד ${CONFIG.SHIPPING_DAYS} ימי עסקים) ב־${CONFIG.SHIPPING_FEE} ₪.</p>
      <label class="consent"><input type="checkbox" id="terms-ok" aria-describedby="terms-error">
        <span>קראתי ואני מסכימה ל<a href="terms.html" target="_blank" rel="noopener">תקנון ותנאי השימוש</a> ול<a href="privacy.html" target="_blank" rel="noopener">מדיניות הפרטיות</a>, כולל כך שאין החלפת מוצרים במידה והאריזה נפתחה.</span></label>
      <p class="field-error" id="terms-error" hidden>כדי להמשיך לתשלום יש לאשר את התנאים.</p>
      <button type="button" class="btn btn--primary btn--block" id="go-pay">להמשך לתשלום מאובטח</button>`;

    $('#terms-ok').checked = termsWasChecked;

    // חגיגה פעם אחת כשעוברים את סף המשלוח החינם
    if (c.freeShipping && !wasFree && c.count > prevCount) confetti();
    wasFree = c.freeShipping;
    return c;
  }

  // ---- אירועים (delegation: מאזין אחד לכל העגלה) ----
  dialog.addEventListener('click', (e) => {
    const t = e.target;
    if (t === dialog || t.closest('[data-close]')) return dialog.close();
    const qty = t.closest('[data-qty]');
    if (qty) return cart.change(qty.dataset.id, Number(qty.dataset.qty));
    const rm = t.closest('[data-remove]');
    if (rm) return cart.remove(rm.dataset.remove);
    const offer = t.closest('[data-offer]');
    if (offer) { cart.add(offer.dataset.offer); return showToast('נוסף לעגלה בהנחה'); }
    if (t.closest('#go-pay')) {
      const ok = $('#terms-ok');
      const err = $('#terms-error');
      if (!ok.checked) { err.hidden = false; ok.focus(); return; }
      err.hidden = true;
      dialog.close();
      onCheckout(calcCart(cart.items, products));
    }
  });
  dialog.addEventListener('change', (e) => { if (e.target.id === 'terms-ok') $('#terms-error').hidden = true; });

  cart.subscribe(() => { render(); prevCount = cart.items.reduce((s, i) => s + i.qty, 0); });
  render();

  return {
    open: () => dialog.showModal(),
    /** נקרא מ-main.js אחרי הוספת מוצר: אנימציה והודעה */
    notifyAdded(name) { bumpCartButton(); showToast(`${name} נוסף לעגלה`); },
  };
}
