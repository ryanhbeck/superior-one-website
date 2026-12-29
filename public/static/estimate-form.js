// The estimate form is the CRM's own form, the same one the previous site used, so
// requests go straight into the CRM. The CRM only shows it on the addresses below.
(() => {
  const live = ['superioroneroofing.com', 'www.superioroneroofing.com'].includes(location.hostname);
  const WIDGET = 'https://portal.superioroneroofing.net/embed/lead-widget.js';
  const boxes = document.querySelectorAll('[data-estimate-form]');
  for (const box of boxes) {
    box.innerHTML = '<h3>Request a free estimate</h3><p>Tell us where to reach you and a sales rep will follow up.</p><div class="slot"></div><p class="alt">Prefer to talk? Call <a href="tel:+13214903138">(321) 490-3138</a></p>';
    const slot = box.querySelector('.slot');
    if (live) {
      const s = document.createElement('script');
      s.src = WIDGET; s.async = true;
      s.onerror = () => { slot.textContent = 'The form could not load. Please call or text us at (321) 490-3138.'; };
      slot.appendChild(s);
    } else {
      // Test addresses: show what the form looks like, but send nothing.
      slot.innerHTML = '<div class="demo">' + ['Name', 'Email', 'Phone', 'Street Address'].map((n) => `<input placeholder="${n}*" aria-label="${n}" disabled>`).join('') + '<span>Request a Free Estimate</span><small>Preview only. The form works on superioroneroofing.com.</small></div>';
    }
  }
  // Floating button: shown after scrolling, hidden while a form is on screen.
  const fab = document.getElementById('fab');
  if (fab && 'IntersectionObserver' in window) {
    const seen = new Set();
    const update = () => fab.classList.toggle('on', scrollY > 500 && !seen.size);
    const io = new IntersectionObserver((es) => { for (const e of es) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); update(); });
    boxes.forEach((b) => io.observe(b));
    addEventListener('scroll', update, { passive: true });
  }
})();
