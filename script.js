const nav = document.querySelector('.main-nav');
const menuButton = document.querySelector('.menu-toggle');
const photo = document.querySelector('#profile-photo');
const fallback = document.querySelector('#photo-fallback');

if (photo && fallback) {
  const showPhoto = () => {
    photo.style.display = 'block';
    fallback.style.display = 'none';
  };

  const showFallback = () => {
    photo.style.display = 'none';
    fallback.style.display = 'grid';
  };

  photo.addEventListener('load', showPhoto);
  photo.addEventListener('error', showFallback);

  // Handle images that loaded before the listeners were attached.
  if (photo.complete) {
    if (photo.naturalWidth > 0) {
      showPhoto();
    } else {
      showFallback();
    }
  }
}

// Mobile navigation.
if (nav && menuButton) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Reveal elements as they enter the screen.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Current year in footer.
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
