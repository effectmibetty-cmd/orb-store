/**
 * main.js — נקודת הכניסה של דף הבית. רק מחבר בין הרכיבים; הלוגיקה נמצאת בהם.
 * סדר: מבנה האתר, טעינת נתונים, אתחול רכיבים, חיבור אירועים.
 */
import { $, loadJson } from './lib/dom.js';
import { cart } from './state/cart.js';
import { renderChrome } from './components/site-chrome.js';
import { renderProductGrid, renderBundle } from './components/product-grid.js';
import { initProductDialog } from './components/product-dialog.js';
import { initCartDrawer } from './components/cart-drawer.js';
import { initCheckout } from './components/checkout.js';
import { initCardDraw } from './components/card-draw.js';
import { initQuiz } from './components/quiz.js';
import { renderReviews } from './components/reviews.js';
import { initCookieBanner } from './components/cookie-banner.js';
import { initReveal } from './components/reveal.js';
import { initPromoPopup } from './components/promo-popup.js';
import { whatsappUrl } from './config.js';

document.documentElement.classList.add('js');
renderChrome({ home: true, cart: true });
initCookieBanner();

try {
  const [products, reviews, sampleCards] = await Promise.all([
    loadJson('data/products.json'),
    loadJson('data/reviews.json'),
    loadJson('data/sample-cards.json'),
  ]);

  // ---- רכיבים ----
  const drawer = initCartDrawer(products, (summary) => startCheckout(summary));
  const startCheckout = initCheckout();
  const openDetails = initProductDialog(products, (id) => addProduct(id));

  /** מוסיף מוצר לעגלה, עם משוב ויזואלי והודעה לקורא מסך */
  function addProduct(id, button) {
    const upgraded = cart.add(id);
    drawer.notifyAdded(upgraded ? 'ערכת האור שבי המלאה (שני הספרים, הקלפים והטבעת, עם קלף תפילה)' : products.find((p) => p.id === id).name);
    if (button) {
      const original = button.innerHTML;
      button.textContent = 'נוסף ✓';
      setTimeout(() => { button.innerHTML = original; }, 1400);
    }
  }
  const handlers = { onAdd: addProduct, onDetails: (id) => openDetails(id) };

  renderProductGrid(products, handlers);
  renderBundle(products.find((p) => p.bundle), handlers);
  initCardDraw(sampleCards, (id) => { addProduct(id); drawer.open(); });
  initQuiz(products, (id) => { addProduct(id); drawer.open(); }, (id) => openDetails(id));
  renderReviews(reviews);
  initPromoPopup(products);

  // ---- כפתורי פתיחת עגלה (בכותרת ובכל מקום אחר) ----
  document.addEventListener('click', (e) => { if (e.target.closest('.js-open-cart')) drawer.open(); });
} catch (err) {
  console.error(err);
  $('#product-grid').innerHTML = `<li>לא הצלחנו לטעון את המוצרים. אפשר לפנות אלינו בווצאפ: <a href="${whatsappUrl()}">שלחי הודעה</a></li>`;
}

// קישורים בתוך העמוד שתלויים בהגדרות
$('#wa-link')?.setAttribute('href', whatsappUrl());
initReveal();
