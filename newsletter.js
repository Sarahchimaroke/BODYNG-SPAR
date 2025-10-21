// js/newsletter.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('newsletter-form');
  const input = document.getElementById('newsletter-email');
  const msg = document.getElementById('newsletter-msg');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = input.value.trim();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      msg.textContent = 'Please enter a valid email';
      msg.classList.remove('text-green-600');
      msg.classList.add('text-red-500');
      return;
    }

    // Save locally for now
    const list = JSON.parse(localStorage.getItem('bg_newsletter') || '[]');
    if (!list.includes(email)) {
      list.push(email);
      localStorage.setItem('bg_newsletter', JSON.stringify(list));
    }

    msg.textContent = 'Thanks for subscribing! You’ll get updates from us soon.';
    msg.classList.remove('text-red-500');
    msg.classList.add('text-green-600');
    input.value = '';
  });
});
