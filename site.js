// Shared code for all pages: builds the header, footer, contact block,
// CV page and papers list from the details in site-data.js.
(function () {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };

  function make(tag, props, text) {
    var e = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) { e.setAttribute(k, props[k]); });
    if (text != null) e.textContent = text;
    return e;
  }

  function link(label, url, cls) {
    var a = make('a', { href: url }, label);
    if (cls) a.className = cls;
    if (/^https?:/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }

  var page = document.body.getAttribute('data-page');

  // ---- Header ----
  var header = $('#site-header');
  if (header) {
    var bar = make('div', { 'class': 'wrap bar' });
    bar.appendChild(link(SITE.name, 'index.html', 'brand'));
    var nav = make('nav', { 'aria-label': 'Main' });
    SITE.nav.forEach(function (n) {
      var a = link(n.label, n.url);
      if (n.page === page) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    bar.appendChild(nav);
    header.appendChild(bar);
  }

  // ---- Footer: contact card on the landscape, same on every page ----
  var footer = $('#site-footer');
  if (footer) {
    var band = make('div', { 'class': 'contact-band' });
    var inner = make('div', { 'class': 'wrap' });
    var card = make('div', { 'class': 'contact-card' });
    card.appendChild(make('h2', null, 'Contact'));
    var contact = make('address', { 'class': 'contact' });

    SITE.address.forEach(function (line) { contact.appendChild(make('div', null, line)); });
    if (SITE.email) {
      var d = make('div');
      d.appendChild(link(SITE.email, 'mailto:' + SITE.email));
      contact.appendChild(d);
    }
    if (SITE.institutionUrl) {
      var w = make('div');
      w.appendChild(link('University profile', SITE.institutionUrl));
      contact.appendChild(w);
    }
    var links = SITE.links.filter(function (l) { return l.url; });
    if (links.length) {
      var ul = make('ul', { 'class': 'links' });
      links.forEach(function (l) {
        var li = make('li');
        li.appendChild(link(l.label, l.url));
        ul.appendChild(li);
      });
      contact.appendChild(ul);
    }

    card.appendChild(contact);
    inner.appendChild(card);
    band.appendChild(inner);
    footer.appendChild(band);
    footer.appendChild(make('p', { 'class': 'wrap copyright muted' }, '© ' + new Date().getFullYear() + ' ' + SITE.name));
  }

  // ---- Homepage photo ----
  var photo = $('#photo');
  if (photo && SITE.photo) {
    photo.src = SITE.photo;
    photo.alt = 'Portrait of ' + SITE.name;
    photo.hidden = false;
  }

  // ---- CV page: PDF buttons, then the sections from CV_SECTIONS ----
  var cv = $('#cv');
  if (cv) {
    if (SITE.cv) {
      cv.appendChild(make('p', { 'class': 'note' }, 'My full CV is available as a PDF.'));
      var bp = make('p', { 'class': 'paper-links cv-buttons' });
      bp.appendChild(link('View CV (PDF)', SITE.cv, 'btn btn-solid'));
      var dl = link('Download', SITE.cv, 'btn');
      dl.setAttribute('download', '');
      bp.appendChild(dl);
      cv.appendChild(bp);
    }
    // links to PDFs open in a new tab
    cv.querySelectorAll('a').forEach(function (a) { if (!a.hasAttribute('download')) { a.target = '_blank'; a.rel = 'noopener'; } });

    var sections = (SITE.cvSections && typeof CV_SECTIONS !== 'undefined') ? CV_SECTIONS : [];
    sections.forEach(function (sec) {
      var items = (sec.items || []).filter(function (i) { return i.title; });
      if (!items.length && !sec.text) return;
      cv.appendChild(make('h2', null, sec.heading));
      if (sec.text) cv.appendChild(make('p', { 'class': 'cv-text' }, sec.text));
      if (items.length) {
        var ul = make('ul', { 'class': 'cv-list' });
        items.forEach(function (i) {
          var li = make('li');
          li.appendChild(make('span', { 'class': 'cv-year' }, i.year || ''));
          var what = make('span', { 'class': 'cv-what' }, i.title);
          if (i.place) what.appendChild(make('span', { 'class': 'cv-place' }, i.place));
          li.appendChild(what);
          ul.appendChild(li);
        });
        cv.appendChild(ul);
      }
    });

    if (!SITE.cv && !sections.length) cv.appendChild(make('p', { 'class': 'muted' }, 'CV coming soon.'));
  }

  // ---- Research and Policy pages: one entry (paper or project) ----
  // Shows title, people, journal/period, then buttons: text (Abstract/Summary),
  // main figure(s), and any links. Clicking a button opens a box below.
  function renderEntry(p, textLabel) {
    var art = make('article', { 'class': 'paper' });
    art.appendChild(make('h3', null, p.title));
    if (p.authors) art.appendChild(make('p', { 'class': 'meta' }, p.authors));

    var journal = p.journal || p.venue;
    if (journal || p.year) {
      var jp = make('p', { 'class': 'meta journal' });
      if (journal) jp.appendChild(make('em', null, journal));
      if (journal && p.year) jp.appendChild(document.createTextNode(', '));
      if (p.year) jp.appendChild(document.createTextNode(p.year));
      art.appendChild(jp);
    }
    // Buttons row: Abstract and Main figure open a panel below; links open in a new tab
    var row = make('div', { 'class': 'paper-links' });
    var panels = make('div');
    var abstract = p.abstract || p.summary;

    function addToggle(label, panel) {
      var id = 'p' + Math.random().toString(36).slice(2, 8);
      panel.id = id;
      panel.hidden = true;
      var b = make('button', { type: 'button', 'class': 'btn toggle', 'aria-expanded': 'false', 'aria-controls': id }, label);
      b.addEventListener('click', function () {
        var open = panel.hidden;
        // close the other panel of this entry, open this one
        row.querySelectorAll('.toggle').forEach(function (o) { o.setAttribute('aria-expanded', 'false'); });
        panels.querySelectorAll('.panel').forEach(function (x) { x.hidden = true; });
        panel.hidden = !open;
        b.setAttribute('aria-expanded', String(open));
      });
      row.appendChild(b);
      panels.appendChild(panel);
    }

    if (abstract) {
      addToggle(textLabel, make('div', { 'class': 'panel abstract' }, abstract));
    }
    // One figure (figure: "...") or several (figures: [{ src, caption }, ...])
    var figs = (p.figures || []).filter(function (f) { return f && f.src; });
    if (!figs.length && p.figure) figs = [{ src: p.figure, caption: p.figureCaption }];

    if (figs.length) {
      var box = make('div', { 'class': 'panel figures' });
      figs.forEach(function (f, i) {
        var fig = make('figure');
        var full = link('', f.src);
        full.target = '_blank'; full.rel = 'noopener'; full.title = 'Open full size';
        full.appendChild(make('img', { src: f.src, alt: f.caption || ('Figure ' + (i + 1) + ' of ' + p.title), loading: 'lazy' }));
        fig.appendChild(full);
        if (f.caption) fig.appendChild(make('figcaption', null, f.caption));
        box.appendChild(fig);
      });
      addToggle(figs.length > 1 ? 'Main figures' : 'Main figure', box);
    } else if (p.figure === '' || (p.figures && !figs.length)) {
      // no image yet: the button still shows, with a placeholder note
      addToggle('Main figure', make('div', { 'class': 'panel muted' }, 'Main figure coming soon.'));
    }

    (p.links || []).filter(function (l) { return l.url; })
      .forEach(function (l) { row.appendChild(link(l.label, l.url, 'btn')); });
    if (row.children.length) { art.appendChild(row); art.appendChild(panels); }
    return art;
  }

  // Lists the entries under group headings, e.g. Publications / Working Papers
  function renderGroups(root, entries, groups, textLabel, emptyEl) {
    var any = false;
    groups.forEach(function (g) {
      var list = entries.filter(function (p) { return p.show !== false && (p.status || groups[0][1]) === g[1]; });
      if (!list.length) return;
      any = true;
      root.appendChild(make('h2', null, g[0]));
      list.forEach(function (p) { root.appendChild(renderEntry(p, textLabel)); });
    });
    if (!any && emptyEl) emptyEl.hidden = false;
  }

  // ---- Research page: papers ----
  var root = $('#papers-list');
  if (root) {
    renderGroups(root, PAPERS, [
      ['Publications', 'published'],
      ['Working Papers', 'working'],
      ['Selected Work in Progress', 'wip']
    ], 'Abstract', $('#papers-empty'));
  }

  // ---- Policy page: projects ----
  var proot = $('#policy-list');
  if (proot) {
    renderGroups(proot, (typeof POLICY !== 'undefined') ? POLICY : [], [
      ['Current Projects', 'ongoing'],
      ['Past Projects', 'completed']
    ], 'Summary', $('#policy-empty'));
  }
})();
