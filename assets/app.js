(function () {
  'use strict';

  var input = document.getElementById('q');
  var clearBtn = document.getElementById('clearBtn');
  var results = document.getElementById('results');
  var resultsList = document.getElementById('resultsList');
  var resultsCount = document.getElementById('resultsCount');
  var noResults = document.getElementById('noResults');
  var sections = Array.prototype.slice.call(document.querySelectorAll('.section'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chips a'));

  // Arabic-friendly normalisation: diacritics, alef/ya/ta-marbuta variants, tatweel.
  function norm(s) {
    if (!s) return '';
    return s
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  var items = cards.map(function (card, index) {
    var name = card.getAttribute('data-name') || '';
    var alias = card.getAttribute('data-alias') || '';
    var desc = (card.querySelector('.card-desc') || {}).textContent || '';
    var section = card.closest('.section');
    var sectionTitle = section ? (section.getAttribute('data-title') || '') : '';
    var links = Array.prototype.slice.call(card.querySelectorAll('.card-links a')).map(function (a, i) {
      return {
        href: a.getAttribute('href'),
        label: a.getAttribute('data-label') || a.textContent.trim(),
        primary: a.classList.contains('primary'),
        order: i
      };
    });
    var haystack = norm([name, alias, desc, sectionTitle, links.map(function (l) { return l.label; }).join(' ')].join(' '));
    return { card: card, index: index, name: name, section: section, links: links, haystack: haystack };
  });

  function matches(item, tokens) {
    return tokens.every(function (t) { return item.haystack.indexOf(t) !== -1; });
  }

  function render(query) {
    var q = norm(query);
    var tokens = q ? q.split(' ').filter(Boolean) : [];

    if (!tokens.length) {
      results.hidden = true;
      items.forEach(function (it) { it.card.hidden = false; });
      sections.forEach(function (s) { s.hidden = false; });
      clearBtn.hidden = true;
      return;
    }

    clearBtn.hidden = false;
    var rows = [];
    var projectHits = 0;

    items.forEach(function (it) {
      var hit = matches(it, tokens);
      it.card.hidden = !hit;
      if (hit) {
        projectHits++;
        it.links.forEach(function (l) {
          rows.push({ href: l.href, label: l.label, project: it.name, order: it.index * 10 + l.order, primary: l.primary });
        });
      }
    });

    sections.forEach(function (s) {
      var visible = Array.prototype.some.call(s.querySelectorAll('.card'), function (c) { return !c.hidden; });
      s.hidden = !visible;
    });

    resultsList.innerHTML = '';
    rows.forEach(function (r) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = r.href;
      a.target = '_blank';
      a.rel = 'noopener';
      var label = document.createElement('span');
      label.className = 'res-label';
      label.textContent = r.label;
      var proj = document.createElement('span');
      proj.className = 'res-proj';
      proj.textContent = r.project;
      var go = document.createElement('span');
      go.className = 'res-go';
      go.textContent = '\u2197';
      a.appendChild(label);
      a.appendChild(proj);
      a.appendChild(go);
      li.appendChild(a);
      resultsList.appendChild(li);
    });

    noResults.hidden = rows.length > 0;
    resultsCount.textContent = rows.length
      ? rows.length + ' رابط في ' + projectHits + ' مشروع'
      : '';
    results.hidden = false;
    results.setAttribute('aria-label', 'نتائج البحث');
  }

  var timer = null;
  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { render(input.value); }, 90);
  });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      var first = resultsList.querySelector('a');
      if (first) {
        e.preventDefault();
        window.open(first.href, '_blank', 'noopener');
      }
    } else if (e.key === 'Escape') {
      input.value = '';
      render('');
      input.blur();
    }
  });

  clearBtn.addEventListener('click', function () {
    input.value = '';
    render('');
    input.focus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== input) {
      e.preventDefault();
      input.focus();
      input.select();
    }
  });

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      if (input.value) {
        input.value = '';
        render('');
      }
    });
  });

  render('');
})();
