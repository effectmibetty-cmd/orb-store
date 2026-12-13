/**
 * product-grid.js — רשימת כרטיסי המוצרים בדף הבית ואזור חבילת הערכה.
 * הרכיב רק מצייר. מה קורה בלחיצה מוגדר ב-main.js דרך callbacks.
 */
import { $, esc, money } from '../lib/dom.js';

/** מחיר, עם מחיר מקורי חוצה אם יש */
export function priceHtml(p) {
  return `${money(p.price)}${p.was ? `<s><span class="sr-only">מחיר קודם </span>${money(p.was)}</s>` : ''}`;
}

/** @param {object[]} products  @param {{onAdd:(id:string,btn:HTMLElement)=>void, onDetails:(id:string,btn:HTMLElement)=>void}} handlers */
export function renderProductGrid(products, { onAdd, onDetails }) {
  const grid = $('#product-grid');
  grid.innerHTML = products.map((p) => `
    <li class="product reveal">
      <span class="product__tag ${p.bundle ? 'product__tag--gold' : ''}">${esc(p.tag)}</span>
      <img class="product__media" src="${p.image}" alt="${esc(p.alt)}" width="400" height="400" loading="lazy">
      <div class="product__body">
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.short)}</p>
        <div class="product__foot"><span class="price">${priceHtml(p)}</span></div>
        <div class="product__actions">
          <button type="button" class="btn btn--ghost" data-action="details" data-id="${p.id}">פרטים נוספים<span class="sr-only"> על ${esc(p.name)}</span></button>
          <button type="button" class="btn btn--primary" data-action="add" data-id="${p.id}">הוסיפי לעגלה<span class="sr-only">: ${esc(p.name)}</span></button>
        </div>
      </div>
    </li>`).join('');

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    (btn.dataset.action === 'add' ? onAdd : onDetails)(btn.dataset.id, btn);
  });
}

/** אזור הערכה המלאה (הכרטיס הגדול הכהה) */
export function renderBundle(kit, { onAdd, onDetails }) {
  const box = $('#bundle-box');
  box.innerHTML = `
    <img src="${kit.image}" alt="${esc(kit.alt)}" width="600" height="600" loading="lazy">
    <div>
      <span class="eyebrow">הכי משתלם</span>
      <h2>${esc(kit.name)}</h2>
      <p>${esc(kit.long[0])}</p>
      <ul>
        <li>הספר "המפתח למנוחת הלב"</li>
        <li>הספר "חיה באמונה"</li>
        <li>קלפי האור שבי</li>
        <li>טבעת "גם זה יעבור"</li>
        <li>קלף תפילה</li>
        <li>משלוח חינם לכל הארץ</li>
      </ul>
      <div class="bundle__row">
        <span class="price">${priceHtml(kit)}</span>
        <button type="button" class="btn btn--gold" data-bundle="add">הוסיפי את הערכה לעגלה</button>
        <button type="button" class="btn btn--ghost" data-bundle="details" style="color:#fff;border-color:#fff;background:transparent">פרטים</button>
      </div>
    </div>`;
  box.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-bundle]');
    if (!btn) return;
    (btn.dataset.bundle === 'add' ? onAdd : onDetails)(kit.id, btn);
  });
}
