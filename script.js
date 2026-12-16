/* ============================================================================
   MAHE / MANIPAL UNIVERSITY — Interactions  (behaviour for index.html)
   ----------------------------------------------------------------------------
   HOW TO EDIT THIS FILE
   • This file only makes things "work" (menu, search, tabs, counters, animation).
     All text/look changes happen in index.html and styles.css.
   • Every block below is labelled so you can find the feature you want to tweak.
   • The parts marked "EDIT:" are the safe things to change (e.g. scroll
     threshold, animation speed, where the search should go).
   • IDs referenced here must exist in index.html (e.g. #header, #nav,
     #courses, #toTop). If you rename one there, rename it here too.
   ============================================================================ */
(function () {
  'use strict';

  /* =========================================================
     1) STICKY HEADER SHADOW + BACK-TO-TOP VISIBILITY
     Adds a shadow to the navbar and shows the "back to top" button
     once the user scrolls down.
     ========================================================= */
  var header = document.getElementById('header'); // the <header id="header"> element
  var toTop = document.getElementById('toTop');   // the back-to-top button
  function onScroll() {
    var y = window.scrollY || 0;
    header.classList.toggle('is-scrolled', y > 8);      // EDIT: 8 = px scrolled before the shadow appears
    toTop.classList.toggle('is-visible', y > 600);      // EDIT: 600 = px scrolled before the button shows
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load so state is correct if the page opens scrolled

  /* =========================================================
     2) MOBILE MENU (hamburger)
     Opens/closes the slide-in navigation on small screens.
     ========================================================= */
  var menuToggle = document.getElementById('menuToggle'); // hamburger button
  var nav = document.getElementById('nav');               // the <nav id="nav"> drawer
  menuToggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', open);                 // animates the hamburger into an X
    menuToggle.setAttribute('aria-expanded', String(open));       // accessibility
  });
  // Close the drawer after tapping any menu link
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* =========================================================
     3) SEARCH PANEL (the magnifier in the header)
     Shows/hides the drop-down search bar and focuses the input.
     ========================================================= */
  var searchToggle = document.getElementById('searchToggle'); // magnifier button
  var searchPanel = document.getElementById('searchPanel');   // the panel that drops down
  var searchClose = document.getElementById('searchClose');   // the "X" inside the panel
  var globalSearch = document.getElementById('globalSearch'); // the text input inside the panel
  searchToggle.addEventListener('click', function () {
    var hidden = searchPanel.hasAttribute('hidden');
    if (hidden) {
      searchPanel.removeAttribute('hidden'); // open
      globalSearch.focus();                  // put the cursor in the box
    } else {
      searchPanel.setAttribute('hidden', ''); // close
    }
  });
  searchClose.addEventListener('click', function () {
    searchPanel.setAttribute('hidden', ''); // close on X
  });

  /* =========================================================
     4) HERO SEARCH (the big search bar in the banner)
     Currently just scrolls to the courses section (demo behaviour).
     EDIT: to send users to a real results page, replace the two lines
     inside `if (q)` below with e.g.:
         window.location.href = 'https://yoursite.com/search?q=' + encodeURIComponent(q);
     ========================================================= */
  var heroSearch = document.getElementById('heroSearch');
  if (heroSearch) {
    heroSearch.addEventListener('submit', function (e) {
      e.preventDefault(); // stop the page from reloading
      var q = heroSearch.querySelector('input').value.trim(); // the typed query
      if (q) {
        window.location.hash = '#courses'; // TODO: point this to your real search results page
        console.log('Search query:', q);   // just logs for now — remove if you like
      }
    });
  }

  /* =========================================================
     5) HORIZONTAL RAIL ARROWS
     Reusable helper for horizontal rails.
     ========================================================= */
  function wireRail(prevId, nextId, railId) {
    var prev = document.getElementById(prevId); // left arrow button
    var next = document.getElementById(nextId); // right arrow button
    var rail = document.getElementById(railId); // the scrolling container
    if (!prev || !next || !rail) return;
    function step() { return Math.min(rail.clientWidth * 0.8, 360); } // EDIT: how far one click scrolls
    prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });
  }
  /* =========================================================
     7) ANIMATED COUNTERS
     Counts a number up from 0 to the value in index.html's
     data-count attribute (e.g. `<strong data-count="45000">`).
     ========================================================= */
  function animateCount(el) {
    var target = parseInt(el.dataset.count, 10) || 0; // the final number (digits only in HTML)
    var dur = 1500;                                   // EDIT: 1500 = animation length in milliseconds
    var start = performance.now();
    function tick(now) {
      var p = Math.min((now - start) / dur, 1);       // progress 0 → 1
      var eased = 1 - Math.pow(1 - p, 3);             // ease-out so it slows near the end
      var val = Math.round(target * eased);
      // 1000+ gets an "en-IN" thousands separator; both get a "+" suffix
      el.textContent = val >= 1000 ? val.toLocaleString('en-IN') + '+' : val + '+';
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* =========================================================
     8) SCROLL REVEAL + START COUNTERS
     Elements marked `data-reveal` fade in when they enter the screen;
     elements marked `data-count` start counting then too.
     ========================================================= */
  var revealEls = document.querySelectorAll('[data-reveal]');
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    // fade-in observer
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in'); // .is-in fades the element in (styles.css)
          io.unobserve(entry.target);          // animate only once
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }); // EDIT: 0.15 = how much must be visible before it animates
    revealEls.forEach(function (el) { io.observe(el); });

    // counter observer
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target); // count only once
        }
      });
    }, { threshold: 0.4 }); // EDIT: 0.4 = how much must be visible before counting
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    // Fallback for very old browsers: just show everything immediately
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
    counters.forEach(animateCount);
  }

  /* =========================================================
     9) BACK TO TOP CLICK
     Smoothly scrolls to the top of the page.
     ========================================================= */
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* =========================================================
     10) COURSE REGISTRATION + APPLICATION FORM
     Opens a shared dialog and saves submissions in local storage.
     ========================================================= */
  var registrationModal = document.getElementById('registrationModal');
  var registrationForm = document.getElementById('registrationForm');
  var registrationSuccess = document.getElementById('registrationSuccess');
  var registrationTitle = document.getElementById('registrationTitle');
  var registrationClose = document.getElementById('registrationClose');
  var registrationDone = document.getElementById('registrationDone');
  var courseChoice = document.getElementById('registrationCourseChoice');
  var hiddenCourse = document.getElementById('registrationCourse');

  function openRegistration(courseName, mode) {
    registrationForm.reset();
    registrationForm.hidden = false;
    registrationSuccess.hidden = true;
    registrationTitle.textContent = mode === 'apply' ? 'Apply for admission' : 'Register for a course';
    hiddenCourse.value = courseName || '';
    if (courseName) {
      courseChoice.value = courseName;
    } else {
      courseChoice.value = '';
    }
    if (typeof registrationModal.showModal === 'function') {
      registrationModal.showModal();
    } else {
      registrationModal.setAttribute('open', '');
    }
  }

  document.querySelectorAll('a, button').forEach(function (control) {
    control.addEventListener('click', function (e) {
      var text = (control.textContent || '').trim();
      var dataAction = control.dataset.action;
      if (text === 'Register Now') {
        e.preventDefault();
        var card = control.closest('.ccard');
        var courseName = card ? card.querySelector('h3').textContent.trim() : '';
        openRegistration(courseName, 'register');
        return;
      }
      if (text === 'Apply Now' || dataAction === 'apply') {
        e.preventDefault();
        openRegistration('', 'apply');
      }
    });
  });

  registrationClose.addEventListener('click', function () {
    registrationModal.close();
  });
  registrationDone.addEventListener('click', function () {
    registrationModal.close();
  });
  registrationModal.addEventListener('click', function (e) {
    if (e.target === registrationModal) {
      registrationModal.close();
    }
  });

  registrationForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!registrationForm.reportValidity()) return;
    var data = new FormData(registrationForm);
    var submission = {
      name: data.get('name'),
      email: data.get('email'),
      phone: data.get('phone'),
      course: data.get('courseChoice'),
      message: data.get('message'),
      submittedAt: new Date().toISOString()
    };
    var stored = JSON.parse(localStorage.getItem('maheRegistrations') || '[]');
    stored.push(submission);
    localStorage.setItem('maheRegistrations', JSON.stringify(stored));
    registrationForm.hidden = true;
    registrationSuccess.hidden = false;
  });
})();
