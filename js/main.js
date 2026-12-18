// Antonio Michael · portfolio
// Theme toggle, mobile menu, active nav link, reveal-on-scroll. No dependencies.

(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Theme
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Mobile menu
  var menuBtn = document.getElementById('menuToggle');
  var links = document.getElementById('navLinks');
  if (menuBtn && links) {
    menuBtn.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  // Nav border on scroll
  var nav = document.getElementById('nav');
  function onScroll() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    return;
  }

  // Reveal on scroll
  var revealer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(function (el) { revealer.observe(el); });

  // Active section in nav
  var navLinks = {};
  document.querySelectorAll('.nav-links a').forEach(function (a) { navLinks[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var link = navLinks[entry.target.id];
      if (link && entry.isIntersecting) {
        Object.keys(navLinks).forEach(function (k) { navLinks[k].classList.remove('active'); });
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(navLinks).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) spy.observe(section);
  });
})();

// Contact button
(function () {
  var fab = document.getElementById('fab'), btn = document.getElementById('fabBtn'), panel = document.getElementById('fabPanel');
  if (!fab || !btn || !panel) return;
  function setOpen(open) {
    fab.classList.toggle('open', open); panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(panel.hidden); });
  document.addEventListener('click', function (e) { if (!fab.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

  var copy = document.getElementById('copyEmail'), label = document.getElementById('copyLabel');
  if (copy) copy.addEventListener('click', function () {
    var done = function () { label.textContent = 'Copied!'; setTimeout(function () { label.textContent = 'Copy email address'; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText('antonyosereke25@gmail.com').then(done, function () {});
  });

  // Hide the button while the Contact section is on screen
  var contact = document.getElementById('contact');
  if (contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      fab.classList.toggle('dim', visible && panel.hidden);
    }, { threshold: 0.3 }).observe(contact);
  }
})();
