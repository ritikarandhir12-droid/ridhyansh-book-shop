// Ridhyansh Book Shop: site behaviour

// 1. Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// 2. Highlight the nav link of the section on screen
const links = [...document.querySelectorAll('.nav a:not(.btn)')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));

// 3. Enquiry form: check the fields, then open WhatsApp with the message filled in
const SHOP_WHATSAPP = '917004292549';
const form = document.getElementById('enquiryForm');
const errorBox = document.getElementById('formError');

form.addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const missing = [];

  form.querySelectorAll('[required]').forEach(el => {
    const empty = !el.value.trim();
    el.classList.toggle('invalid', empty);
    if (empty) missing.push(el.labels[0].textContent);
  });

  const phoneOk = /^[6-9]\d{9}$/.test(data.phone.replace(/\D/g, '').slice(-10));
  if (data.phone && !phoneOk) {
    form.phone.classList.add('invalid');
    errorBox.textContent = 'Please enter a valid 10-digit mobile number.';
    return;
  }
  if (missing.length) {
    errorBox.textContent = 'Please fill in: ' + missing.join(', ') + '.';
    return;
  }
  errorBox.textContent = '';

  const message =
    `Hello Ridhyansh Book Shop,\n\n` +
    `Name: ${data.name}\n` +
    `I am a: ${data.type}\n` +
    (data.org ? `School / shop: ${data.org}\n` : '') +
    `Phone: ${data.phone}\n\n` +
    `Books needed:\n${data.books}`;

  window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank');
  form.reset();
});

// 4. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
