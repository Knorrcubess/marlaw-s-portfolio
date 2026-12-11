/* ===== MOBILE MENU ===== */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

navToggle?.addEventListener('click', () => navMenu.classList.add('show-menu'));
navClose?.addEventListener('click', () => navMenu.classList.remove('show-menu'));
document.querySelectorAll('.nav__link').forEach(link =>
  link.addEventListener('click', () => navMenu.classList.remove('show-menu'))
);

/* ===== SKILLS ACCORDION ===== */
const skillGroups = document.querySelectorAll('.skills__group');
document.querySelectorAll('.skills__header').forEach(header => {
  header.addEventListener('click', () => {
    const group = header.parentElement;
    const wasOpen = group.classList.contains('skills__open');
    skillGroups.forEach(g => g.className = 'skills__group skills__close');
    if (!wasOpen) group.className = 'skills__group skills__open';
  });
});

/* ===== QUALIFICATION TABS ===== */
const tabs = document.querySelectorAll('[data-target]');
const tabContents = document.querySelectorAll('.qualification__content');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = document.querySelector(tab.dataset.target);
    tabContents.forEach(c => c.classList.remove('qualification__active'));
    tabs.forEach(t => t.classList.remove('qualification__active'));
    target.classList.add('qualification__active');
    tab.classList.add('qualification__active');
  });
});

/* ===== ACTIVE LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
function scrollActive() {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    const height = section.offsetHeight;
    const link = document.querySelector(`.nav__menu a[href*="${section.id}"]`);
    if (!link) return;
    link.classList.toggle('active-link', scrollY > top && scrollY <= top + height);
  });
}

/* ===== HEADER SHADOW & SCROLL UP ===== */
const header = document.getElementById('header');
const scrollUp = document.getElementById('scroll-up');
function onScroll() {
  header.classList.toggle('scroll-header', window.scrollY >= 80);
  scrollUp.classList.toggle('show-scroll', window.scrollY >= 560);
  scrollActive();
}
window.addEventListener('scroll', onScroll);
onScroll();

/* ===== DARK / LIGHT THEME ===== */
const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';
const setIcon = () => {
  themeButton.innerHTML = document.body.classList.contains(darkTheme)
    ? '<i class="ri-sun-line"></i>'
    : '<i class="ri-moon-line"></i>';
};
const saved = localStorage.getItem('selected-theme');
if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  document.body.classList.add(darkTheme);
}
setIcon();
themeButton.addEventListener('click', () => {
  document.body.classList.toggle(darkTheme);
  localStorage.setItem('selected-theme', document.body.classList.contains(darkTheme) ? 'dark' : 'light');
  setIcon();
});

/* ===== REVEAL ON SCROLL ===== */
const revealTargets = document.querySelectorAll(
  '.section__title, .about__container, .skills__group, .qualification__container, .project, .contact__card'
);
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
}

/* ===== PROJECT GALLERY ===== */
document.querySelectorAll('.project__gallery').forEach(gallery => {
  const main = gallery.querySelector('.project__img');
  main.addEventListener('click', () => window.open(main.getAttribute('src'), '_blank'));
  gallery.querySelectorAll('.project__thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      main.src = thumb.dataset.src;
      main.alt = thumb.dataset.alt;
      gallery.querySelectorAll('.project__thumb').forEach(t => t.classList.remove('is-active'));
      thumb.classList.add('is-active');
    });
  });
});

/* ===== FOOTER YEAR ===== */
document.getElementById('year').textContent = new Date().getFullYear();
