/* ==========================================================================
   도서출판 금고 (GEUMGO) — interactions
   · sticky header state      · mobile navigation
   · notes list & category filter (data from posts/posts.js)
   · note detail modal (Esc / backdrop / deep link ?note=<id>)
   ========================================================================== */
(function () {
  'use strict';

  var posts = window.GEUMGO_POSTS || [];
  var CATEGORIES = ['전체', '신간 소식', '출판 가이드', '창작 노트'];
  var state = { filter: '전체' };

  /* ---------- Header state ---------- */
  var header = document.getElementById('site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');
  function setNav(open) {
    if (!mainNav || !navToggle) return;
    mainNav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setNav(!mainNav.classList.contains('is-open'));
    });
    mainNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('click', function (e) {
      if (!mainNav.classList.contains('is-open')) return;
      if (!mainNav.contains(e.target) && !navToggle.contains(e.target)) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('is-open')) setNav(false);
    });
  }

  /* ---------- Notes: render & filter ---------- */
  var filterBar = document.getElementById('filter-bar');
  var grid = document.getElementById('notes-grid');
  var countEl = document.getElementById('notes-count');

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function countBy(cat) {
    if (cat === '전체') return posts.length;
    return posts.filter(function (p) { return p.category === cat; }).length;
  }

  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = CATEGORIES.map(function (cat) {
      var active = state.filter === cat;
      return '<button class="filter-btn' + (active ? ' is-active' : '') + '" type="button" data-filter="' +
        escapeHtml(cat) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        escapeHtml(cat) + '<span class="count">' + countBy(cat) + '</span></button>';
    }).join('');
  }

  function thumbHtml(post) {
    if (post.thumb) {
      return '<div class="note-thumb"><img src="' + escapeHtml(post.thumb) + '" alt="' +
        escapeHtml(post.thumbAlt || '') + '" width="480" height="678"></div>';
    }
    return '<div class="note-thumb note-thumb--type' + (post.typeVariant === 'green' ? ' is-green' : '') + '" aria-hidden="true">' +
      '<span class="type-no">' + escapeHtml(post.typeNo || '') + '</span>' +
      '<span class="type-mark">' + escapeHtml(post.typeMark || '文') + '</span>' +
      '<span class="type-label">' + escapeHtml(post.typeLabel || post.category) + '</span>' +
      '</div>';
  }

  function cardHtml(post) {
    return '<article class="note-card" data-category="' + escapeHtml(post.category) + '">' +
      '<button class="note-card-link" type="button" data-post="' + escapeHtml(post.id) + '" aria-label="' +
      escapeHtml(post.title) + ' 글 읽기">' +
      thumbHtml(post) +
      '<div class="note-body">' +
      '<div class="note-meta"><span class="note-cat">' + escapeHtml(post.category) + '</span><span>' +
      escapeHtml(post.date) + '</span><span>· ' + escapeHtml(post.readTime) + '</span></div>' +
      '<h3>' + escapeHtml(post.title) + '</h3>' +
      '<p class="note-excerpt">' + escapeHtml(post.excerpt) + '</p>' +
      '<span class="note-more">읽어보기 <span class="arrow" aria-hidden="true">→</span></span>' +
      '</div></button></article>';
  }

  function renderNotes() {
    if (!grid) return;
    var list = state.filter === '전체' ? posts : posts.filter(function (p) { return p.category === state.filter; });
    if (!list.length) {
      grid.innerHTML = '<p class="notes-empty">이 분류의 글을 준비하고 있습니다.</p>';
    } else {
      grid.innerHTML = list.map(cardHtml).join('');
    }
    if (countEl) countEl.textContent = list.length + '편의 글';
    renderFilters();
  }

  if (filterBar) {
    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (!btn) return;
      state.filter = btn.getAttribute('data-filter');
      renderNotes();
    });
  }

  /* ---------- Modal renderer ---------- */
  var modal = document.getElementById('note-modal');
  var modalContent = document.getElementById('modal-content');
  var lastFocus = null;

  function renderBlocks(blocks) {
    return (blocks || []).map(function (b) {
      switch (b.type) {
        case 'p':
          return '<p>' + b.text + '</p>';
        case 'h2':
          return '<h2>' + b.text + '</h2>';
        case 'h3':
          return '<h3>' + b.text + '</h3>';
        case 'ul':
          return '<ul>' + (b.items || []).map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
        case 'quote':
          return '<blockquote>' + b.text + '</blockquote>';
        case 'callout':
          return '<aside class="callout"><h4>' + escapeHtml(b.title || '') + '</h4>' +
            (b.paragraphs || []).map(function (p) { return '<p>' + p + '</p>'; }).join('') +
            (b.items ? '<ul>' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>' : '') +
            '</aside>';
        case 'table':
          return '<div class="table-wrap"><table><thead><tr>' +
            (b.head || []).map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') +
            '</tr></thead><tbody>' +
            (b.rows || []).map(function (r) {
              return '<tr>' + r.map(function (c, idx) {
                return idx === 0 ? '<th scope="row">' + c + '</th>' : '<td>' + c + '</td>';
              }).join('') + '</tr>';
            }).join('') +
            '</tbody></table></div>';
        default:
          return '';
      }
    }).join('\n');
  }

  function setQueryNote(id) {
    try {
      var url = new URL(window.location.href);
      if (id) url.searchParams.set('note', id);
      else url.searchParams.delete('note');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (err) { /* file:// 등에서 실패해도 무시 */ }
  }

  function openNote(id) {
    if (!modal || !modalContent) return;
    var post = null;
    for (var i = 0; i < posts.length; i++) { if (posts[i].id === id) { post = posts[i]; break; } }
    if (!post) return;

    modalContent.innerHTML =
      '<div class="modal-meta"><span class="note-cat">' + escapeHtml(post.category) + '</span>' +
      '<span>' + escapeHtml(post.date) + '</span><span>· ' + escapeHtml(post.readTime) + ' 읽기</span></div>' +
      '<h1 class="modal-title" id="modal-title">' + escapeHtml(post.title) + '</h1>' +
      '<p class="modal-excerpt">' + escapeHtml(post.excerpt) + '</p>' +
      '<div class="modal-body">' + renderBlocks(post.blocks) + '</div>' +
      '<div class="modal-sign"><span>도서출판 금고 (GEUMGO) · ' + escapeHtml(post.category) + '</span>' +
      '<strong>books.rohtaerim.com</strong></div>';

    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalContent.scrollTop = 0;
    setQueryNote(post.id);

    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeNote() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    setQueryNote(null);
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    }
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-close-modal]')) closeNote();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeNote();
        return;
      }
      if (e.key === 'Tab' && modal.classList.contains('is-open')) {
        var focusables = modal.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    });
  }

  // Card clicks → open note
  if (grid) {
    grid.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-post]');
      if (trigger) openNote(trigger.getAttribute('data-post'));
    });
  }
  // Any other [data-post] button (e.g. "제작기 읽기")
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('.js-open-note[data-post]');
    if (trigger) openNote(trigger.getAttribute('data-post'));
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Boot ---------- */
  renderNotes();

  // Deep link: ?note=<id>
  try {
    var params = new URLSearchParams(window.location.search);
    var noteId = params.get('note');
    if (noteId) openNote(noteId);
  } catch (err) { /* ignore */ }
})();
