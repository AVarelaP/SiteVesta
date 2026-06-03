/* ================================================================
   VESTA — MAIN.JS
   Nav scroll, hero slider, scroll reveal, mobile menu, newsletter
================================================================ */

(function () {
  'use strict';

  /* ── NAV SCROLL ───────────────────────────────────────────────── */
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // initial check
  }

  /* ── MOBILE MENU ──────────────────────────────────────────────── */
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      burger.classList.toggle('open', !isOpen);
      burger.setAttribute('aria-expanded', String(!isOpen));
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !mobileMenu.hidden) {
        mobileMenu.hidden = true;
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.hidden = true;
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── HERO SLIDER ──────────────────────────────────────────────── */
  const slides = document.querySelectorAll('.hero__slide');
  const dots = document.querySelectorAll('.hero__dot');
  let currentSlide = 0;
  let sliderTimer = null;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('hero__slide--active');
    dots[currentSlide].classList.remove('hero__dot--active');
    dots[currentSlide].setAttribute('aria-current', 'false');

    currentSlide = index;

    slides[currentSlide].classList.add('hero__slide--active');
    dots[currentSlide].classList.add('hero__dot--active');
    dots[currentSlide].setAttribute('aria-current', 'true');
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function startTimer() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(nextSlide, 6000);
  }

  if (slides.length > 1) {
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goToSlide(i);
        startTimer(); // reset timer on manual nav
      });
    });
    startTimer();
  }

  // Pause on tab/window blur
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(sliderTimer);
    } else {
      startTimer();
    }
  });

  /* ── SCROLL REVEAL ────────────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-item');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -48px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all immediately
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ── NEWSLETTER FORM ──────────────────────────────────────────── */
  window.handleNewsletterSubmit = function (e) {
    e.preventDefault();
    const form = e.target;
    const emailInput = form.querySelector('[type="email"]');
    const termsInput = form.querySelector('[name="terms"]');
    const btn = form.querySelector('[type="submit"]');

    if (!emailInput.value || !termsInput.checked) {
      showFormMessage(form, 'Por favor completa todos los campos.', 'error');
      return;
    }

    // Simulate submission
    btn.textContent = 'Enviando…';
    btn.disabled = true;

    setTimeout(() => {
      showFormMessage(form, '¡Listo! Te notificaremos sobre nuestros servicios.', 'success');
      form.reset();
      btn.textContent = 'Solicita Información';
      btn.disabled = false;
    }, 1200);
  };

  function showFormMessage(form, text, type) {
    let msg = form.querySelector('.form-msg');
    if (!msg) {
      msg = document.createElement('p');
      msg.className = 'form-msg';
      msg.style.cssText = `
        font-size: 13px;
        margin-top: 8px;
        padding: 8px 16px;
        border-radius: 8px;
        display: inline-block;
      `;
      form.appendChild(msg);
    }
    msg.textContent = text;
    msg.style.background = type === 'success'
      ? 'rgba(15,110,86,.2)'
      : 'rgba(214,43,43,.2)';
    msg.style.color = type === 'success'
      ? 'rgba(255,255,255,.8)'
      : 'rgba(255,180,180,.9)';

    setTimeout(() => msg.remove(), 4000);
  }

  /* ── SMOOTH ANCHOR SCROLL ─────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = nav ? nav.offsetHeight : 72;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── ACTIVE NAV LINK ──────────────────────────────────────────── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
      link.style.color = 'var(--white)';
      link.style.fontWeight = '500';
    }
  });

})();
