function toggleHamburger() {
  const menu = document.getElementById('hamburgerMenu');
  menu.classList.toggle('active');
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
  const menu = document.getElementById('hamburgerMenu');
  const btn = document.querySelector('.hamburger-btn');
  if (!btn.contains(event.target) && !menu.contains(event.target)) {
    menu.classList.remove('active');
  }
});

// Close on escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    document.getElementById('hamburgerMenu').classList.remove('active');
  }
});

