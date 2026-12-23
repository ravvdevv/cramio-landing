// Cramio landing — vanilla JS. Progressive enhancement only: the page
// renders fully without this file.
(function () {
  'use strict';

  // reveal content once JS is confirmed working
  document.documentElement.classList.remove('no-js');
  document.documentElement.classList.add('js');

  // ---- footer year ----
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---- mobile nav: close the <details> panel after following a link ----
  var mobileNav = document.querySelector('.mobile-nav');
  if (mobileNav) {
    mobileNav.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (link) mobileNav.removeAttribute('open');
    });
  }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- seasonal: Christmas snowfall (home only, motion-safe) ----
  var isHome = !!document.querySelector('.hero');
  if (isHome && !reduceMotion) {
    var snow = document.createElement('div');
    snow.className = 'snow';
    snow.setAttribute('aria-hidden', 'true');
    var colors = ['#4d9bff', '#7055d9', '#e24a4a', '#2fa36b', '#f5a623'];
    var count = window.innerWidth < 700 ? 22 : 38;
    for (var s = 0; s < count; s++) {
      var flake = document.createElement('span');
      flake.className = 'snowflake';
      flake.textContent = '\u2744';
      var size = 11 + Math.random() * 10;
      flake.style.left = (Math.random() * 100).toFixed(2) + 'vw';
      flake.style.fontSize = size.toFixed(1) + 'px';
      flake.style.color = colors[s % colors.length];
      flake.style.opacity = (0.55 + Math.random() * 0.4).toFixed(2);
      flake.style.animationDuration = (8 + Math.random() * 9).toFixed(2) + 's';
      flake.style.animationDelay = (-Math.random() * 16).toFixed(2) + 's';
      flake.style.setProperty('--drift', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
      snow.appendChild(flake);
    }
    document.body.appendChild(snow);
  }

  // ---- scroll reveal ----
  var targets = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (targets.length === 0) return;

  if (reduceMotion) {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  // Stagger siblings that land on screen at the same time (feature grid,
  // steps, FAQ) without hard-coding per-index delays.
  var siblingIndex = function (el) {
    var i = 0;
    while ((el = el.previousElementSibling)) i++;
    return i;
  };
  targets.forEach(function (el) {
    var parent = el.parentElement;
    var siblings = parent ? parent.querySelectorAll(':scope > .reveal') : [];
    if (siblings.length > 1 && siblingIndex(el) < siblings.length) {
      el.style.setProperty('--reveal-delay', Math.min(siblingIndex(el) * 70, 350) + 'ms');
    }
  });

  var observer = new IntersectionObserver(
    function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-visible');
          observer.unobserve(entries[i].target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );
  targets.forEach(function (el) { observer.observe(el); });
})();
