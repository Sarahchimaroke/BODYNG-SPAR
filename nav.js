document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (btn) {
    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });
  }
});
