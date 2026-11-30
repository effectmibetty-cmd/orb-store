/**
 * confetti.js — פיצוץ קונפטי קצר (חגיגה כשמגיעים למשלוח חינם ובעמוד התודה).
 * מכבד prefers-reduced-motion: למי שביקש בלי תנועה, לא מציג כלום.
 */
import { $ } from '../lib/dom.js';

export function confetti() {
  const canvas = $('#fx');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  const colors = ['#EE5F8C', '#C99A3C', '#F3DDA4', '#CBEBE2', '#FDE3EB', '#B8305F'];
  const pieces = Array.from({ length: 140 }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 220, y: innerHeight * 0.6,
    vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 4,
    size: Math.random() * 8 + 4, color: colors[(Math.random() * colors.length) | 0],
    rot: Math.random() * 6, vrot: (Math.random() - 0.5) * 0.4,
  }));
  let frame = 0;
  (function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pieces) {
      p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.rot += p.vrot;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
    if (++frame < 170) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  })();
}
