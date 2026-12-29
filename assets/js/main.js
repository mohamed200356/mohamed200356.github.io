/* ==========================================================================
   Mohamed Benlfakih — portfolio interactions
   Vanilla JS, no dependencies.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. Header state
  ------------------------------------------------------------------ */
  var header = document.querySelector('.site-header');

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     2. Mobile navigation
  ------------------------------------------------------------------ */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeNav();
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });
  }

  /* ------------------------------------------------------------------
     3. Scroll reveal
  ------------------------------------------------------------------ */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = el.parentElement
          ? Array.prototype.slice.call(el.parentElement.children).filter(function (c) {
              return c.classList.contains('reveal');
            })
          : [];
        var index = siblings.indexOf(el);
        el.style.setProperty('--delay', (index > 0 ? Math.min(index, 5) * 70 : 0) + 'ms');
        el.classList.add('is-visible');
        revealObserver.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealItems.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------------------------------------------
     4. Active section in the nav
  ------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav > a[href^="#"]'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ------------------------------------------------------------------
     5. Hero terminal — line-by-line typing
  ------------------------------------------------------------------ */
  var terminal = document.getElementById('terminal');

  var terminalLines = [
    { text: 'whoami', cls: 'cmd' },
    { text: 'mohamed.benlfakih — networks & cybersecurity engineer', cls: 'dim' },
    { text: '\u00A0', cls: 'dim' },
    { text: 'cat focus.txt', cls: 'cmd' },
    { text: 'purple-team · soc · active-directory · detection', cls: 'dim' },
    { text: '\u00A0', cls: 'dim' },
    { text: './deploy --soc wazuh --target ad', cls: 'cmd' },
    { text: '[ok] 4 VMs up on 192.168.56.0/24', cls: 'ok' },
    { text: '[ok] sysmon + 8 ATT&CK rules loaded', cls: 'ok' },
    { text: '[ok] active response → firewall-drop', cls: 'ok' },
    { text: '[!] kerberoasting detected — T1558.003', cls: 'warn' },
    { text: '\u00A0', cls: 'dim' },
    { text: 'echo $STATUS', cls: 'cmd' },
    { text: 'open to PFE internship · jan 2027 · remote/relocation', cls: 'dim' }
  ];

  function renderInstant() {
    if (!terminal) return;
    var frag = document.createDocumentFragment();
    terminalLines.forEach(function (line) {
      var el = document.createElement('span');
      el.className = 'line ' + line.cls;
      el.textContent = line.text;
      frag.appendChild(el);
    });
    terminal.appendChild(frag);
  }

  function typeTerminal() {
    if (!terminal) return;
    var lineIndex = 0;

    function nextLine() {
      if (lineIndex >= terminalLines.length) return;

      var data = terminalLines[lineIndex++];
      var line = document.createElement('span');
      line.className = 'line ' + data.cls;
      terminal.appendChild(line);

      if (data.text === '\u00A0' || reduceMotion) {
        line.textContent = data.text;
        window.setTimeout(nextLine, 40);
        return;
      }

      var charIndex = 0;
      (function typeChar() {
        line.textContent = data.text.slice(0, ++charIndex);
        if (charIndex < data.text.length) {
          window.setTimeout(typeChar, 9);
        } else {
          window.setTimeout(nextLine, 110);
        }
      })();
    }

    window.setTimeout(nextLine, 350);
  }

  if (terminal) {
    if (reduceMotion) {
      renderInstant();
    } else {
      typeTerminal();
    }
  }

  /* ------------------------------------------------------------------
     6. Copy email
  ------------------------------------------------------------------ */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  var copyBtn = document.getElementById('copyEmail');

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || '';

      function done() {
        copyBtn.textContent = 'Copied ✓';
        showToast('Email copied — ' + email);
        window.setTimeout(function () {
          copyBtn.textContent = 'Copy address';
        }, 2200);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(done).catch(function () {
          showToast('Copy failed — the address is ' + email);
        });
      } else {
        var temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand('copy');
          done();
        } catch (err) {
          showToast('Copy failed — the address is ' + email);
        }
        document.body.removeChild(temp);
      }
    });
  }

  /* ------------------------------------------------------------------
     7. Placeholder social links
  ------------------------------------------------------------------ */
  Array.prototype.forEach.call(document.querySelectorAll('[data-missing]'), function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      showToast('Add your ' + link.getAttribute('data-missing') + ' URL in index.html');
    });
  });

  /* ------------------------------------------------------------------
     8. Footer year
  ------------------------------------------------------------------ */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
