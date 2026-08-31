const data = window.PORTFOLIO_IMAGES || {};
const galleries = [...document.querySelectorAll('[data-gallery]')];

let activeItems = [];
let activeIndex = 0;

function renderGallery(el) {
  const section = el.dataset.gallery;
  const items = data[section] || [];

  items.forEach((item, index) => {
    const figure = document.createElement('figure');

    figure.className = `reveal ${
      item.orientation === 'portrait'
        ? 'is-portrait'
        : 'is-landscape'
    }`;

    figure.dataset.section = section;
    figure.dataset.index = index;

    const img = document.createElement('img');

    img.src = item.file;
    img.alt = `${section.replace('-', ' & ')} photography ${String(
      index + 1
    ).padStart(2, '0')}`;

    img.loading = index < 2 ? 'eager' : 'lazy';
    img.decoding = 'async';

    figure.appendChild(img);

    figure.addEventListener('click', () => {
      openLightbox(section, index);
    });

    el.appendChild(figure);
  });
}

galleries.forEach(renderGallery);

/* ---------------------------------
   Scroll reveal animation
---------------------------------- */

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    rootMargin: '80px 0px',
    threshold: 0.05
  }
);

document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});

/* ---------------------------------
   Lightbox
---------------------------------- */

const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox.querySelector('img');

function openLightbox(section, index) {
  activeItems = data[section] || [];
  activeIndex = index;

  lightboxImg.src = activeItems[activeIndex].file;

  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = '';

  document.body.style.overflow = '';
}

function moveLightbox(direction) {
  if (!activeItems.length) return;

  activeIndex =
    (activeIndex + direction + activeItems.length) %
    activeItems.length;

  lightboxImg.src = activeItems[activeIndex].file;
}

lightbox
  .querySelector('.lightbox-close')
  .addEventListener('click', closeLightbox);

lightbox
  .querySelector('.lightbox-prev')
  .addEventListener('click', () => moveLightbox(-1));

lightbox
  .querySelector('.lightbox-next')
  .addEventListener('click', () => moveLightbox(1));

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

/* Keyboard controls */

document.addEventListener('keydown', e => {
  if (lightbox.hidden) return;

  if (e.key === 'Escape') {
    closeLightbox();
  }

  if (e.key === 'ArrowLeft') {
    moveLightbox(-1);
  }

  if (e.key === 'ArrowRight') {
    moveLightbox(1);
  }
});

/* ---------------------------------
   Mobile navigation
---------------------------------- */

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');

  toggle.setAttribute('aria-expanded', String(open));

  toggle.textContent = open
    ? 'Close'
    : 'Menu';
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');

    toggle.setAttribute(
      'aria-expanded',
      'false'
    );

    toggle.textContent = 'Menu';
  });
});

/* ---------------------------------
   Footer
---------------------------------- */

document
  .querySelector('.phone-placeholder')
  .addEventListener('click', e => {
    e.preventDefault();
  });

document.getElementById('year').textContent =
  new Date().getFullYear();