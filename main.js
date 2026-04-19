// Menu mobile
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => nav?.classList.remove('open'));
  });
});
