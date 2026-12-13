/**
 * site-chrome.js — פס הכרזה, כותרת עליונה וכותרת תחתונה.
 * נטענים לכל העמודים מרכיב אחד, כדי שלא נשכפל HTML ושינוי יחיל בכל האתר.
 *
 * @param {{ home?: boolean, cart?: boolean }} opts
 *   home: האם זה עמוד הבית (קישורי עוגן יחסיים)
 *   cart: האם להציג כפתור עגלה
 */
import { CONFIG, whatsappUrl } from '../config.js';
import { $ } from '../lib/dom.js';

export function renderChrome({ home = false, cart = false } = {}) {
  const to = (hash) => (home ? hash : `index.html${hash}`);

  $('#site-header').innerHTML = `
    <div class="announce" role="note">משלוח חינם לכל הארץ בהזמנה מעל <strong>${CONFIG.FREE_SHIPPING_FROM} ₪</strong> · משלוח עד הבית תוך ${CONFIG.SHIPPING_DAYS} ימי עסקים</div>
    <div class="site-header">
      <div class="wrap">
        <a class="brand" href="${to('#top')}"><img src="img/logo.jpg" width="125" height="50" alt="מכללת אפקט, המרכז לשיטת ORB, לדף הבית"></a>
        <nav class="site-nav" aria-label="ניווט ראשי">
          <ul>
            <li><a href="${to('#products')}">המוצרים</a></li>
            <li><a href="${to('#draw')}">קבלת מסר אישי</a></li>
            <li><a href="${to('#reviews')}">ממליצות</a></li>
            <li><a href="${to('#about')}">על ${CONFIG.OWNER_NAME}</a></li>
            <li><a href="${to('#faq')}">שאלות</a></li>
          </ul>
        </nav>
        ${cart
          ? `<button type="button" class="cart-btn js-open-cart" aria-label="עגלת קניות, 0 פריטים">
               <span aria-hidden="true">העגלה</span><span class="cart-btn__count" aria-hidden="true">0</span>
             </button>`
          : `<a class="btn btn--ghost" href="index.html#products">חזרה לחנות</a>`}
      </div>
    </div>`;

  $('#site-footer').innerHTML = `
    <div class="wrap">
      <div>
        <a class="brand" href="${to('#top')}"><img src="img/logo.jpg" width="125" height="56" alt="מכללת אפקט"></a>
        <p style="margin-top:1rem">המרכז הרוחני לשיטת ORB<br>${CONFIG.OWNER_NAME}</p>
      </div>
      <div>
        <h2>החנות</h2>
        <ul>
          <li><a href="${to('#products')}">המוצרים</a></li>
          <li><a href="${to('#draw')}">קבלת מסר אישי</a></li>
          <li><a href="${to('#faq')}">שאלות נפוצות</a></li>
        </ul>
      </div>
      <div>
        <h2>מידע משפטי</h2>
        <ul>
          <li><a href="privacy.html">מדיניות פרטיות</a></li>
          <li><a href="terms.html">תקנון ותנאי שימוש</a></li>
          <li><a href="accessibility.html">הצהרת נגישות</a></li>
          <li><button type="button" class="js-cookie-settings">הגדרות קוקיז</button></li>
        </ul>
      </div>
      <div>
        <h2>יצירת קשר</h2>
        <address>
          ${CONFIG.BUSINESS_NAME}<br>ח.פ. ${CONFIG.BUSINESS_ID}<br>${CONFIG.BUSINESS_ADDRESS}<br>
          טלפון (גם בווצאפ): <a href="tel:+${CONFIG.WHATSAPP_NUMBER}" dir="ltr">${CONFIG.PHONE_DISPLAY}</a><br>
          <a href="mailto:${CONFIG.BUSINESS_EMAIL}">${CONFIG.BUSINESS_EMAIL}</a>
        </address>
        <ul style="margin-top:.75rem">
          <li><a href="${CONFIG.INSTAGRAM_URL}" target="_blank" rel="noopener">אינסטגרם<span class="sr-only"> (נפתח בלשונית חדשה)</span></a></li>
          <li><a href="${whatsappUrl()}" target="_blank" rel="noopener">ווצאפ שירות<span class="sr-only"> (נפתח בלשונית חדשה)</span></a></li>
        </ul>
      </div>
      <p class="site-footer__legal">© ${new Date().getFullYear()} ${CONFIG.BUSINESS_NAME}. כל הזכויות שמורות.</p>
    </div>`;
}

/** מעדכן את כפתור העגלה: מספר ותווית לקורא מסך */
export function updateCartButton(count) {
  for (const btn of document.querySelectorAll('.js-open-cart')) {
    const badge = btn.querySelector('.cart-btn__count');
    if (badge) badge.textContent = count;
    btn.setAttribute('aria-label', `עגלת קניות, ${count} פריטים`);
  }
}

/** אנימציית "קפיצה" קצרה לכפתור העגלה כשמוסיפים מוצר */
export function bumpCartButton() {
  for (const btn of document.querySelectorAll('.js-open-cart')) {
    btn.classList.remove('is-bump');
    void btn.offsetWidth;
    btn.classList.add('is-bump');
  }
}
