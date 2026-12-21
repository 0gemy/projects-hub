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
      var label = a.getAttribute('data-label') || a.textContent.trim();
      var kw = a.getAttribute('data-keywords') || '';
      return {
        href: a.getAttribute('href'),
        label: label,
        order: i,
        haystack: norm(label + ' ' + kw)
      };
    });
    var pauseNote = (card.querySelector('.pause-note') || {}).textContent || '';
    var projectText = norm([name, alias, desc, pauseNote, sectionTitle].join(' '));
    return {
      card: card, index: index, name: name, section: section, links: links,
      projectText: projectText, paused: card.getAttribute('data-paused') === '1'
    };
  });

  function plural(n, one, two, many) {
    if (n === 1) return one + ' واحد';
    if (n === 2) return two;
    return n + ' ' + many;
  }

  function matches(text, tokens) {
    return tokens.every(function (t) { return text.indexOf(t) !== -1; });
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
      var projectMatch = matches(it.projectText, tokens);
      var matchedLinks = it.links.filter(function (l) { return matches(l.haystack, tokens); });
      var hit = projectMatch || matchedLinks.length > 0;

      it.card.hidden = !hit;
      if (!hit) return;

      projectHits++;
      if (it.paused) {
        rows.push({ paused: true, label: 'متوقف مؤقتًا', project: it.name, order: it.index * 10 });
        return;
      }
      var shown = projectMatch ? it.links : matchedLinks;
      shown.forEach(function (l) {
        rows.push({ href: l.href, label: l.label, project: it.name, order: it.index * 10 + l.order });
      });
    });

    sections.forEach(function (s) {
      var visible = Array.prototype.some.call(s.querySelectorAll('.card'), function (c) { return !c.hidden; });
      s.hidden = !visible;
    });

    resultsList.innerHTML = '';
    rows.forEach(function (r) {
      var li = document.createElement('li');
      if (r.paused) {
        var wrap = document.createElement('span');
        wrap.className = 'res-list-item';
        var pl = document.createElement('span');
        pl.className = 'res-paused';
        pl.textContent = r.label;
        var pp = document.createElement('span');
        pp.className = 'res-proj';
        pp.textContent = r.project;
        wrap.appendChild(pl);
        wrap.appendChild(pp);
        li.appendChild(wrap);
        resultsList.appendChild(li);
        return;
      }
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
    var linkRows = rows.filter(function (r) { return !r.paused; }).length;
    if (!linkRows && projectHits) {
      resultsCount.textContent = 'مشروع متوقف مؤقتًا';
    } else {
      resultsCount.textContent = linkRows ? plural(linkRows, 'رابط', 'رابطان', 'روابط') + ' في ' + plural(projectHits, 'مشروع', 'مشروعين', 'مشاريع') : '';
    }
    results.hidden = false;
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
