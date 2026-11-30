/**
 * quiz.js — שאלון קצר "מה מתאים לך עכשיו?" שמוביל למוצר מתאים.
 * הניקוד מוגדר בתוך ה-HTML (data-score="cards:2,book:1"), כך שאפשר לשנות בלי לגעת בקוד.
 */
import { $, $$, esc } from '../lib/dom.js';
import { priceHtml } from './product-grid.js';

/** מפרק "cards:2,book:1" לאובייקט { cards:2, book:1 } */
function parseScore(text) {
  return Object.fromEntries(text.split(',').map((pair) => {
    const [id, n] = pair.split(':');
    return [id, Number(n)];
  }));
}

/**
 * @param {object[]} products
 * @param {(id:string)=>void} onAdd
 * @param {(id:string)=>void} onDetails
 */
export function initQuiz(products, onAdd, onDetails) {
  const form = $('#quiz-form');
  const result = $('#quiz-result');
  const error = $('#quiz-error');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const groups = $$('fieldset', form);
    const unanswered = groups.find((g) => !g.querySelector('input:checked'));
    if (unanswered) {
      error.hidden = false;
      unanswered.querySelector('input').focus();
      return;
    }
    error.hidden = true;

    // סוכמים ניקוד לכל מוצר
    const totals = {};
    $$('input:checked', form).forEach((input) => {
      for (const [id, n] of Object.entries(parseScore(input.dataset.score))) totals[id] = (totals[id] || 0) + n;
    });
    const bestId = Object.entries(totals).sort((a, b) => b[1] - a[1])[0][0];
    const p = products.find((x) => x.id === bestId);

    result.hidden = false;
    result.innerHTML = `
      <h3 id="quiz-result-title" tabindex="-1">ההמלצה שלנו: ${esc(p.name)}</h3>
      <p>${esc(p.short)}</p>
      <p class="price">${priceHtml(p)}</p>
      <div class="product__actions">
        <button type="button" class="btn btn--primary" data-quiz-add="${p.id}">הוסיפי לעגלה</button>
        <button type="button" class="btn btn--ghost" data-quiz-details="${p.id}">פרטים נוספים</button>
      </div>`;
    $('#quiz-result-title').focus();
  });

  result.addEventListener('click', (e) => {
    const add = e.target.closest('[data-quiz-add]');
    if (add) onAdd(add.dataset.quizAdd);
    const more = e.target.closest('[data-quiz-details]');
    if (more) onDetails(more.dataset.quizDetails, more);
  });
}
