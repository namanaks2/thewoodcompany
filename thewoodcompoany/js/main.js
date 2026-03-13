/* ==========================================
   THE WOOD COMPANY — main.js
   ========================================== */

(function () {
  'use strict';

  /* ---------- PAGE LOADER ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('page-loader')?.classList.add('hidden');
    }, 2200);
  });

  /* ---------- CUSTOM CURSOR ---------- */
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (dot && ring && window.matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', e => {
      dot.style.left  = e.clientX + 'px';
      dot.style.top   = e.clientY + 'px';
      ring.style.left = e.clientX + 'px';
      ring.style.top  = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .service-card, .gallery-item')
      .forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('expanded'));
        el.addEventListener('mouseleave', () => ring.classList.remove('expanded'));
      });
  }

  /* ---------- NAVBAR ---------- */
  const navbar = document.getElementById('navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // Back to top
    const btt = document.getElementById('back-to-top');
    if (btt) {
      if (window.scrollY > 400) btt.classList.add('visible');
      else btt.classList.remove('visible');
    }

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      const bot = top + sec.offsetHeight;
      const links = document.querySelectorAll(`.nav-link[href="#${sec.id}"]`);
      links.forEach(l => {
        if (window.scrollY >= top && window.scrollY < bot) l.classList.add('active');
        else l.classList.remove('active');
      });
    });
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    mobileNav.classList.contains('open')
      ? (spans[0].style.transform = 'rotate(45deg) translate(5px,5px)',
         spans[1].style.opacity = '0',
         spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)')
      : (spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; }));
  });
  document.querySelectorAll('.mobile-nav .nav-link').forEach(l => {
    l.addEventListener('click', () => mobileNav.classList.remove('open'));
  });

  /* ---------- SCROLL REVEAL ---------- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ---------- COUNTER ANIMATION ---------- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { el.textContent = target + (el.dataset.suffix || ''); clearInterval(interval); }
      else el.textContent = Math.floor(current) + (el.dataset.suffix || '');
    }, 16);
  }
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounter(e.target); counterObs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));

  /* ---------- GALLERY TABS ---------- */
  const tabs = document.querySelectorAll('.gallery-tab');
  const galleryItems = document.querySelectorAll('.gallery-item');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      galleryItems.forEach(item => {
        const show = filter === 'all' || item.dataset.cat === filter;
        item.style.display = show ? 'block' : 'none';
        if (show) {
          item.style.animation = 'none';
          requestAnimationFrame(() => { item.style.animation = 'fadeIn 0.5s ease forwards'; });
        }
      });
    });
  });

  /* ---------- LIGHTBOX ---------- */
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  let galleryImages = [], currentLbIndex = 0;

  function openLightbox(index) {
    currentLbIndex = index;
    lightboxImg.src = galleryImages[index].src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item, i) => {
    const img = item.querySelector('img');
    if (img) galleryImages.push(img);
    item.addEventListener('click', () => {
      const idx = galleryImages.indexOf(img);
      if (idx >= 0) openLightbox(idx);
    });
  });
  document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  document.querySelector('.lightbox-prev')?.addEventListener('click', () => {
    currentLbIndex = (currentLbIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentLbIndex].src;
  });
  document.querySelector('.lightbox-next')?.addEventListener('click', () => {
    currentLbIndex = (currentLbIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentLbIndex].src;
  });
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') document.querySelector('.lightbox-prev')?.click();
    if (e.key === 'ArrowRight') document.querySelector('.lightbox-next')?.click();
  });

  /* ---------- TESTIMONIALS SLIDER ---------- */
  const track = document.querySelector('.testimonials-track');
  const dots  = document.querySelectorAll('.testi-dot');
  let currentSlide = 0;
  const totalSlides = document.querySelectorAll('.testimonial-card').length;

  function goToSlide(n) {
    currentSlide = (n + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }
  document.querySelector('.testi-btn.prev')?.addEventListener('click', () => goToSlide(currentSlide - 1));
  document.querySelector('.testi-btn.next')?.addEventListener('click', () => goToSlide(currentSlide + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => goToSlide(i)));
  let testiTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  document.querySelector('.testimonials-slider')?.addEventListener('mouseenter', () => clearInterval(testiTimer));
  document.querySelector('.testimonials-slider')?.addEventListener('mouseleave', () => {
    testiTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  });

  /* ---------- PROJECTS SLIDESHOW ---------- */
  const slideTrack = document.querySelector('.slideshow-track');
  const slideDots  = document.querySelectorAll('.slide-dot');
  const totalSlides2 = document.querySelectorAll('.slide').length;
  let curSlide2 = 0, slideTimer;

  function goToSlide2(n) {
    curSlide2 = (n + totalSlides2) % totalSlides2;
    slideTrack.style.transform = `translateX(-${curSlide2 * 100}%)`;
    slideDots.forEach((d, i) => d.classList.toggle('active', i === curSlide2));
    const counter = document.querySelector('.slideshow-counter');
    if (counter) counter.innerHTML = `Project <span>${curSlide2 + 1}</span> of <span>${totalSlides2}</span>`;
  }
  function startSlideTimer() { slideTimer = setInterval(() => goToSlide2(curSlide2 + 1), 5000); }
  function stopSlideTimer()  { clearInterval(slideTimer); }

  document.querySelector('.slide-btn.prev')?.addEventListener('click', () => { stopSlideTimer(); goToSlide2(curSlide2 - 1); startSlideTimer(); });
  document.querySelector('.slide-btn.next')?.addEventListener('click', () => { stopSlideTimer(); goToSlide2(curSlide2 + 1); startSlideTimer(); });
  slideDots.forEach((d, i) => d.addEventListener('click', () => { stopSlideTimer(); goToSlide2(i); startSlideTimer(); }));
  startSlideTimer();

  /* ---------- CONTACT FORM ---------- */
  document.querySelector('#contactForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      document.querySelector('.form-success').style.display = 'block';
      this.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
      setTimeout(() => { document.querySelector('.form-success').style.display = 'none'; }, 5000);
    }, 1500);
  });

  /* ---------- BACK TO TOP ---------- */
  document.getElementById('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- PARALLAX ---------- */
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    document.querySelectorAll('[data-parallax]').forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      el.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });

  /* ---------- SMOOTH HOVER TILT for service cards ---------- */
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotX = (-y / rect.height) * 8;
      const rotY = (x / rect.width) * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-12px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

})();
