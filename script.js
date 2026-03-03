const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

const burger = document.querySelector('.burger');
const mobileNav = document.getElementById('mobileNav');

burger?.addEventListener('click', () => {
  const isOpen = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!isOpen));
  mobileNav.hidden = isOpen;
});

// Demo search behavior
const form = document.querySelector('.search');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('q').value.trim();
  if (!q) return;

  // Replace this with real routing later:
  alert(`Searching for: ${q}

(Connect this to your database / API.)`);
});
