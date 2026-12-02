/**
 * reviews.js — חוות דעת של לקוחות, בעילום שם.
 * התוכן נמצא ב-data/reviews.json. מוסיפים או מוחקים שם, לא כאן.
 */
import { $, esc } from '../lib/dom.js';

export function renderReviews(reviews) {
  const list = $('#reviews-list');
  list.innerHTML = reviews.map((r) => `
    <li>
      <figure class="review reveal">
        <blockquote>${esc(r.text)}</blockquote>
        <figcaption><strong>${esc(r.name)}</strong>${r.role ? `<span>${esc(r.role)}</span>` : ''}</figcaption>
      </figure>
    </li>`).join('');
}
