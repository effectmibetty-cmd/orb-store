/**
 * reveal.js — הופעה הדרגתית של אלמנטים בגלילה.
 * אם IntersectionObserver לא קיים, הכול מוצג מיד.
 */
export function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    }
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
}
