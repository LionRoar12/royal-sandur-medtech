/* Royal Sandur Medtech — site interactions (no dependencies) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: sticky shadow, mobile menu, search ---------- */
  var header = $('.header');
  var navList = $('.nav__list');
  var navToggle = $('.nav-toggle');
  var searchPanel = $('.search');
  var searchToggle = $('.search-toggle');
  var searchInput = $('#site-search');
  var searchResults = $('.search__results');

  function onScroll() { if (header) header.classList.toggle('is-stuck', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    if (!navList || !navToggle) return;
    navList.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  function setSearch(open) {
    if (!searchPanel || !searchToggle) return;
    searchPanel.classList.toggle('is-open', open);
    searchToggle.setAttribute('aria-expanded', String(open));
    if (open) { setMenu(false); renderResults(''); void searchPanel.offsetWidth; searchInput.focus(); setTimeout(function () { searchInput.focus(); }, 120); }
    else { searchInput.value = ''; }
  }
  if (navToggle) navToggle.addEventListener('click', function () {
    var open = !navList.classList.contains('is-open');
    if (open) setSearch(false);
    setMenu(open);
  });
  if (searchToggle) searchToggle.addEventListener('click', function () {
    setSearch(!searchPanel.classList.contains('is-open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setSearch(false); setMenu(false); }
  });
  document.addEventListener('click', function (e) {
    if (header && !header.contains(e.target)) { setSearch(false); setMenu(false); }
  });
  $$('.nav__link, .drop a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* Products dropdown: tap-to-expand on touch / small screens (desktop uses CSS hover) */
  $$('.drop-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentElement;
      var open = !li.classList.contains('is-open');
      li.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- Search index ---------- */
  var PRODUCTS = [
    ['2-Way Latex Foley Catheter', 'urology', 'Urology', 'foley-2-way-latex'],
    ['3-Way Latex Foley Catheter', 'urology', 'Urology', 'foley-3-way-latex'],
    ['2-Way Silicone Foley Catheter', 'urology', 'Urology', 'foley-2-way-silicone'],
    ['3-Way Silicone Foley Catheter', 'urology', 'Urology', 'foley-3-way-silicone'],
    ['Rectal Catheter (Latex-Free)', 'renal-care', 'Renal Care', 'rectal-catheter'],
    ['Conventional IV Set', 'infusion-therapy', 'Infusion Therapy', 'iv-set-conventional'],
    ['Microdrip IV Set (without Burette)', 'infusion-therapy', 'Infusion Therapy', 'iv-set-microdrip-without-burette'],
    ['Microdrip IV Set (with Burette)', 'infusion-therapy', 'Infusion Therapy', 'iv-set-microdrip-with-burette'],
    ['Blood Transfusion Set', 'infusion-therapy', 'Infusion Therapy', 'blood-transfusion-set'],
    ['IV Cannula (With Wings and Port)', 'infusion-therapy', 'Infusion Therapy', 'iv-cannula-wings-port'],
    ['IV Cannula (Pen-type)', 'infusion-therapy', 'Infusion Therapy', 'iv-cannula-wingless-no-port'],
    ['IV Cannula (With Wings and Without Port)', 'infusion-therapy', 'Infusion Therapy', 'iv-cannula-wings-no-port'],
    ['Safety IV Cannula', 'infusion-therapy', 'Infusion Therapy', 'iv-cannula-safety'],
    ['Hypodermic Syringe', 'syringes', 'Syringes', 'syringe-hypodermic'],
    ['Auto-Disable Syringe', 'syringes', 'Syringes', 'syringe-auto-disable'],
    ['Pre-Filled Saline Syringe', 'syringes', 'Syringes', 'syringe-pre-filled'],
    ['Insulin Syringe', 'syringes', 'Syringes', 'syringe-insulin']
  ];
  var PAGES = [
    ['Home', 'index.html'], ['About Us', 'about.html'], ['Products', 'index.html#products'], ['Contact Us', 'contact.html'],
    ['Urology', 'urology.html'], ['Renal Care', 'renal-care.html'], ['Infusion Therapy', 'infusion-therapy.html'],
    ['IV Set', 'infusion-therapy-iv-set.html'], ['Cannula', 'infusion-therapy-cannula.html'], ['Syringes', 'syringes.html']
  ];
  var DETAIL_PAGE = { 'rectal-catheter': 'product-rectal-catheter.html', 'foley-2-way-latex': 'product-foley-2-way-latex.html', 'foley-2-way-silicone': 'product-foley-2-way-silicone.html', 'foley-3-way-latex': 'product-foley-3-way-latex.html', 'foley-3-way-silicone': 'product-foley-3-way-silicone.html', 'syringe-hypodermic': 'product-hypodermic-syringe.html', 'syringe-auto-disable': 'product-auto-disable-syringe.html', 'syringe-pre-filled': 'product-pre-filled-saline-syringe.html', 'syringe-insulin': 'product-insulin-syringe.html', 'iv-set-conventional': 'product-conventional-iv-set.html', 'iv-set-microdrip-without-burette': 'product-microdrip-iv-set-without-burette.html', 'iv-set-microdrip-with-burette': 'product-microdrip-iv-set-with-burette.html', 'blood-transfusion-set': 'product-blood-transfusion-set.html', 'iv-cannula-wings-port': 'product-iv-cannula-with-wings-and-port.html', 'iv-cannula-wingless-no-port': 'product-iv-cannula-pen-type.html', 'iv-cannula-wings-no-port': 'product-iv-cannula-with-wings-without-port.html', 'iv-cannula-safety': 'product-safety-iv-cannula.html' };   /* products with their own detail page */
  var CAT_PAGE = { 'urology': 'urology.html', 'renal-care': 'renal-care.html', 'infusion-therapy': 'infusion-therapy.html', 'syringes': 'syringes.html' };

  function renderResults(q) {
    if (!searchResults) return;
    q = q.trim().toLowerCase();
    searchResults.textContent = '';
    if (!q) return;
    var hits = [];
    PRODUCTS.forEach(function (p) {
      if ((p[0] + ' ' + p[2]).toLowerCase().indexOf(q) > -1) hits.push({ label: p[0], tag: p[2], href: DETAIL_PAGE[p[3]] || (CAT_PAGE[p[1]] + '#p-' + p[3]) });
    });
    PAGES.forEach(function (p) {
      if (p[0].toLowerCase().indexOf(q) > -1) hits.push({ label: p[0], tag: p[1].indexOf('#') > -1 || p[1] === 'about.html' ? 'Page' : 'Category', href: p[1] });
    });
    if (!hits.length) {
      var empty = document.createElement('p');
      empty.className = 'search__empty';
      empty.textContent = 'No matches found. Try a product name or category.';
      searchResults.appendChild(empty);
      return;
    }
    hits.slice(0, 8).forEach(function (h) {
      var a = document.createElement('a');
      a.href = h.href;
      a.textContent = h.label;
      var s = document.createElement('span');
      s.textContent = h.tag;
      a.appendChild(s);
      a.addEventListener('click', function () { setSearch(false); setTimeout(highlightFromHash, 60); });
      searchResults.appendChild(a);
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', function () { renderResults(searchInput.value); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var first = $('a', searchResults); if (first) first.click(); }
    });
  }

  /* ---------- Hero slideshow ---------- */
  var hero = $('.hero');
  if (hero) {
    var slides = $$('.hero__slide', hero);
    var dots = $$('.hero__dot', hero);
    var countEl = $('.hero__count b', hero);
    var INTERVAL = 6500;
    var index = 0, timer = null, hovering = false;
    hero.style.setProperty('--hero-interval', INTERVAL + 'ms');

    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) {
        var on = n === index;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', String(!on));
      });
      dots.forEach(function (d, n) {
        d.classList.remove('is-active');
        void d.offsetWidth; /* restart progress animation */
        if (n === index) d.classList.add('is-active');
        d.setAttribute('aria-selected', String(n === index));
      });
      if (countEl) countEl.textContent = ('0' + (index + 1)).slice(-2);
    }
    function play() {
      stop();
      if (reduceMotion || slides.length < 2 || hovering || document.hidden) return;
      hero.classList.add('is-playing');
      hero.classList.remove('is-paused');
      timer = setTimeout(function () { show(index + 1); play(); }, INTERVAL);
    }
    function stop() { clearTimeout(timer); timer = null; }
    function go(i) { show(i); play(); }

    $('.hero__prev', hero).addEventListener('click', function () { go(index - 1); });
    $('.hero__next', hero).addEventListener('click', function () { go(index + 1); });
    dots.forEach(function (d, n) { d.addEventListener('click', function () { go(n); }); });

    var viewport = $('.hero__viewport', hero);
    viewport.addEventListener('mouseenter', function () { hovering = true; stop(); hero.classList.add('is-paused'); });
    viewport.addEventListener('mouseleave', function () { hovering = false; show(index); play(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else { show(index); play(); } });
    hero.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') go(index - 1);
      if (e.key === 'ArrowRight') go(index + 1);
    });
    var x0 = null;
    viewport.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    viewport.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 44) go(index + (dx < 0 ? 1 : -1));
    }, { passive: true });

    show(0); play();
  }

  /* ---------- Product category tabs ---------- */
  var tabs = $$('.cat-btn');
  var panels = $$('.panel');

  function selectCategory(id, focusTab) {
    var found = false;
    tabs.forEach(function (t) {
      var on = t.dataset.cat === id;
      if (on) found = true;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var parent = t.closest('.has-sub');
      if (parent) parent.classList.toggle('is-open', on);
      if (on && focusTab) t.focus();
      if (on && t.scrollIntoView && window.innerWidth < 1024) {
        var list = t.closest('.cat-list');
        if (list) list.scrollTo({ left: t.parentElement.offsetLeft - 20, behavior: 'smooth' });
      }
    });
    if (!found) return false;
    panels.forEach(function (p) {
      var on = p.dataset.cat === id;
      p.hidden = !on;
    });
    setSub(id === 'infusion-therapy' ? 'iv-set' : '');   /* Infusion Therapy opens on IV Set by default */
    return true;
  }

  /* Sub-categories (Infusion Therapy: IV Set / Cannula) filter the cards in that panel */
  var SUB_LABELS = { 'iv-set': 'IV Set', 'cannula': 'Cannula' };
  function setSub(sub) {
    var panel = $('.panel[data-cat="infusion-therapy"]');
    if (!panel) return;
    var shown = 0;
    $$('.card', panel).forEach(function (c) {
      var hide = !!sub && c.dataset.sub !== sub;
      c.hidden = hide;
      if (!hide) shown++;
    });
    $('.panel__title', panel).textContent = 'Infusion Therapy' + (sub ? ' \u2013 ' + SUB_LABELS[sub] : '');
    $$('.sub-btn, .sub-chip').forEach(function (b) {
      b.setAttribute('aria-pressed', String((b.dataset.sub || '') === (sub || '')));
    });
    $$('.sub-btn').forEach(function (b) { if (!sub) b.setAttribute('aria-pressed', 'false'); });
  }
  $$('.sub-btn, .sub-chip').forEach(function (b) {
    b.addEventListener('click', function () {
      var sub = b.dataset.sub || '';
      selectCategory('infusion-therapy');
      setSub(sub);
    });
  });
  function goToProduct(cat, productId) {
    if (!selectCategory(cat)) return;
    var section = $('#products');
    if (section) section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    if (productId) {
      var card = $('.card[data-product="' + productId + '"]');
      if (card) {
        if (card.dataset.sub) setSub(card.dataset.sub);
        setTimeout(function () { card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); }, 350);
        card.classList.add('is-highlight');
        setTimeout(function () { card.classList.remove('is-highlight'); }, 2600);
      }
    }
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectCategory(t.dataset.cat); });
    /* Hovering Infusion Therapy opens it straight away, on IV Set (unless it is already open) */
    if (t.closest('.has-sub')) {
      t.addEventListener('mouseenter', function () {
        if (t.getAttribute('aria-selected') !== 'true') selectCategory(t.dataset.cat);
      });
    }
    t.addEventListener('keydown', function (e) {
      var d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      selectCategory(tabs[(i + d + tabs.length) % tabs.length].dataset.cat, true);
    });
  });
  /* Category links elsewhere on the page (footer) and deep links (?cat=…&p=…) */
  $$('a[data-cat]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!$('#products')) return;
      e.preventDefault();
      goToProduct(a.dataset.cat);
    });
  });
  if (tabs.length) {
    var params = new URLSearchParams(window.location.search);
    var cat = params.get('cat');
    if (cat) {
      selectCategory(cat);
      var pid = params.get('p');
      if (pid) window.addEventListener('load', function () { goToProduct(cat, pid); });
    } else {
      selectCategory(tabs[0].dataset.cat);
    }
  }

  /* ---------- Announcement popup (once per session; again on refresh) ---------- */
  var popup = $('#announcement');
  if (popup) {
    var lastFocus = null;
    var closePopup = function () {
      popup.classList.remove('is-open');
      document.body.classList.remove('has-popup');
      setTimeout(function () { popup.hidden = true; }, 380);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    var openPopup = function () {
      lastFocus = document.activeElement;
      popup.hidden = false;
      void popup.offsetWidth;
      popup.classList.add('is-open');
      document.body.classList.add('has-popup');
      $('.popup__close', popup).focus();
    };
    $$('[data-popup-close]', popup).forEach(function (el) { el.addEventListener('click', closePopup); });
    document.addEventListener('keydown', function (e) {
      if (popup.hidden) return;
      if (e.key === 'Escape') closePopup();
      if (e.key === 'Tab') { e.preventDefault(); $('.popup__close', popup).focus(); }
    });
    /* Show once per browser session; a page refresh shows it again. */
    var seen = false, isReload = false;
    try { seen = sessionStorage.getItem('rsm_popup_seen') === '1'; } catch (e) {}
    try {
      var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      isReload = nav ? nav.type === 'reload' : (performance.navigation && performance.navigation.type === 1);
    } catch (e) {}
    if (!seen || isReload) {
      try { sessionStorage.setItem('rsm_popup_seen', '1'); } catch (e) {}
      window.addEventListener('load', function () { setTimeout(openPopup, 700); });
    }
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Product cards: detail pages are not built yet, so these links stay inert.
     When a detail page exists, point the card's href at it and remove data-detail="pending". ---------- */
  $$('.card__link[data-detail="pending"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  /* ---------- Product detail page: image gallery ---------- */
  var pdImage = $('#pd-image');
  if (pdImage) {
    var thumbs = $$('.pd__thumb');
    thumbs.forEach(function (t) {
      t.addEventListener('click', function () {
        if (t.getAttribute('aria-pressed') === 'true') return;
        thumbs.forEach(function (o) { o.setAttribute('aria-pressed', String(o === t)); });
        pdImage.classList.add('is-swapping');
        setTimeout(function () {
          pdImage.src = t.dataset.src;
          pdImage.alt = t.dataset.alt;
          pdImage.classList.remove('is-swapping');
        }, reduceMotion ? 0 : 200);
      });
    });
  }

  /* ---------- Category pages: highlight the product named in the URL (#p-…) ---------- */
  function highlightFromHash() {
    var id = (window.location.hash || '').slice(1);
    if (id.indexOf('p-') !== 0) return;
    var card = document.getElementById(id);
    if (!card) return;
    card.classList.add('is-highlight');
    card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    setTimeout(function () { card.classList.remove('is-highlight'); }, 2600);
  }
  window.addEventListener('load', function () { setTimeout(highlightFromHash, 250); });
  window.addEventListener('hashchange', highlightFromHash);

  /* ---------- Contact page: enquiry form ----------
     Validation runs in the browser. Delivery works in one of two ways:
       1. data-endpoint="https://…" on the form: the enquiry is POSTed there as JSON and the success
          message is shown only if the service answers OK.
       2. data-endpoint="" (current state, no backend yet): the visitor's own email app is opened with
          the enquiry filled in, addressed to data-to. Nothing is sent until they press Send there,
          so the message on the page says exactly that and never claims the enquiry was delivered. */
  var form = $('#enquiry-form');
  if (form) {
    var statusBox = $('.form__status', form);
    var submitBtn = $('.form__submit', form);
    var busy = false;
    var RULES = {
      name: function (v) { return v.length < 2 ? 'Please enter your full name.' : ''; },
      email: function (v) {
        if (!v) return 'Please enter your email address.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Please enter a valid email address, for example name@company.com.';
      },
      phone: function (v) {
        if (!v) return 'Please enter your phone number.';
        var digits = v.replace(/\D/g, '');
        return (/^[+]?[\d\s().-]+$/.test(v) && digits.length >= 7 && digits.length <= 15) ? '' : 'Please enter a valid phone number (7 to 15 digits).';
      },
      message: function (v) { return v.length < 10 ? 'Please tell us a little about your enquiry (at least 10 characters).' : ''; }
    };
    var fieldOf = function (name) { return form.elements[name]; };
    var checkField = function (name) {
      var el = fieldOf(name);
      var msg = RULES[name](el.value.trim());
      var wrap = el.closest('.field');
      wrap.classList.toggle('is-invalid', !!msg);
      el.setAttribute('aria-invalid', String(!!msg));
      $('.field__error', wrap).textContent = msg;
      return !msg;
    };
    var showStatus = function (kind, html) {
      statusBox.className = 'form__status' + (kind ? ' is-' + kind : '');
      statusBox.innerHTML = html;
      statusBox.hidden = false;
    };
    Object.keys(RULES).forEach(function (name) {
      var el = fieldOf(name);
      el.addEventListener('blur', function () { if (el.value.trim() || el.closest('.field').classList.contains('is-invalid')) checkField(name); });
      el.addEventListener('input', function () { if (el.closest('.field').classList.contains('is-invalid')) checkField(name); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;                                   /* guards against double clicks */
      var firstBad = null;
      Object.keys(RULES).forEach(function (name) { if (!checkField(name) && !firstBad) firstBad = fieldOf(name); });
      if (firstBad) {
        showStatus('error', 'Please correct the highlighted fields and try again.');
        firstBad.focus();
        return;
      }
      if (fieldOf('website').value) return;               /* hidden trap field: filled in only by bots */
      var data = {
        name: fieldOf('name').value.trim(), email: fieldOf('email').value.trim(),
        company: fieldOf('company').value.trim(), phone: fieldOf('phone').value.trim(),
        message: fieldOf('message').value.trim()
      };
      var endpoint = form.dataset.endpoint;
      busy = true; submitBtn.disabled = true;
      if (endpoint) {
        showStatus('', 'Sending your enquiry…');
        fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
          .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); })
          .then(function () {
            form.reset();
            showStatus('success', 'Thank you. Your enquiry has been sent and our team will get back to you shortly.');
            setTimeout(function () { busy = false; submitBtn.disabled = false; }, 4000);
          })
          .catch(function () {
            showStatus('error', 'Sorry, your enquiry could not be sent. Please try again, or email us at <a href="mailto:' + form.dataset.to + '">' + form.dataset.to + '</a>.');
            busy = false; submitBtn.disabled = false;
          });
        return;
      }
      /* No backend connected: hand the enquiry to the visitor's email app */
      var body = 'Name: ' + data.name + '\nEmail: ' + data.email + '\nCompany: ' + (data.company || '-') + '\nPhone: ' + data.phone + '\n\nEnquiry:\n' + data.message;
      var subject = 'Website enquiry from ' + (data.company ? data.company + ' - ' : '') + data.name;
      var href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      showStatus('', 'Your email app should now open with your enquiry filled in. <strong>Please press Send there to complete it.</strong> If nothing opens, email us at <a href="' + href + '">' + form.dataset.to + '</a>.');
      window.location.href = href;
      setTimeout(function () { busy = false; submitBtn.disabled = false; }, 4000);
    });
  }

  /* ---------- Footer year ---------- */
  var y = $('#year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
