/**
 * page.js — אתחול משותף לעמודים הפנימיים (פרטיות, תקנון, נגישות, 404).
 * וגם לעמוד התודה, כשהאלמנט #order-sum קיים.
 */
import { CONFIG, whatsappUrl } from './config.js';
import { $, money, esc } from './lib/dom.js';
import { storage } from './lib/storage.js';
import { cart } from './state/cart.js';
import { renderChrome } from './components/site-chrome.js';
import { initCookieBanner } from './components/cookie-banner.js';
import { confetti } from './components/confetti.js';

document.documentElement.classList.add('js');
renderChrome({ home: false, cart: false });
initCookieBanner();

// ---- עמוד התודה ----
const sum = $('#order-sum');
if (sum) {
  $('#ig-link').href = CONFIG.INSTAGRAM_URL;
  $('#wa-link').href = whatsappUrl();

  const order = storage.get(CONFIG.KEYS.order);
  if (order) {
    sum.hidden = false;
    sum.innerHTML = `<h2 class="sr-only">סיכום ההזמנה</h2>` +
      order.items.map((i) => `<div><span>${esc(i.name)} × ${i.qty}</span><span>${money(i.total)}</span></div>`).join('') +
      `<div><span>משלוח</span><span>${order.shipping ? money(order.shipping) : 'חינם'}</span></div>
       <div class="is-total"><span>סה״כ</span><span>${money(order.total)}</span></div>`;
  }
  cart.clear();                       // הקנייה הושלמה, מנקים את העגלה
  storage.remove(CONFIG.KEYS.order);  // לא שומרים את הסיכום מעבר לעמוד זה
  setTimeout(confetti, 300);
}
