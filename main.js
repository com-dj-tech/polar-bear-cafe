'use strict';

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navList = document.querySelector('.nav__list');

navToggle.addEventListener('click', () => {
  const isOpen = navList.style.display === 'flex';
  navList.style.display = isOpen ? '' : 'flex';
  navList.style.flexDirection = isOpen ? '' : 'column';
  navList.style.position = isOpen ? '' : 'absolute';
  navList.style.top = isOpen ? '' : 'var(--header-h)';
  navList.style.left = isOpen ? '' : '0';
  navList.style.right = isOpen ? '' : '0';
  navList.style.background = isOpen ? '' : 'white';
  navList.style.padding = isOpen ? '' : '1rem 2rem';
  navList.style.borderBottom = isOpen ? '' : '1px solid var(--color-border)';
  navToggle.setAttribute('aria-label', isOpen ? '메뉴 열기' : '메뉴 닫기');
});

// Close mobile nav on link click
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      navList.style.display = '';
    }
  });
});

// Menu tabs
const tabs = document.querySelectorAll('.menu__tab');
const menuItems = document.querySelectorAll('.menu__item');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('menu__tab--active'));
    tab.classList.add('menu__tab--active');

    const target = tab.dataset.tab;
    menuItems.forEach(item => {
      if (target === 'all' || item.dataset.category === target) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Scroll-based fade-in animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const animateEls = document.querySelectorAll(
  '.about__card, .menu__item, .visit__info-item, .about__story'
);

animateEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
  observer.observe(el);
});

// Smooth nav active link highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.style.color = 'var(--color-primary)';
        }
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => sectionObserver.observe(s));
