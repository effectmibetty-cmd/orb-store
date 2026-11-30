/**
 * card-draw.js — "משיכת קלף": שלוש חפיסות הפוכות, לחיצה מהפכת קלף עם מסר לדוגמה
 * מתוך קלפי האור שבי, ואז הצעה לרכוש את החפיסה המלאה.
 * נגיש: הכפתורים ממוקדים במקלדת, והקלף שנחשף מוקרא באזור aria-live.
 */
import { $, esc, shuffle } from '../lib/dom.js';

/**
 * @param {{image:string, alt:string, mantra:string}[]} cards  קלפים לדוגמה
 * @param {(id:string)=>void} onBuy
 */
export function initCardDraw(cards, onBuy) {
  const deck = $('#draw-deck');
  const result = $('#draw-result');
  let order = [];

  /** מחלק מחדש את הקלפים בסדר אקראי ומחזיר הכול למצב הפוך */
  function deal() {
    order = shuffle(cards);
    result.hidden = true;
    deck.innerHTML = order.map((card, i) => `
      <li>
        <div class="flip" id="flip-${i}">
          <div class="flip__inner">
            <button type="button" class="flip__face flip__back" data-pick="${i}" aria-label="קלף ${i + 1} מתוך ${order.length}, לחצי כדי לחשוף את המסר">
              <span aria-hidden="true">האור שבי<br>משכי קלף</span>
            </button>
            <div class="flip__face flip__front" aria-hidden="true"><img src="${card.image}" alt="" width="380" height="380"></div>
          </div>
        </div>
      </li>`).join('');
  }

  deck.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pick]');
    if (!btn) return;
    const i = Number(btn.dataset.pick);
    const card = order[i];
    const flip = $(`#flip-${i}`);
    flip.classList.add('is-open');
    flip.querySelector('.flip__front').removeAttribute('aria-hidden');
    flip.querySelector('.flip__front img').alt = card.alt;
    deck.querySelectorAll('[data-pick]').forEach((b) => { b.disabled = true; });

    result.hidden = false;
    $('#draw-mantra').textContent = card.mantra;
    $('#draw-result-title').focus({ preventScroll: true });
  });

  result.addEventListener('click', (e) => {
    if (e.target.closest('#draw-buy')) onBuy('cards');
    if (e.target.closest('#draw-again')) { deal(); deck.querySelector('[data-pick]').focus(); }
  });

  deal();
}
