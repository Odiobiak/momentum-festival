// MOMENTUM — interactions
(function () {
  'use strict';

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Reveal on scroll
  var items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window) || items.length === 0) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // Day tabs
  var tabBtns = document.querySelectorAll('.tabs__btn');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabBtns.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      var target = btn.getAttribute('aria-controls');
      document.querySelectorAll('.schedule').forEach(function (panel) {
        panel.hidden = panel.id !== target;
      });
    });
  });

  // Newsletter (no backend — acknowledges locally)
  var nform = document.getElementById('nform');
  if (nform) {
    nform.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = document.getElementById('nform-note');
      var email = document.getElementById('nemail').value.trim();
      if (!email || email.indexOf('@') === -1) {
        if (note) note.textContent = 'Enter a valid email.';
        return;
      }
      if (note) note.textContent = "You're on the list — see you in Lisbon.";
      nform.reset();
    });
  }
})();
