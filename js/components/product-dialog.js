/**
 * product-dialog.js — חלון "פרטים נוספים" עם הטקסט המלא של המוצר.
 * משתמש ב-<dialog> המובנה: Esc סוגר, הפוקוס נלכד בפנים וחוזר לכפתור שפתח.
 */
import { $, esc } from '../lib/dom.js';
import { priceHtml } from './product-grid.js';

/**
 * @param {object[]} products
 * @param {(id:string)=>void} onAdd  נקרא כשלוחצים "הוסיפי לעגלה" בתוך החלון
 */
export function initProductDialog(products, onAdd) {
  const dialog = $('#product-dialog');
  const body = $('#product-dialog-body');

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
    const add = e.target.closest('[data-add]');
    if (add) { onAdd(add.dataset.add); dialog.close(); }
  });

  /** פותח את החלון עבור מוצר מסוים */
  return function open(id) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    body.innerHTML = `
      <img src="${p.image}" alt="${esc(p.alt)}" width="400" height="400">
      <div class="product-dialog__text">
        <h2 id="product-dialog-title">${esc(p.name)}</h2>
        <div class="long" tabindex="0" role="group" aria-label="תיאור מלא של ${esc(p.name)}">
          ${p.long.map((t) => `<p>${esc(t)}</p>`).join('')}
        </div>
        <p class="price">${priceHtml(p)}</p>
        <button type="button" class="btn btn--primary btn--block" data-add="${p.id}">הוסיפי לעגלה</button>
      </div>`;
    dialog.showModal();
  };
}
