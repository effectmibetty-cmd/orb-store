/**
 * toast.js — הודעה קצרה בתחתית המסך. נמצאת באזור aria-live,
 * כך שגם קורא מסך מקריא "נוסף לסל".
 */
import { $ } from '../lib/dom.js';

let timer;

export function showToast(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = ''; // איפוס כדי שקורא מסך יקריא גם הודעה זהה
  requestAnimationFrame(() => { el.textContent = message; });
  el.classList.add('is-on');
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove('is-on'), 2800);
}
