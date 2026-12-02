const WHATSAPP = '918826262057';
const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
  }));
}
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } });
}, {threshold: 0.12}) : null;
document.querySelectorAll('.reveal, .service-card, .timeline article, .journey-steps article, .value-grid article, .detail-copy, .feature-copy').forEach(el => {
  el.classList.add('will-reveal'); if (revealObserver) revealObserver.observe(el); else el.classList.add('visible');
});
function sendWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
const form = document.getElementById('contact-form');
if (form) {
  const params = new URLSearchParams(location.search);
  if (params.has('interest')) form.elements.interest.value = params.get('interest');
  form.addEventListener('submit', event => {
    event.preventDefault(); const data = new FormData(form);
    sendWhatsApp(['Hello Homera Living, I would like to enquire about your services.', `Name: ${data.get('name')}`, `Phone: ${data.get('phone')}`, `Service: ${data.get('interest')}`, `Requirement: ${data.get('message') || 'Not specified'}`].join('\n'));
  });
}
