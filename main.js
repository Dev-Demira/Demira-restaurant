/* DEMIRA — Main JS */
(function () {
  'use strict';

  // Mobile nav toggle
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  const navMenu = nav ? nav.querySelector('.nav__menu') : null;
  if (toggle && nav && navMenu) {
    // Inject overlay + close button so all pages get them without editing HTML
    let overlay = nav.querySelector('.nav__overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'nav__overlay';
      overlay.setAttribute('aria-hidden', 'true');
      nav.appendChild(overlay);
    }
    let closeBtn = navMenu.querySelector('.nav__close');
    if (!closeBtn) {
      closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'nav__close';
      closeBtn.setAttribute('aria-label', 'Close menu');
      closeBtn.innerHTML = '&times;';
      navMenu.insertBefore(closeBtn, navMenu.firstChild);
    }

    function openNav() {
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
    function closeNav(returnFocus) {
      if (!nav.classList.contains('is-open')) return;
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener('click', function () {
      if (nav.classList.contains('is-open')) closeNav(true);
      else openNav();
    });
    closeBtn.addEventListener('click', function () { closeNav(true); });
    overlay.addEventListener('click', function () { closeNav(true); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) closeNav(true);
    });
    nav.querySelectorAll('.nav__link, .nav__menu .btn').forEach(function (link) {
      link.addEventListener('click', function () { closeNav(false); });
    });
  }

  // Scroll-to-top button (injected on every page)
  const scrollBtn = document.createElement('button');
  scrollBtn.type = 'button';
  scrollBtn.className = 'scroll-top';
  scrollBtn.setAttribute('aria-label', 'Scroll to top');
  scrollBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 15 12 9 18 15"></polyline></svg>';
  document.body.appendChild(scrollBtn);
  function updateScrollBtn() {
    if (window.scrollY > 300) scrollBtn.classList.add('is-visible');
    else scrollBtn.classList.remove('is-visible');
  }
  window.addEventListener('scroll', updateScrollBtn, { passive: true });
  updateScrollBtn();
  scrollBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Announcement bar dismiss
  const announcement = document.querySelector('.announcement');
  const announcementClose = document.querySelector('.announcement__close');
  if (announcement && announcementClose) {
    if (sessionStorage.getItem('demira_announcement_closed') === '1') {
      announcement.classList.add('is-hidden');
    }
    announcementClose.addEventListener('click', function () {
      announcement.classList.add('is-hidden');
      sessionStorage.setItem('demira_announcement_closed', '1');
    });
  }

  // Cookie banner
  const cookie = document.querySelector('.cookie-banner');
  if (cookie) {
    if (!localStorage.getItem('demira_cookie_choice')) {
      setTimeout(function () { cookie.classList.add('is-open'); }, 1200);
    }
    cookie.querySelectorAll('[data-cookie]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        localStorage.setItem('demira_cookie_choice', btn.getAttribute('data-cookie'));
        cookie.classList.remove('is-open');
      });
    });
  }

  // Reservation form
  const resForm = document.querySelector('#reservation-form');
  if (resForm) {
    const dateInput = resForm.querySelector('input[name="date"]');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }
    resForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const hp = resForm.querySelector('input[name="_gotcha"]');
      if (hp && hp.value) return; // spam
      const data = new FormData(resForm);
      const name = (data.get('name') || '').toString().trim() || 'Guest';
      const date = (data.get('date') || '').toString();
      const time = (data.get('time') || '').toString();
      const guests = (data.get('guests') || '').toString();
      const success = document.querySelector('#reservation-success');
      if (success) {
        success.innerHTML = '<strong>Thank you, ' + escapeHtml(name) + '.</strong> ' +
          'We have received your reservation request for <strong>' + escapeHtml(date) + '</strong> ' +
          'at <strong>' + escapeHtml(time) + '</strong> for <strong>' + escapeHtml(guests) + ' guests</strong>. ' +
          'A member of our team will confirm your booking by phone or email within 2 hours during working hours. ' +
          'We look forward to welcoming you to DEMIRA.<br><br>— The DEMIRA Team';
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      resForm.reset();
    });
  }

  // Contact form
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const hp = contactForm.querySelector('input[name="_gotcha"]');
      if (hp && hp.value) return;
      const success = document.querySelector('#contact-success');
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      contactForm.reset();
    });
  }

  // Gallery filter
  const filterBtns = document.querySelectorAll('.gallery-filters button');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        const filter = btn.getAttribute('data-filter');
        galleryItems.forEach(function (item) {
          const cat = item.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            item.classList.remove('is-hidden');
          } else {
            item.classList.add('is-hidden');
          }
        });
      });
    });
  }

  // Lightbox
  const lightbox = document.querySelector('.lightbox');
  if (lightbox && galleryItems.length) {
    const lightboxImg = lightbox.querySelector('img');
    const lightboxClose = lightbox.querySelector('.lightbox__close');
    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        const img = item.querySelector('img');
        if (img) {
          lightboxImg.src = img.getAttribute('data-full') || img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add('is-open');
          document.body.style.overflow = 'hidden';
        }
      });
    });
    function closeLb() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    lightboxClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
  }

  // Menu nav active on scroll
  const menuNavLinks = document.querySelectorAll('.menu-nav__list a');
  if (menuNavLinks.length) {
    const sections = Array.from(menuNavLinks).map(function (a) {
      const id = a.getAttribute('href').replace('#', '');
      return document.getElementById(id);
    }).filter(Boolean);
    function updateActive() {
      const scrollY = window.scrollY + 200;
      let current = sections[0];
      sections.forEach(function (s) { if (s.offsetTop <= scrollY) current = s; });
      menuNavLinks.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + current.id);
      });
    }
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  // Scroll-aware sticky menu-nav
  const menuNav = document.querySelector('.menu-nav');
  if (menuNav) {
    const mainNav = document.querySelector('.nav');
    const placeholder = document.createElement('div');
    placeholder.className = 'menu-nav__placeholder';
    menuNav.parentNode.insertBefore(placeholder, menuNav.nextSibling);

    let navOffsetTop = 0;
    let navHeight = 0;
    function measure() {
      menuNav.classList.remove('is-sticky');
      placeholder.classList.remove('is-active');
      navHeight = menuNav.offsetHeight;
      navOffsetTop = menuNav.getBoundingClientRect().top + window.scrollY;
      placeholder.style.height = navHeight + 'px';
      onScrollSticky();
    }
    function onScrollSticky() {
      const headerH = mainNav ? mainNav.offsetHeight : 0;
      const trigger = navOffsetTop - headerH;
      if (window.scrollY >= trigger) {
        if (!menuNav.classList.contains('is-sticky')) {
          menuNav.classList.add('is-sticky');
          placeholder.classList.add('is-active');
          menuNav.style.top = headerH + 'px';
        }
      } else if (menuNav.classList.contains('is-sticky')) {
        menuNav.classList.remove('is-sticky');
        placeholder.classList.remove('is-active');
      }
    }
    window.addEventListener('scroll', onScrollSticky, { passive: true });
    window.addEventListener('resize', measure);
    measure();
  }


  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
})();
