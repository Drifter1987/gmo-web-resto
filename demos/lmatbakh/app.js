(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var STORAGE_KEY = 'lmatbakh-lang';
  var titleEl = document.querySelector('title');
  var metaDesc = document.getElementById('meta-description');
  var toggle = document.querySelector('[data-lang-toggle]');

  var textNodes = Array.prototype.slice.call(document.querySelectorAll('[data-en][data-ar]'));
  var ariaNodes = Array.prototype.slice.call(document.querySelectorAll('[data-aria-en][data-aria-ar]'));
  var altNodes = Array.prototype.slice.call(document.querySelectorAll('[data-alt-en][data-alt-ar]'));

  var COPY = {
    en: {
      title: 'L Matbakh — Modern Lebanese chef’s table in Mar Mikhael, Beirut',
      desc: 'Website concept for L Matbakh, a chef’s-table kitchen on Armenia Street, Mar Mikhael, Beirut: reworked Lebanese plates, live cooking and a rotating menu. A private demo by GMO Web Resto.',
      toggleLabel: 'العربية',
      toggleLang: 'ar',
      toggleAria: 'Switch to Arabic'
    },
    ar: {
      title: 'L Matbakh — مطبخ لبناني حديث على طاولة الشيف في مار مخايل، بيروت',
      desc: 'موقع تجريبي لمطبخ L Matbakh على شارع أرمينيا في مار مخايل: أطباق لبنانية معاد تركيبها، طبخ مباشر قدّام الضيوف، ومنيو بيتغيّر مع الموسم. نسخة للمراجعة من GMO Web Resto.',
      toggleLabel: 'English',
      toggleLang: 'en',
      toggleAria: 'التبديل إلى الإنجليزية'
    }
  };

  function applyLanguage(lang) {
    var isAr = lang === 'ar';
    var key = isAr ? 'ar' : 'en';
    var copy = COPY[key];

    root.lang = key;
    root.dir = isAr ? 'rtl' : 'ltr';

    textNodes.forEach(function (node) {
      var value = node.getAttribute('data-' + key);
      if (value !== null) {
        node.textContent = value;
      }
    });

    ariaNodes.forEach(function (node) {
      var value = node.getAttribute('data-aria-' + key);
      if (value !== null) {
        node.setAttribute('aria-label', value);
      }
    });

    altNodes.forEach(function (node) {
      var value = node.getAttribute('data-alt-' + key);
      if (value !== null) {
        node.setAttribute('alt', value);
      }
    });

    if (titleEl) {
      titleEl.textContent = copy.title;
    }
    if (metaDesc) {
      metaDesc.setAttribute('content', copy.desc);
    }

    if (toggle) {
      toggle.textContent = copy.toggleLabel;
      toggle.setAttribute('lang', copy.toggleLang);
      toggle.setAttribute('aria-label', copy.toggleAria);
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, key);
    } catch (error) {
      /* Storage may be unavailable in private or embedded contexts; the toggle still works for this visit. */
    }
  }

  var initialLang = 'en';
  try {
    var saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') {
      initialLang = saved;
    }
  } catch (error) {
    initialLang = 'en';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      applyLanguage(root.lang === 'ar' ? 'en' : 'ar');
    });
  }

  applyLanguage(initialLang);

  /* Modest scroll reveal. Content is fully visible without JavaScript. */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var reduceMotion = false;

  try {
    reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (error) {
    reduceMotion = false;
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (node) {
      node.classList.add('is-visible');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  reveals.forEach(function (node) {
    if (node.getBoundingClientRect().top < window.innerHeight * 0.92) {
      node.classList.add('is-visible');
    } else {
      observer.observe(node);
    }
  });
})();
