/* ==========================================================================
   app.js · AI-First Product Design Academy
   JavaScript vanilla, sin dependencias. Lógica portada desde el HTML original:
   - Persistencia en localStorage con las 4 claves *_v3 (no renombrar).
   - Tema Claro/Oscuro persistente (sg_aipd_theme) sobre [data-theme].
   - Router por hash: funciona en usuario.github.io/repo/ sin configuración.
   - Delegación de eventos con data-action (sin onclick en línea).
   - Sin alert(), confirm() ni prompt(): se usan toast y modales propios.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.AIPD || {};
  var CURRICULUM = D.CURRICULUM || [];
  var MODULE_DEEP_GUIDES = D.MODULE_DEEP_GUIDES || {};
  var VIDEO_LIBRARY = D.VIDEO_LIBRARY || [];
  var KIT_IA_TOOLS = D.KIT_IA_TOOLS || [];
  var KIT_IA_TOOL_DETAILS = D.KIT_IA_TOOL_DETAILS || {};
  var KIT_IA_DICTIONARY = D.KIT_IA_DICTIONARY || [];
  var RUBRIC_COMPETENCIES = D.RUBRIC_COMPETENCIES || [];
  var REPORT_2026 = D.REPORT_2026 || null;

  /* ------------------------------------------------------------------------
     1. ALMACENAMIENTO SEGURO (compatible con iframes y modo privado)
     ------------------------------------------------------------------------ */
  var LS_LESSONS_KEY = 'sg_aipd_senior_lessons_v3';
  var LS_CHECKS_KEY = 'sg_aipd_senior_checks_v3';
  var LS_NOTES_KEY = 'sg_aipd_senior_notes_v3';
  var LS_RUBRIC_KEY = 'sg_aipd_senior_rubric_v3';
  var LS_THEME_KEY = 'sg_aipd_theme';

  function safeGetItem(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function safeSetItem(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* En iframes con restricciones de almacenamiento, continuar en memoria */
    }
  }

  function safeSetRaw(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* memoria */ }
  }

  /* ------------------------------------------------------------------------
     2. ESTADO GLOBAL
     ------------------------------------------------------------------------ */
  var state = {
    currentView: 'home',
    curriculumMode: 'module', /* 'module' | 'lesson' */
    activeModuleId: 'M00',
    activeLessonId: 'm0-l1',
    toolFilter: 'all',
    searchQuery: '',
    videoModuleFilter: 'all',
    kitIaSubtab: 'tools',
    kitIaPhaseFilter: 'all',
    kitIaToolSearch: '',
    kitIaDictSearch: '',
    openHomeModules: ['M00'],
    completedLessons: asArray(safeGetItem(LS_LESSONS_KEY, [])),
    completedChecks: asArray(safeGetItem(LS_CHECKS_KEY, [])),
    lessonNotes: asObject(safeGetItem(LS_NOTES_KEY, {})),
    rubricScores: asObject(safeGetItem(LS_RUBRIC_KEY, {}))
  };

  function asArray(v) { return Array.isArray(v) ? v : []; }
  function asObject(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }

  function persistState() {
    safeSetItem(LS_LESSONS_KEY, state.completedLessons);
    safeSetItem(LS_CHECKS_KEY, state.completedChecks);
    safeSetItem(LS_NOTES_KEY, state.lessonNotes);
    safeSetItem(LS_RUBRIC_KEY, state.rubricScores);
    updateGlobalProgressUI();
  }

  /* ------------------------------------------------------------------------
     3. UTILIDADES
     ------------------------------------------------------------------------ */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function byId(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isDone(lessonId) { return state.completedLessons.indexOf(lessonId) !== -1; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function findModule(id) {
    var key = String(id || '').toUpperCase();
    for (var i = 0; i < CURRICULUM.length; i++) if (CURRICULUM[i].id === key) return CURRICULUM[i];
    return null;
  }

  var flatCache = null;
  function getFlatLessons() {
    if (flatCache) return flatCache;
    var result = [];
    CURRICULUM.forEach(function (mod) {
      mod.lessons.forEach(function (lesson) {
        result.push(Object.assign({}, lesson, {
          moduleId: mod.id,
          moduleCode: mod.code,
          moduleTitle: mod.title
        }));
      });
    });
    flatCache = result;
    return result;
  }

  function getTotalModuleChecks() {
    return CURRICULUM.reduce(function (acc, m) { return acc + m.checklist.length; }, 0);
  }

  var ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
  var ICON_CHEVRON = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 9l-7 7-7-7"/></svg>';

  /* Botón Copiar Prompt (Figma · Botón copiar prompt: Por defecto / Hover / Copiado) */
  function copyButtonHtml(label, attrs) {
    return '<button type="button" class="btn btn--primary btn--sm btn-copy" ' + attrs + '>' +
      '<span class="btn-copy__icon" aria-hidden="true">' +
        '<svg class="btn-copy__glyph" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>' +
        '<svg class="btn-copy__check" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>' +
      '</span>' +
      '<span class="btn-copy__label">' + escapeHtml(label) + '</span>' +
      '<span class="btn-copy__tip" aria-hidden="true">Copiado al portapapeles</span>' +
    '</button>';
  }

  var COPIED_HOLD_MS = 1600;
  function markCopied(btn) {
    if (!btn || !btn.classList || !btn.classList.contains('btn-copy')) return;
    var label = btn.querySelector('.btn-copy__label');
    if (label && !btn.hasAttribute('data-label')) btn.setAttribute('data-label', label.textContent);
    btn.setAttribute('data-state', 'copied');
    if (label) label.textContent = '¡Copiado!';
    clearTimeout(btn._copiedTimer);
    btn._copiedTimer = setTimeout(function () {
      btn.removeAttribute('data-state');
      if (label) label.textContent = btn.getAttribute('data-label');
    }, COPIED_HOLD_MS);
  }

  function setProgress(el, pct) {
    if (!el) return;
    el.setAttribute('aria-valuenow', String(pct));
    var bar = el.querySelector('.progress__bar');
    if (bar) bar.style.setProperty('--progress', String(pct / 100));
  }

  /* Re-renders: conserva el valor anterior de cada barra y la anima al nuevo
     (transform + --motion-ease-spring, definido en styles.css). */
  function snapshotProgress(root) {
    var snap = {};
    $all('[role="progressbar"][aria-label]', root).forEach(function (el) {
      snap[el.getAttribute('aria-label')] = Number(el.getAttribute('aria-valuenow')) || 0;
    });
    return snap;
  }

  function replayProgress(snap, root) {
    $all('[role="progressbar"][aria-label]', root).forEach(function (el) {
      var label = el.getAttribute('aria-label');
      var now = Number(el.getAttribute('aria-valuenow')) || 0;
      var bar = el.querySelector('.progress__bar');
      if (!bar || !(label in snap) || snap[label] === now) return;
      bar.style.setProperty('--progress', String(snap[label] / 100));
      void bar.getBoundingClientRect();
      bar.style.setProperty('--progress', String(now / 100));
    });
  }

  function restartAnimation(el, className) {
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function progressHtml(pct, label, extraClass) {
    return '<div class="progress ' + (extraClass || '') + '" role="progressbar" aria-label="' + escapeHtml(label) +
      '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><div class="progress__bar" style="--progress:' + (pct / 100) + '"></div></div>';
  }

  /* ------------------------------------------------------------------------
     4. COPIADO RESILIENTE Y TOAST
     execCommand primero (funciona dentro de iframes de Google Sites);
     clipboard API como respaldo si el navegador ya no lo admite.
     ------------------------------------------------------------------------ */
  var toastTimer = null;
  function showToast(msg) {
    var banner = byId('toast-banner');
    var label = byId('toast-message');
    if (!banner || !label) return;
    label.textContent = msg;
    banner.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { banner.hidden = true; }, 2500);
  }

  function copyText(text, feedback, onSuccess) {
    var ok = false;
    var active = document.activeElement;
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    if (active && typeof active.focus === 'function') active.focus({ preventScroll: true });

    if (ok) { showToast(feedback || 'Copiado al portapapeles'); if (onSuccess) onSuccess(); return; }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () { showToast(feedback || 'Copiado al portapapeles'); if (onSuccess) onSuccess(); },
        function () { showToast('No se pudo copiar automáticamente'); }
      );
    } else {
      showToast('No se pudo copiar automáticamente');
    }
  }

  function copyTextById(elementId, feedback, trigger) {
    var el = byId(elementId);
    if (el) copyText(el.textContent, feedback, function () { markCopied(trigger); });
  }

  /* ------------------------------------------------------------------------
     5. TEMA CLARO / OSCURO
     ------------------------------------------------------------------------ */
  function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    var btn = $('[data-action="toggle-theme"]');
    if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    if (persist) safeSetRaw(LS_THEME_KEY, theme);
  }

  function toggleTheme() {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    showToast(next === 'dark' ? 'Modo oscuro activado' : 'Modo claro activado');
  }

  function watchSystemTheme() {
    if (!window.matchMedia) return;
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var handler = function (e) {
      var saved = null;
      try { saved = window.localStorage.getItem(LS_THEME_KEY); } catch (err) { saved = null; }
      if (saved !== 'light' && saved !== 'dark') applyTheme(e.matches ? 'dark' : 'light', false);
    };
    if (mq.addEventListener) mq.addEventListener('change', handler);
    else if (mq.addListener) mq.addListener(handler);
  }

  /* ------------------------------------------------------------------------
     6. ROUTER POR HASH
     #/inicio · #/programas · #/programas/M00 · #/leccion/m0-l1
     #/videoteca · #/videoteca/M03 · #/kit-ia · #/kit-ia/diccionario
     #/generador · #/autoevaluacion · #/ia-en-diseno-2026
     ------------------------------------------------------------------------ */
  var VIEW_BY_SLUG = {
    'inicio': 'home',
    'programas': 'curriculum',
    'leccion': 'curriculum',
    'videoteca': 'videos',
    'kit-ia': 'kit-ia',
    'generador': 'prompt-studio',
    'autoevaluacion': 'assessment',
    'ia-en-diseno-2026': 'report'
  };
  var lastRouteKey = '';

  function navigate(hash) {
    if (window.location.hash === hash) {
      handleRoute();
    } else {
      window.location.hash = hash;
    }
  }

  function parseRoute() {
    var raw = (window.location.hash || '').replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    return { slug: parts[0] || 'inicio', param: parts[1] || '' };
  }

  function handleRoute() {
    var route = parseRoute();
    var view = VIEW_BY_SLUG[route.slug];
    if (!view) { navigate('#/inicio'); return; }

    if (route.slug === 'programas') {
      var mod = findModule(route.param) || findModule(state.activeModuleId) || CURRICULUM[0];
      state.curriculumMode = 'module';
      state.activeModuleId = mod.id;
    } else if (route.slug === 'leccion') {
      var target = getFlatLessons().filter(function (l) { return l.id === route.param; })[0];
      if (!target) { navigate('#/programas'); return; }
      state.curriculumMode = 'lesson';
      state.activeLessonId = target.id;
      state.activeModuleId = target.moduleId;
    } else if (route.slug === 'videoteca') {
      var vm = findModule(route.param);
      state.videoModuleFilter = vm ? vm.id : 'all';
    } else if (route.slug === 'kit-ia') {
      state.kitIaSubtab = route.param === 'diccionario' ? 'dict' : 'tools';
    }

    var routeKey = route.slug + '/' + route.param;
    var changed = routeKey !== lastRouteKey;
    lastRouteKey = routeKey;
    showView(view, changed);
  }

  function showView(viewName, scrollTop) {
    state.currentView = viewName;
    $all('[data-view-panel]').forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-view-panel') !== viewName;
    });
    $all('.nav-tab').forEach(function (tab) {
      var active = tab.getAttribute('data-view') === viewName;
      if (active) {
        tab.setAttribute('aria-current', 'page');
        var lane = tab.parentNode;
        if (lane && lane.scrollWidth > lane.clientWidth) {
          var lr = lane.getBoundingClientRect();
          var tr = tab.getBoundingClientRect();
          lane.scrollLeft += (tr.left - lr.left) - (lr.width - tr.width) / 2;
        }
      } else {
        tab.removeAttribute('aria-current');
      }
    });

    if (viewName === 'home') {
      renderHomeCover();
    } else if (viewName === 'curriculum') {
      renderSidebar();
      renderCurriculumContent();
    } else if (viewName === 'videos') {
      renderVideoFilters();
      renderVideoLibrary();
    } else if (viewName === 'kit-ia') {
      renderKitSubtabs();
      renderKitIaTools();
      renderKitIaDict();
    } else if (viewName === 'prompt-studio') {
      buildCustomPrompt();
    } else if (viewName === 'assessment') {
      renderRubric();
    } else if (viewName === 'report') {
      renderReport();
    }

    closeDrawer(false);
    updateTitle();
    if (scrollTop) window.scrollTo(0, 0);
    syncAllPills(true);
    requestReadingProgress();
  }

  /* Píldora deslizante (Figma · Pestaña de navegación / Subpestaña).
     FLIP: el tamaño final se fija al instante y solo se anima transform. */
  function syncPill(container, active, animate) {
    if (!container) return;
    var pill = null;
    for (var i = 0; i < container.children.length; i++) {
      if (container.children[i].classList.contains('tab-pill')) { pill = container.children[i]; break; }
    }
    if (!pill) {
      pill = document.createElement('span');
      pill.className = 'tab-pill';
      pill.setAttribute('aria-hidden', 'true');
      container.insertBefore(pill, container.firstChild);
      container.classList.add('has-pill');
      animate = false;
    }
    if (!active || !active.offsetWidth) { pill.style.opacity = '0'; pill._box = null; return; }
    var box = { x: active.offsetLeft, y: active.offsetTop, w: active.offsetWidth, h: active.offsetHeight };
    var prev = pill._box;
    pill.classList.add('is-instant');
    pill.style.width = box.w + 'px';
    pill.style.height = box.h + 'px';
    if (animate && prev && (prev.x !== box.x || prev.y !== box.y || prev.w !== box.w)) {
      pill.style.transform = 'translate(' + prev.x + 'px, ' + prev.y + 'px) scaleX(' + (prev.w / box.w) + ')';
      void pill.offsetWidth;
      pill.classList.remove('is-instant');
      pill.style.transform = 'translate(' + box.x + 'px, ' + box.y + 'px)';
    } else {
      pill.style.transform = 'translate(' + box.x + 'px, ' + box.y + 'px)';
      void pill.offsetWidth;
      pill.classList.remove('is-instant');
    }
    pill.style.opacity = '1';
    pill._box = box;
  }

  function syncAllPills(animate) {
    syncPill($('.nav-tabs'), $('.nav-tab[aria-current="page"]'), animate);
    syncPill($('.subtabs'), $('.subtab[aria-selected="true"]'), animate);
  }

  /* Indicador de progreso de lectura bajo la cabecera */
  var readingFrame = 0;
  function updateReadingProgress() {
    readingFrame = 0;
    var bar = $('.reading-progress__bar');
    if (!bar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.setProperty('--reading', ratio.toFixed(4));
  }
  function requestReadingProgress() {
    if (!readingFrame) readingFrame = window.requestAnimationFrame(updateReadingProgress);
  }

  function updateTitle() {
    var base = 'AI-First Product Design · Programa de Especialización Senior (2026)';
    var label = {
      home: '',
      curriculum: '',
      videos: 'Videoteca',
      'kit-ia': 'Kit IA',
      'prompt-studio': 'Generador de Prompts',
      assessment: 'Autoevaluación',
      report: 'IA en Diseño 2026'
    }[state.currentView];
    if (state.currentView === 'curriculum') {
      if (state.curriculumMode === 'lesson') {
        var l = getFlatLessons().filter(function (x) { return x.id === state.activeLessonId; })[0];
        label = l ? l.title : 'Programas';
      } else {
        var m = findModule(state.activeModuleId);
        label = m ? m.code + ' · ' + m.title : 'Programas';
      }
    }
    document.title = label ? label + ' · AI-First Product Design' : base;
  }

  /* ------------------------------------------------------------------------
     7. CAJÓN DEL TEMARIO (mobile y tablet) con foco atrapado
     ------------------------------------------------------------------------ */
  var drawerTrigger = null;
  var desktopMq = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : null;
  function isDesktop() { return desktopMq ? desktopMq.matches : window.innerWidth >= 1024; }

  function openDrawer() {
    var sb = byId('curriculum-sidebar');
    var bd = $('.drawer-backdrop');
    if (!sb || isDesktop()) return;
    drawerTrigger = document.activeElement;
    sb.classList.add('is-open');
    if (bd) bd.hidden = false;
    document.body.classList.add('is-locked');
    setMenuExpanded(true);
    var first = byId('module-search-input');
    if (first) setTimeout(function () { first.focus(); }, 50);
  }

  function closeDrawer(restoreFocus) {
    var sb = byId('curriculum-sidebar');
    var bd = $('.drawer-backdrop');
    if (!sb || !sb.classList.contains('is-open')) return;
    sb.classList.remove('is-open');
    if (bd) bd.hidden = true;
    document.body.classList.remove('is-locked');
    setMenuExpanded(false);
    if (restoreFocus !== false && drawerTrigger && drawerTrigger.focus) drawerTrigger.focus();
    drawerTrigger = null;
  }

  function setMenuExpanded(open) {
    var btn = $('[data-action="toggle-drawer"]');
    if (btn) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Cerrar temario del curso' : 'Abrir temario del curso');
    }
  }

  function toggleDrawer() {
    var sb = byId('curriculum-sidebar');
    if (state.currentView !== 'curriculum') {
      navigate(state.curriculumMode === 'lesson' ? '#/leccion/' + state.activeLessonId : '#/programas/' + state.activeModuleId);
      setTimeout(openDrawer, 0);
      return;
    }
    if (sb && sb.classList.contains('is-open')) closeDrawer(); else openDrawer();
  }

  /* ------------------------------------------------------------------------
     8. MODALES (foco atrapado, ESC, clic fuera, retorno del foco)
     ------------------------------------------------------------------------ */
  var modalTrigger = null;
  var openModalId = null;

  function openModal(id) {
    var modal = byId(id);
    if (!modal) return;
    modalTrigger = document.activeElement;
    openModalId = id;
    modal.hidden = false;
    document.body.classList.add('is-locked');
    var focusable = getFocusable(modal);
    if (focusable.length) focusable[0].focus();
  }

  function closeModal(id) {
    var modal = byId(id || openModalId);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    openModalId = null;
    document.body.classList.remove('is-locked');
    if (modalTrigger && modalTrigger.focus && document.body.contains(modalTrigger)) modalTrigger.focus();
    modalTrigger = null;
  }

  function getFocusable(root) {
    return $all('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }

  function trapFocus(e, root) {
    var items = getFocusable(root);
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------------------
     9. PROGRESO GLOBAL
     ------------------------------------------------------------------------ */
  function updateGlobalProgressUI() {
    var flat = getFlatLessons();
    var total = flat.length;
    var done = state.completedLessons.filter(function (id) { return flat.some(function (l) { return l.id === id; }); }).length;
    var pct = total > 0 ? Math.round((done / total) * 100) : 0;
    var text = pct + '% (' + done + '/' + total + ')';

    $all('[data-progress-text]').forEach(function (el) { el.textContent = text; });
    $all('[data-progress-bar]').forEach(function (el) { setProgress(el, pct); });

    var heroCta = $('[data-cta="hero"]');
    var cardCta = $('[data-cta="card"]');
    if (done > 0 && done < total) {
      if (heroCta) heroCta.textContent = 'Continuar donde quedaste';
      if (cardCta) cardCta.textContent = 'Continuar (' + pct + '% completado)';
    } else if (done === total && total > 0) {
      if (heroCta) heroCta.textContent = 'Repasar el programa';
      if (cardCta) cardCta.textContent = 'Programa completado ✓';
    } else {
      if (heroCta) heroCta.textContent = 'Comenzar el programa ahora';
      if (cardCta) cardCta.textContent = 'Entrar al Módulo 00';
    }

    var modChecksTotal = getTotalModuleChecks();
    var modChecksDone = state.completedChecks.filter(function (id) { return id.indexOf('-chk-') !== -1; }).length;
    var notesCount = Object.keys(state.lessonNotes).filter(function (k) { return String(state.lessonNotes[k] || '').trim().length > 0; }).length;
    var sl = byId('summary-lessons-count');
    var sc = byId('summary-checks-count');
    var sn = byId('summary-notes-count');
    if (sl) sl.textContent = done + ' / ' + total;
    if (sc) sc.textContent = modChecksDone + ' / ' + modChecksTotal;
    if (sn) sn.textContent = String(notesCount);
  }

  function startOrResumeCourse() {
    var next = getFlatLessons().filter(function (l) { return !isDone(l.id); })[0];
    navigate(next ? '#/leccion/' + next.id : '#/programas/M00');
  }

  /* ------------------------------------------------------------------------
     10. INICIO · ACORDEÓN DEL TEMARIO Y CAPSTONE
     ------------------------------------------------------------------------ */
  function toggleCapstone(btn) {
    var panel = byId('capstone-roadmap-panel');
    var label = $('[data-capstone-label]');
    if (!panel) return;
    var willOpen = panel.hidden;
    panel.hidden = !willOpen;
    btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    if (label) label.textContent = willOpen ? 'Ocultar ruta' : 'Ver ruta paso a paso';
  }

  function toggleHomeModule(moduleId) {
    var idx = state.openHomeModules.indexOf(moduleId);
    if (idx === -1) state.openHomeModules.push(moduleId);
    else state.openHomeModules.splice(idx, 1);
    /* Actualización en el sitio: el chevron rota (transform) y el cuerpo entra
       con motion-fade-down, sin re-renderizar el acordeón completo. */
    var isOpen = idx === -1;
    var mod = findModule(moduleId);
    var btns = $all('[data-action="toggle-home-module"][data-id="' + moduleId + '"]', byId('home-curriculum-accordion'));
    if (!mod || !btns.length) { renderHomeCover(); return; }
    btns.forEach(function (b) {
      b.setAttribute('aria-expanded', String(isOpen));
      if (b.classList.contains('icon-btn')) b.setAttribute('aria-label', (isOpen ? 'Ocultar' : 'Desplegar') + ' lecciones de ' + mod.code);
    });
    var card = btns[0].closest('.module-card');
    var body = byId('home-mod-' + moduleId);
    if (isOpen && !body && card) card.insertAdjacentHTML('beforeend', homeModuleBodyHtml(mod));
    else if (!isOpen && body) body.parentNode.removeChild(body);
  }

  function homeModuleBodyHtml(mod) {
    return '<div class="module-card__body" id="home-mod-' + mod.id + '">' + mod.lessons.map(function (l, idx) {
      var done = isDone(l.id);
      return '' +
        '<a class="lesson-row" href="#/leccion/' + l.id + '">' +
          '<span class="lesson-row__main">' +
            '<span class="num ' + (done ? 'num--done' : '') + '">' + (done ? '✓<span class="visually-hidden"> Completada:</span>' : pad2(idx + 1)) + '</span>' +
            '<span class="lesson-row__title">' + escapeHtml(l.title) + '</span>' +
          '</span>' +
          '<span class="t-mono-meta c-secondary lesson-row__meta">⏱ ' + escapeHtml(l.duration) + '</span>' +
        '</a>';
    }).join('') + '</div>';
  }

  function renderHomeCover() {
    var acc = byId('home-curriculum-accordion');
    if (!acc) return;
    acc.innerHTML = CURRICULUM.map(function (mod) {
      var isOpen = state.openHomeModules.indexOf(mod.id) !== -1;
      var guide = MODULE_DEEP_GUIDES[mod.id];
      var doneCount = mod.lessons.filter(function (l) { return isDone(l.id); }).length;
      var bodyId = 'home-mod-' + mod.id;
      return '' +
        '<article class="card module-card">' +
          '<div class="module-card__head">' +
            '<button type="button" class="module-card__toggle" data-action="toggle-home-module" data-id="' + mod.id + '" aria-expanded="' + isOpen + '" aria-controls="' + bodyId + '">' +
              '<span class="cluster">' +
                '<span class="badge badge--brand-soft">' + escapeHtml(mod.code) + '</span>' +
                '<span class="t-mono-meta c-secondary">' + mod.lessons.length + ' lecciones · ' + doneCount + '/' + mod.lessons.length + ' completadas</span>' +
              '</span>' +
              '<span class="t-h3 module-card__title">' + escapeHtml(mod.title) + '</span>' +
              '<span class="t-body-sm c-secondary">' + escapeHtml(guide ? guide.overview : '') + '</span>' +
            '</button>' +
            '<div class="module-card__actions">' +
              '<a class="btn btn--outline btn--sm" href="#/programas/' + mod.id + '">Abrir módulo</a>' +
              '<button type="button" class="icon-btn" data-action="toggle-home-module" data-id="' + mod.id + '" aria-expanded="' + isOpen + '" aria-controls="' + bodyId + '" aria-label="' + (isOpen ? 'Ocultar' : 'Desplegar') + ' lecciones de ' + escapeHtml(mod.code) + '">' + ICON_CHEVRON + '</button>' +
            '</div>' +
          '</div>' +
          (isOpen ? homeModuleBodyHtml(mod) : '') +
        '</article>';
    }).join('');
  }

  /* ------------------------------------------------------------------------
     INFORME · IA EN DISEÑO 2026 (contenido estático: se pinta una sola vez)
     ------------------------------------------------------------------------ */
  function richText(str) {
    return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, '<strong class="c-primary">$1</strong>');
  }

  function trendRowHtml(t) {
    var diff = t.now - t.prev;
    var bar = function (value, mod) {
      return '<span class="trend-bar ' + mod + '" style="--value:' + value + '%"></span>';
    };
    return '<tr>' +
      '<th scope="row"><span class="t-body">' + richText(t.label) + '</span>' +
        '<span class="trend-bars" aria-hidden="true">' + bar(t.prev, 'trend-bar--prev') + bar(t.now, '') + '</span></th>' +
      '<td class="t-mono-meta c-secondary">' + (t.approx ? '≈' : '') + t.prev + '%</td>' +
      '<td class="t-mono-label">' + t.now + '%</td>' +
      '<td class="t-mono-meta c-secondary">' + (diff > 0 ? '+' : '−') + Math.abs(diff) + ' pts</td>' +
    '</tr>';
  }

  function reportSectionHtml(sec, intro, note) {
    var links = sec.modules.map(findModule).filter(Boolean).map(function (m) {
      return '<a class="btn btn--outline btn--sm report-module" href="#/programas/' + m.id + '">' + escapeHtml(m.id + ' · ' + m.title) + '</a>';
    }).join('');
    return '<div class="stack stack--sm">' +
        (intro ? '<h3 class="t-h4">' + escapeHtml(intro) + '</h3>' : '') +
        '<ul class="report-stats">' + sec.stats.map(function (s) {
          return '<li class="stat"><span class="t-score-sm">' + escapeHtml(s.value) + '</span><span class="t-body-sm c-secondary">' + escapeHtml(s.label) + '</span></li>';
        }).join('') + '</ul>' +
        (note ? '<p class="t-body-sm c-secondary measure">' + escapeHtml(note) + '</p>' : '') +
      '</div>' +
      '<ul class="bullet-list t-body c-secondary measure">' + sec.points.map(function (p) { return '<li>' + richText(p) + '</li>'; }).join('') + '</ul>' +
      '<div class="callout callout--brand stack stack--sm"><h3 class="t-h4">En la práctica</h3>' +
        sec.practice.map(function (p) { return '<p class="t-body measure">' + richText(p) + '</p>'; }).join('') + '</div>' +
      '<div class="cluster"><span class="t-label-sm c-secondary">Profundiza en:</span>' + links + '</div>';
  }

  var reportRendered = false;
  function renderReport() {
    if (reportRendered || !REPORT_2026) return;
    var R = REPORT_2026;
    byId('report-trends').innerHTML = R.trends.map(trendRowHtml).join('');
    byId('report-autonomy').innerHTML = R.autonomy.map(function (a) {
      return '<li class="autonomy__step"><span class="t-score-sm">' + a.value + '%</span>' +
        '<span class="trend-bars" aria-hidden="true"><span class="trend-bar" style="--value:' + a.value + '%"></span></span>' +
        '<span class="t-label">' + escapeHtml(a.title) + '</span><span class="t-body-sm c-secondary">' + escapeHtml(a.desc) + '</span></li>';
    }).join('');
    byId('report-orchestrate').innerHTML = reportSectionHtml(R.sections.orchestrate, 'Entre quienes orquestan',
      'Con 125 respuestas, quienes se quedaron en el chat (7%) son unas 9 personas y quienes orquestan (21%), unas 26. Toma la comparación como una señal, no como una prueba de causa y efecto.');
    byId('report-builders').innerHTML = reportSectionHtml(R.sections.builders, 'Qué entrega cada diseñador');
    byId('report-market').innerHTML = reportSectionHtml(R.sections.market);
    byId('report-pillars').innerHTML = R.pillars.map(function (p, i) {
      return '<li class="outcome"><span class="num num--lg" aria-hidden="true">' + (i + 1) + '</span>' +
        '<div class="stack stack--xs"><h3 class="t-h4">' + escapeHtml(p.title) + '</h3><p class="t-body c-secondary measure">' + escapeHtml(p.desc) + '</p></div></li>';
    }).join('');
    reportRendered = true;
  }

  /* ------------------------------------------------------------------------
     11. PROGRAMAS · SIDEBAR
     ------------------------------------------------------------------------ */
  var TOOL_FILTERS = ['all', 'Setup Entorno', 'Context & Estrategia', 'AI Research', 'Diseño para IA', 'Figma MCP', 'Design Systems', 'Vibecoding & Deploy'];

  function renderToolFilters() {
    var bar = byId('tool-filter-bar');
    if (!bar) return;
    bar.innerHTML = TOOL_FILTERS.map(function (t) {
      return '<button type="button" class="chip chip--sm" data-action="set-tool-filter" data-value="' + escapeHtml(t) + '" aria-pressed="' + (state.toolFilter === t) + '">' + escapeHtml(t === 'all' ? 'Todos' : t) + '</button>';
    }).join('');
  }

  function renderSidebar() {
    renderToolFilters();
    var container = byId('sidebar-modules-list');
    if (!container) return;
    var q = state.searchQuery.trim().toLowerCase();
    var html = '';
    var totalMatched = 0;

    CURRICULUM.forEach(function (mod) {
      var lessons = mod.lessons.filter(function (l) {
        var matchTool = state.toolFilter === 'all' || l.tools.indexOf(state.toolFilter) !== -1;
        var hay = (mod.code + ' ' + mod.title + ' ' + l.title + ' ' + l.summary + ' ' + l.tools.join(' ')).toLowerCase();
        return matchTool && (!q || hay.indexOf(q) !== -1);
      });
      if (!lessons.length) return;
      totalMatched += lessons.length;
      var modDone = mod.lessons.filter(function (l) { return isDone(l.id); }).length;
      var isModActive = state.curriculumMode === 'module' && state.activeModuleId === mod.id;

      html += '' +
        '<div class="sidebar-module">' +
          '<a class="sidebar-module__btn" href="#/programas/' + mod.id + '"' + (isModActive ? ' aria-current="page"' : '') + '>' +
            '<span class="sidebar-module__row">' +
              '<span class="t-eyebrow c-brand">' + escapeHtml(mod.code) + ' · Inicio</span>' +
              '<span class="t-mono-meta c-secondary">' + modDone + '/' + mod.lessons.length + '</span>' +
            '</span>' +
            '<span class="t-label-sm">' + escapeHtml(mod.title) + '</span>' +
          '</a>' +
          '<ul class="sidebar-lessons">' + lessons.map(function (l) {
            var done = isDone(l.id);
            var active = state.curriculumMode === 'lesson' && state.activeLessonId === l.id;
            return '<li><a class="sidebar-lesson' + (done ? ' is-done' : '') + '" href="#/leccion/' + l.id + '"' + (active ? ' aria-current="page"' : '') + '>' +
              '<span class="sidebar-lesson__status">' + (done ? ICON_CHECK + '<span class="visually-hidden">Completada:</span>' : '') + '</span>' +
              '<span>' + escapeHtml(l.title) + '</span></a></li>';
          }).join('') + '</ul>' +
        '</div>';
    });

    if (!totalMatched) {
      html = '' +
        '<div class="empty-state">' +
          '<p class="t-label-sm">No se encontraron lecciones</p>' +
          '<p class="t-caption c-secondary">Intenta con otro término o limpia los filtros activos.</p>' +
          '<button type="button" class="btn-compact btn-compact--soft" data-action="reset-sidebar-filters">Limpiar filtros</button>' +
        '</div>';
    }
    container.innerHTML = html;
  }

  function resetSidebarFilters() {
    state.toolFilter = 'all';
    state.searchQuery = '';
    var input = byId('module-search-input');
    if (input) input.value = '';
    renderSidebar();
  }

  function renderCurriculumContent() {
    if (state.curriculumMode === 'module') renderModuleOverview();
    else renderActiveLesson();
  }

  /* ------------------------------------------------------------------------
     12. CONTENIDO PROFUNDO POR LECCIÓN (misma lógica que el HTML original)
     ------------------------------------------------------------------------ */
  function renderInfographic(steps, subtitle) {
    var safeSteps = (steps && steps.length === 4) ? steps : ['Entrada', 'Proceso IA', 'Validación', 'Resultado'];
    return '' +
      '<figure class="inverse-panel infographic stack" aria-label="' + escapeHtml(subtitle || 'Diagrama de arquitectura') + '">' +
        '<figcaption class="infographic__head">' +
          '<span class="t-eyebrow c-brand-inverse">INFOGRAFÍA DE ARQUITECTURA</span>' +
          '<span class="t-caption c-on-inverse-secondary">' + escapeHtml(subtitle || '') + '</span>' +
        '</figcaption>' +
        '<ol class="infographic__steps">' + safeSteps.map(function (label, idx) {
          return '<li class="infographic__step"><span class="infographic__num">0' + (idx + 1) + '</span><span>' + escapeHtml(label) + '</span></li>';
        }).join('') + '</ol>' +
      '</figure>';
  }

  function buildLessonDeepContent(lesson, mod) {
    var modGuide = MODULE_DEEP_GUIDES[mod.id] || MODULE_DEEP_GUIDES.M00;
    var kp0 = lesson.keyPoints[0] ? lesson.keyPoints[0].title : 'Definir entrada';
    var kp1 = lesson.keyPoints[1] ? lesson.keyPoints[1].title : 'Ejecutar flujo IA';

    var svgSteps = ['Contexto & KPI', kp0.split(':')[0].slice(0, 20), kp1.split(':')[0].slice(0, 20), 'Criterio Senior'];

    var stages = [
      { stage: 'Etapa 1 · Entrada', input: lesson.tools.join(' + '), execution: kp0, quality: 'Datos limpios, KPI explícito y restricciones documentadas.' },
      { stage: 'Etapa 2 · Ejecución IA', input: 'Prompt estructurado', execution: lesson.iaVsHuman.ia, quality: 'Salida trazable, escaneable y sin suposiciones ocultas.' },
      { stage: 'Etapa 3 · Criterio Senior', input: 'Borrador generado', execution: lesson.iaVsHuman.human, quality: 'Evita: ' + lesson.commonMistake }
    ];

    var syntheticExample = {
      context: 'Equipo de producto B2C aplicando "' + lesson.title + '" en un sprint de 2 semanas para mejorar autoservicio digital.',
      data: 'Línea base: 18.000 sesiones mensuales en flujo crítico, 34% de abandono y meta de CES <= 2,5/7.',
      flow: 'La IA ejecuta: ' + lesson.iaVsHuman.ia + ' Luego el diseñador senior decide: ' + lesson.iaVsHuman.human,
      result: 'Se redujo el tiempo de análisis/diseño en un 60%, evitando el error típico (' + lesson.commonMistake.toLowerCase() + ') y dejando un entregable listo para validar.'
    };

    var lab = {
      objective: lesson.objective,
      steps: [
        'Prepara el contexto mínimo de tu iniciativa (KPI, segmento y restricciones) aplicando "' + kp0 + '".',
        'Copia y ejecuta el prompt de esta lección ("' + lesson.promptTitle + '") sobre un caso real o el Capstone de Facturación.',
        'Audita la respuesta con criterio humano senior: corrige supuestos y verifica que evitas "' + lesson.commonMistake + '".'
      ],
      deliverable: 'Artefacto documentado en Markdown/Figma correspondiente a "' + lesson.title + '" guardado en tu carpeta del proyecto.',
      criteria: [
        'La salida está conectada explícitamente a un KPI medible y a restricciones reales.',
        'Separé claramente qué generó la IA y qué validé o ajusté con criterio humano.',
        'El entregable es claro y reutilizable por PM, Ingeniería o QA sin explicaciones extra.'
      ]
    };

    var lessonVideos = VIDEO_LIBRARY.filter(function (v) { return v.lessonId === lesson.id; });
    var playlist = lessonVideos.length ? lessonVideos : VIDEO_LIBRARY.filter(function (v) { return v.module === mod.id; }).slice(0, 2);

    return {
      svgSteps: svgSteps,
      svgSubtitle: mod.code + ' · Flujo Operativo de la Lección',
      stages: stages,
      role: {
        scenario: 'Debes aplicar "' + lesson.title + '" frente a tu Product Trio con tiempo acotado en el sprint.',
        reactive: lesson.commonMistake,
        seniorSteps: [
          'Aterriza el objetivo: ' + lesson.objective,
          'Delega a la IA solo la aceleración operativa: ' + lesson.iaVsHuman.ia,
          'Retén la decisión estratégica: ' + lesson.iaVsHuman.human
        ],
        quote: '"Usamos IA para acelerar el trabajo mecánico en ' + lesson.title.split(':')[0] + ', pero cada decisión final queda respaldada por evidencia y criterio de negocio."'
      },
      syntheticExample: syntheticExample,
      lab: lab,
      playlist: playlist,
      modGuide: modGuide
    };
  }

  /* Bloques reutilizables */
  function sectionHead(eyebrow, eyebrowClass, title, titleClass, aside) {
    return '<div class="split">' +
      '<div class="stack stack--xs">' +
        '<span class="t-eyebrow ' + (eyebrowClass || 'c-brand') + '">' + eyebrow + '</span>' +
        (title ? '<h2 class="' + (titleClass || 't-h3') + '">' + title + '</h2>' : '') +
      '</div>' + (aside ? '<div class="split__aside">' + aside + '</div>' : '') +
    '</div>';
  }

  function stagesHtml(stages, titleClass) {
    return '<div class="grid grid--3">' + stages.map(function (st) {
      return '<div class="panel stage">' +
        '<h3 class="t-label-sm-strong ' + (titleClass || '') + '">' + escapeHtml(st.stage) + '</h3>' +
        '<p class="t-body-sm c-secondary"><strong class="c-primary">Entrada:</strong> ' + escapeHtml(st.input) + '</p>' +
        '<p class="t-body-sm c-secondary"><strong class="c-primary">Ejecución:</strong> ' + escapeHtml(st.execution) + '</p>' +
        '<p class="t-body-sm callout callout--success callout--sm"><strong>Calidad:</strong> ' + escapeHtml(st.quality) + '</p>' +
      '</div>';
    }).join('') + '</div>';
  }

  /* Checklist con barra de avance propia (Figma · Ítem de checklist + Barra de progreso) */
  /* Glosario interactivo (Figma · Popover de glosario: Oculto / Visible).
     Enlaza la primera aparición de cada término del glosario del módulo. */
  var termSeq = 0;
  function glossaryLinker(mod) {
    var guide = MODULE_DEEP_GUIDES[mod.id];
    var letters = 'A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ';
    var pending = (guide && guide.glossary ? guide.glossary : []).map(function (g) {
      return { base: g.term.replace(/\s*\(.*\)\s*$/, ''), term: g.term, desc: g.desc };
    }).filter(function (g) { return g.base.length > 2; })
      .sort(function (a, b) { return b.base.length - a.base.length; });
    return function (text) {
      var html = escapeHtml(text);
      var slots = [];
      pending = pending.filter(function (g) {
        var needle = escapeHtml(g.base).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        var m = new RegExp('(^|[^' + letters + '])(' + needle + ')(?![' + letters + '])').exec(html);
        if (!m) return true;
        var id = 'term-pop-' + (++termSeq);
        slots.push('<span class="term-wrap">' +
          '<button type="button" class="term" data-action="toggle-term" aria-expanded="false" aria-controls="' + id + '">' + m[2] + '</button>' +
          '<span class="term-popover" id="' + id + '" role="note">' +
            '<span class="t-eyebrow c-brand">Glosario · ' + escapeHtml(mod.id) + '</span>' +
            '<strong class="t-label-sm-strong">' + escapeHtml(g.term) + '</strong>' +
            '<span class="t-body-sm c-secondary">' + escapeHtml(g.desc) + '</span>' +
          '</span></span>');
        html = html.slice(0, m.index + m[1].length) + '\u0000' + (slots.length - 1) + '\u0000' + html.slice(m.index + m[0].length);
        return false;
      });
      return html.replace(/\u0000(\d+)\u0000/g, function (_, i) { return slots[Number(i)]; });
    };
  }

  function closeTerms(except) {
    $all('.term[aria-expanded="true"]').forEach(function (btn) {
      if (btn === except) return;
      btn.setAttribute('aria-expanded', 'false');
      var pop = byId(btn.getAttribute('aria-controls'));
      if (pop) pop.removeAttribute('data-open');
    });
  }

  function toggleTerm(btn) {
    var pop = byId(btn.getAttribute('aria-controls'));
    if (!pop) return;
    var willOpen = btn.getAttribute('aria-expanded') !== 'true';
    closeTerms(btn);
    if (willOpen) {
      /* Mantiene el popover dentro del viewport en mobile */
      pop.style.setProperty('--term-shift', '0px');
      var r = pop.getBoundingClientRect();
      var margin = 16;
      var overflow = r.left + pop.offsetWidth - (document.documentElement.clientWidth - margin);
      pop.style.setProperty('--term-shift', overflow > 0 ? (-Math.min(overflow, r.left - margin)) + 'px' : '0px');
      pop.setAttribute('data-open', 'true');
    } else {
      pop.removeAttribute('data-open');
    }
    btn.setAttribute('aria-expanded', String(willOpen));
  }

  function checklistHtml(items, label) {
    var done = items.filter(function (it) { return state.completedChecks.indexOf(it.id) !== -1; }).length;
    var pct = items.length ? Math.round((done / items.length) * 100) : 0;
    return '<div class="stack stack--sm" data-checklist>' +
      '<div class="checklist-progress">' +
        '<div class="cluster justify-between"><span class="t-caption c-secondary">Avance</span>' +
        '<span class="t-mono-label c-success" data-checklist-text>' + done + '/' + items.length + '</span></div>' +
        progressHtml(pct, label) +
      '</div>' +
      '<ul class="stack stack--sm">' + items.map(function (it) { return checkItemHtml(it.id, it.text, 'toggle-check'); }).join('') + '</ul>' +
    '</div>';
  }

  function checkItemHtml(id, text, action) {
    var checked = state.completedChecks.indexOf(id) !== -1;
    return '<li><label class="check-item' + (checked ? ' is-checked' : '') + '">' +
      '<input type="checkbox" data-action="' + action + '" data-id="' + escapeHtml(id) + '"' + (checked ? ' checked' : '') + ' />' +
      '<span class="t-body check-item__text">' + escapeHtml(text) + '</span>' +
    '</label></li>';
  }

  function ytActions(v, inverse) {
    return '<a class="btn-compact btn-compact--youtube" href="' + escapeHtml(v.url) + '" target="_blank" rel="noopener noreferrer">YouTube ↗<span class="visually-hidden"> (abre en una pestaña nueva)</span></a>' +
      '<button type="button" class="btn-compact ' + (inverse ? 'btn-compact--inverse' : 'btn-compact--outline') + '" data-action="copy-link" data-url="' + escapeHtml(v.url) + '">Copiar link</button>';
  }

  /* ------------------------------------------------------------------------
     13. PÁGINA PRINCIPAL DE MÓDULO
     ------------------------------------------------------------------------ */
  function renderModuleOverview() {
    var container = byId('lesson-main-content');
    if (!container) return;
    var mod = findModule(state.activeModuleId) || CURRICULUM[0];
    var g = MODULE_DEEP_GUIDES[mod.id] || MODULE_DEEP_GUIDES.M00;
    var doneCount = mod.lessons.filter(function (l) { return isDone(l.id); }).length;
    var pct = mod.lessons.length ? Math.round((doneCount / mod.lessons.length) * 100) : 0;
    var firstPending = mod.lessons.filter(function (l) { return !isDone(l.id); })[0] || mod.lessons[0];

    container.innerHTML = '' +
      /* Portada del módulo */
      '<article class="card stack">' +
        '<div class="cluster justify-between">' +
          '<span class="badge badge--brand-soft">' + escapeHtml(mod.code) + ' · PÁGINA PRINCIPAL</span>' +
          '<span class="t-mono-label c-success">' + pct + '% completado (' + doneCount + '/' + mod.lessons.length + ')</span>' +
        '</div>' +
        '<h1 class="t-h1">' + escapeHtml(mod.title) + '</h1>' +
        '<p class="t-body-lg c-secondary">' + escapeHtml(g.overview) + '</p>' +
        progressHtml(pct, 'Avance de ' + mod.code) +
        '<div class="cluster">' +
          '<a class="btn btn--neutral" href="#/leccion/' + firstPending.id + '"><span>' + (doneCount > 0 ? 'Continuar lección pendiente' : 'Comenzar primera lección') + '</span><span aria-hidden="true">→</span></a>' +
          '<a class="btn btn--outline" href="#/videoteca/' + mod.id + '">Ver videos en Videoteca</a>' +
        '</div>' +
      '</article>' +

      /* Índice de lecciones */
      '<section class="card card--compact stack">' +
        sectionHead('Ruta de Estudio', 'c-brand', 'Lecciones de ' + escapeHtml(mod.code)) +
        '<div class="stack stack--sm">' + mod.lessons.map(function (l, idx) {
          var done = isDone(l.id);
          return '<a class="lesson-row lesson-row--detail" href="#/leccion/' + l.id + '">' +
            '<span class="lesson-row__main">' +
              '<span class="num ' + (done ? 'num--done' : 'num--outline') + '">' + (done ? '✓<span class="visually-hidden"> Completada:</span>' : pad2(idx + 1)) + '</span>' +
              '<span class="stack stack--xs"><span class="t-label">' + escapeHtml(l.title) + '</span><span class="t-body-sm c-secondary line-clamp-2">' + escapeHtml(l.objective) + '</span></span>' +
            '</span>' +
            '<span class="t-mono-meta c-secondary lesson-row__meta">⏱ ' + escapeHtml(l.duration) + '</span>' +
          '</a>';
        }).join('') + '</div>' +
      '</section>' +

      renderInfographic(g.svgSteps, g.svgSubtitle) +

      /* Desglose operativo */
      '<section class="card card--compact stack">' +
        sectionHead('Desglose Operativo del Módulo', 'c-brand', 'Entrada → Ejecución Técnica → Criterio de Calidad') +
        stagesHtml(g.architectureStages, 'c-brand') +
      '</section>' +

      /* Comportamiento del rol */
      '<section class="card card--compact stack">' +
        sectionHead('Comportamiento del Rol en Acción', 'c-success', 'Cómo actúa un Senior Product Designer en ' + escapeHtml(mod.code)) +
        '<p class="panel t-body"><strong>Escenario:</strong> ' + escapeHtml(g.roleBehavior.scenario) + '</p>' +
        '<div class="grid grid--2">' +
          '<div class="callout callout--danger stack stack--xs"><span class="t-eyebrow c-danger">Enfoque Reactivo (Evitar)</span><p class="t-body">' + escapeHtml(g.roleBehavior.reactive) + '</p></div>' +
          '<div class="callout callout--success stack stack--xs"><span class="t-eyebrow c-success">Comportamiento Senior IA-First</span><ul class="bullet-list t-body">' +
            g.roleBehavior.seniorSteps.map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
        '<blockquote class="quote t-body"><span class="t-eyebrow quote__label">INTERVENCIÓN MODELO ANTE STAKEHOLDERS</span>' + escapeHtml(g.roleBehavior.sampleQuote) + '</blockquote>' +
      '</section>' +

      /* Playlist del módulo */
      '<section class="card card--compact stack">' +
        sectionHead('Playlist del Módulo · 100% Español', 'c-success', 'Recursos Audiovisuales Desglosados por Lección', 't-h3',
          '<a class="btn-compact btn-compact--outline" href="#/videoteca/' + mod.id + '">Abrir Videoteca</a>') +
        '<div class="stack">' + mod.lessons.map(function (l, idx) {
          var vids = buildLessonDeepContent(l, mod).playlist;
          return '<div class="panel stack stack--sm">' +
            '<div class="split split--inline">' +
              '<span class="t-label-sm">L0' + (idx + 1) + ' · ' + escapeHtml(l.title) + '</span>' +
              '<a class="btn-compact btn-compact--link" href="#/leccion/' + l.id + '">Ir a lección →</a>' +
            '</div>' +
            '<div class="stack stack--sm">' + vids.map(function (v) {
              return '<div class="video-row">' +
                '<div class="video-row__info stack stack--xs"><span class="t-label-sm">' + escapeHtml(v.title) + '</span>' +
                '<span class="t-caption c-secondary">' + escapeHtml(v.channel) + ' · ⏱ ' + escapeHtml(v.duration) + ' · ' + escapeHtml(v.takeaway) + '</span></div>' +
                '<div class="video-row__actions">' + ytActions(v, false) + '</div>' +
              '</div>';
            }).join('') + '</div>' +
          '</div>';
        }).join('') + '</div>' +
      '</section>' +

      /* Checklist del módulo */
      '<section class="card card--compact stack">' +
        sectionHead('Checklist del Módulo', 'c-brand', escapeHtml(mod.checklistTitle), 't-h3', '<span class="t-caption c-secondary">Persistente</span>') +
        checklistHtml(mod.checklist.map(function (text, cIdx) {
          return { id: mod.id + '-chk-' + cIdx, text: text };
        }), 'Avance del checklist de ' + mod.code) +
      '</section>' +

      /* Glosario */
      '<section class="card card--compact stack">' +
        sectionHead('Glosario del Módulo', 'c-brand', 'Términos Técnicos y Siglas de ' + escapeHtml(mod.code), 't-h3',
          '<button type="button" class="btn-compact btn-compact--outline" data-action="copy-glossary" data-id="' + mod.id + '">Copiar glosario</button>') +
        '<div class="stack stack--sm">' + g.glossary.map(function (item) {
          return '<details class="glossary-item"><summary class="t-body">' +
            '<span>' + escapeHtml(item.term) + '</span>' + ICON_CHEVRON + '</summary>' +
            '<p class="glossary-item__desc t-body c-secondary">' + escapeHtml(item.desc) + '</p></details>';
        }).join('') + '</div>' +
      '</section>';
  }

  /* ------------------------------------------------------------------------
     14. LECCIÓN (orden visual obligatorio del documento maestro)
     ------------------------------------------------------------------------ */
  function renderActiveLesson() {
    var container = byId('lesson-main-content');
    if (!container) return;
    var flat = getFlatLessons();
    var idx = -1;
    for (var i = 0; i < flat.length; i++) if (flat[i].id === state.activeLessonId) { idx = i; break; }
    if (idx === -1) return;

    var lesson = flat[idx];
    var mod = findModule(lesson.moduleId);
    var done = isDone(lesson.id);
    var prev = idx > 0 ? flat[idx - 1] : null;
    var next = idx < flat.length - 1 ? flat[idx + 1] : null;
    var g = buildLessonDeepContent(lesson, mod);
    var savedNote = state.lessonNotes[lesson.id] || '';
    var linkTerms = glossaryLinker(mod);

    container.innerHTML = '' +
      /* 1. Retorno + cabecera */
      '<div class="split split--inline">' +
        '<a class="btn-compact btn-compact--outline" href="#/programas/' + mod.id + '">← Página principal de ' + mod.id + '</a>' +
        '<span class="t-mono-meta c-secondary">Lección ' + (idx + 1) + ' de ' + flat.length + '</span>' +
      '</div>' +

      '<article class="card stack">' +
        '<div class="cluster justify-between">' +
          '<span class="cluster"><span class="badge badge--brand-soft">' + escapeHtml(lesson.moduleCode) + '</span><span class="t-body-sm c-secondary">' + escapeHtml(lesson.moduleTitle) + '</span></span>' +
          '<span class="badge badge--neutral">⏱ ' + escapeHtml(lesson.duration) + '</span>' +
        '</div>' +
        '<h1 class="t-h1">' + escapeHtml(lesson.title) + '</h1>' +
        '<div class="callout callout--brand stack stack--xs"><span class="t-eyebrow c-brand">Objetivo de aprendizaje</span><p class="t-body">' + linkTerms(lesson.objective) + '</p></div>' +
        '<p class="t-body-lg c-secondary">' + linkTerms(lesson.summary) + '</p>' +
        '<div class="split card__footer align-center">' +
          '<div class="cluster cluster--tight">' + lesson.tools.map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('') + '</div>' +
          '<button type="button" class="btn ' + (done ? 'btn--success' : 'btn--neutral') + ' btn--sm split__aside" data-action="toggle-lesson" data-id="' + lesson.id + '" aria-pressed="' + done + '">' +
            (done ? ICON_CHECK + '<span>Lección completada</span>' : '<span>○</span><span>Marcar como completada</span>') +
          '</button>' +
        '</div>' +
      '</article>' +

      /* 2. Criterio técnico */
      '<section class="stack" aria-labelledby="kp-title">' +
        '<h2 id="kp-title" class="t-overline">Criterio Técnico &amp; Arquitectura</h2>' +
        '<div class="stack stack--sm">' + lesson.keyPoints.map(function (kp, i) {
          return '<div class="keypoint"><span class="num">0' + (i + 1) + '</span><h3 class="t-h4 keypoint__title">' + escapeHtml(kp.title) + '</h3>' +
            '<p class="t-body c-secondary keypoint__detail">' + linkTerms(kp.detail) + '</p></div>';
        }).join('') + '</div>' +
      '</section>' +

      /* 3. Infografía + 4. Desglose */
      renderInfographic(g.svgSteps, g.svgSubtitle) +
      '<section class="card card--compact stack">' +
        '<h2 class="t-eyebrow c-brand">Desglose Operativo de esta Lección</h2>' +
        stagesHtml(g.stages) +
      '</section>' +

      /* 5. IA vs humano + error común */
      '<section class="grid grid--2">' +
        '<div class="card card--sm stack stack--xs"><span class="t-eyebrow c-brand">Qué ejecuta la IA</span><p class="t-body">' + escapeHtml(lesson.iaVsHuman.ia) + '</p></div>' +
        '<div class="callout callout--success callout--card stack stack--xs"><span class="t-eyebrow c-success">Qué decide el Criterio Humano Senior</span><p class="t-body">' + escapeHtml(lesson.iaVsHuman.human) + '</p></div>' +
        '<div class="callout callout--warning callout--row grid__full"><span class="t-mono-label c-warning nowrap">⚠ ERROR COMÚN:</span><p class="t-body">' + escapeHtml(lesson.commonMistake) + '</p></div>' +
      '</section>' +

      /* 6. Rol en acción */
      '<section class="card card--compact stack">' +
        sectionHead('Comportamiento del Rol en Acción', 'c-success', 'Aplicación Senior en Situación Real') +
        '<p class="panel t-body">' + escapeHtml(g.role.scenario) + '</p>' +
        '<div class="grid grid--2">' +
          '<div class="callout callout--danger stack stack--xs"><span class="t-eyebrow c-danger">Qué evitar</span><p class="t-body">' + escapeHtml(g.role.reactive) + '</p></div>' +
          '<div class="callout callout--success stack stack--xs"><span class="t-eyebrow c-success">3 Pasos Senior</span><ul class="bullet-list t-body">' +
            g.role.seniorSteps.map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
        '<blockquote class="quote t-body">' + escapeHtml(g.role.quote) + '</blockquote>' +
      '</section>' +

      /* 7. Prompt copiable */
      '<section class="code-block code-block--lg">' +
        '<div class="code-block__head">' +
          '<div class="stack stack--xs"><span class="t-eyebrow c-success-inverse">PROMPT DE EJECUCIÓN · LISTO PARA COPIAR</span><h2 class="t-h4 c-on-inverse">' + escapeHtml(lesson.promptTitle) + '</h2></div>' +
          copyButtonHtml('Copiar Prompt', 'data-action="copy-by-id" data-id="lesson-prompt-pre" data-feedback="Prompt copiado al portapapeles"') +
        '</div>' +
        '<pre id="lesson-prompt-pre" class="code-block__pre" tabindex="0">' + escapeHtml(lesson.promptCode) + '</pre>' +
      '</section>' +

      /* 8. Bitácora */
      '<section class="card card--compact stack stack--sm">' +
        sectionHead('Bitácora Personal', 'c-brand', '<label for="lesson-note">Tus Notas de esta Lección</label>', 't-h4', '<span class="t-eyebrow c-success" data-note-status>Guardado automático</span>') +
        '<textarea id="lesson-note" class="field__control" rows="3" data-input="lesson-note" data-id="' + lesson.id + '" placeholder="Anota decisiones, ideas para tu equipo o preguntas clave de esta lección...">' + escapeHtml(savedNote) + '</textarea>' +
      '</section>' +

      /* 9. Ejemplo sintético real */
      '<section class="card card--compact card--brand stack">' +
        '<div class="stack stack--sm"><span><span class="badge badge--brand-soft">EJEMPLO SINTÉTICO REAL</span></span><h2 class="t-h3">Mini-caso aplicado antes de pasar a la práctica</h2></div>' +
        '<div class="grid grid--2">' +
          '<div class="panel stack stack--xs"><span class="t-eyebrow c-secondary">1. Contexto Breve</span><p class="t-body">' + escapeHtml(g.syntheticExample.context) + '</p></div>' +
          '<div class="panel stack stack--xs"><span class="t-eyebrow c-secondary">2. Datos Iniciales Simulados</span><p class="t-body">' + escapeHtml(g.syntheticExample.data) + '</p></div>' +
          '<div class="panel stack stack--xs"><span class="t-eyebrow c-brand">3. Aplicación del Flujo IA</span><p class="t-body">' + escapeHtml(g.syntheticExample.flow) + '</p></div>' +
          '<div class="callout callout--success stack stack--xs"><span class="t-eyebrow c-success">4. Resultado Obtenido</span><p class="t-body">' + escapeHtml(g.syntheticExample.result) + '</p></div>' +
        '</div>' +
      '</section>' +

      /* 10. Laboratorio práctico */
      '<section class="card card--compact stack">' +
        sectionHead('LABORATORIO PRÁCTICO', 'c-brand', 'Práctica Aplicada de esta Lección', 't-h3', '<span class="t-mono-meta c-secondary">Autoevaluación rápida</span>') +
        '<div class="panel stack stack--sm t-body">' +
          '<p><strong>Objetivo:</strong> ' + escapeHtml(g.lab.objective) + '</p>' +
          '<ol class="ordered-list c-secondary">' + g.lab.steps.map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('') + '</ol>' +
          '<p><strong>Entregable:</strong> ' + escapeHtml(g.lab.deliverable) + '</p>' +
        '</div>' +
        checklistHtml(g.lab.criteria.map(function (crit, cIdx) {
          return { id: lesson.id + '-lab-' + cIdx, text: crit };
        }), 'Avance del laboratorio') +
      '</section>' +

      /* 11. Playlist de la lección */
      '<section class="inverse-panel stack">' +
        '<div class="split inverse-panel__header">' +
          '<div class="stack stack--xs"><span class="t-eyebrow c-success-inverse">PLAYLIST DE LA LECCIÓN · 100% ESPAÑOL</span><h2 class="t-h4 c-on-inverse">Tutoriales Recomendados en YouTube</h2></div>' +
          '<a class="btn-compact btn-compact--link-inverse split__aside" href="#/videoteca/' + mod.id + '">Ver videoteca completa →</a>' +
        '</div>' +
        '<div class="grid ' + (g.playlist.length > 1 ? 'grid--2' : '') + '">' + g.playlist.map(function (v) {
          return '<div class="inverse-card">' +
            '<div class="stack stack--xs">' +
              '<div class="split split--inline"><span class="badge badge--success-inverse">100% Español</span><span class="t-mono-meta c-on-inverse-secondary">⏱ ' + escapeHtml(v.duration) + '</span></div>' +
              '<h3 class="t-label c-on-inverse">' + escapeHtml(v.title) + '</h3>' +
              '<p class="t-body-sm c-on-inverse-secondary">' + escapeHtml(v.takeaway) + '</p>' +
            '</div>' +
            '<div class="inverse-card__footer">' +
              '<span class="t-body-sm c-on-inverse-tertiary">Canal: <strong class="c-on-inverse-secondary">' + escapeHtml(v.channel) + '</strong></span>' +
              '<span class="cluster cluster--tight">' + ytActions(v, true) + '</span>' +
            '</div>' +
          '</div>';
        }).join('') + '</div>' +
      '</section>' +

      /* 12. Navegación inferior */
      '<nav class="lesson-nav" aria-label="Navegación entre lecciones">' +
        (prev
          ? '<a class="btn btn--outline" href="#/leccion/' + prev.id + '">← Anterior</a>'
          : '<a class="btn btn--outline" href="#/programas/' + mod.id + '">← Portada ' + mod.id + '</a>') +
        (next
          ? '<a class="btn btn--neutral" href="#/leccion/' + next.id + '">Siguiente lección →</a>'
          : '<a class="btn btn--success" href="#/autoevaluacion">Ir a Autoevaluación →</a>') +
      '</nav>';
  }

  /* ------------------------------------------------------------------------
     15. ACCIONES DE PROGRESO, NOTAS Y GLOSARIO
     ------------------------------------------------------------------------ */
  function toggleLessonComplete(lessonId) {
    var idx = state.completedLessons.indexOf(lessonId);
    if (idx === -1) { state.completedLessons.push(lessonId); showToast('Lección completada ✓'); }
    else { state.completedLessons.splice(idx, 1); showToast('Lección desmarcada'); }
    persistState();
    var main = byId('lesson-main-content');
    var snap = snapshotProgress(main);
    renderSidebar();
    renderCurriculumContent();
    replayProgress(snap, main);
    var btn = $('[data-action="toggle-lesson"]');
    if (btn) {
      btn.focus();
      if (idx === -1) restartAnimation(btn, 'motion-confirm');
    }
  }

  function toggleChecklistItem(checkId, input) {
    var idx = state.completedChecks.indexOf(checkId);
    if (idx === -1) state.completedChecks.push(checkId);
    else state.completedChecks.splice(idx, 1);
    persistState();
    /* Actualización local sin re-render: conserva foco y scroll */
    var label = input && input.closest('.check-item');
    if (label) {
      label.classList.toggle('is-checked', idx === -1);
      if (idx === -1) restartAnimation(label, 'is-just-checked');
      else label.classList.remove('is-just-checked');
    }
    var list = input && input.closest('[data-checklist]');
    if (list) {
      var boxes = $all('input[type="checkbox"]', list);
      var done = boxes.filter(function (b) { return b.checked; }).length;
      var text = $('[data-checklist-text]', list);
      if (text) text.textContent = done + '/' + boxes.length;
      setProgress($('[role="progressbar"]', list), boxes.length ? Math.round((done / boxes.length) * 100) : 0);
    }
  }

  var noteTimer = null;
  function saveLessonNote(lessonId, value) {
    state.lessonNotes[lessonId] = value;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(function () {
      persistState();
      var status = $('[data-note-status]');
      if (status) status.textContent = 'Guardado ✓';
    }, 300);
  }

  function copyModuleGlossary(moduleId) {
    var mod = findModule(moduleId);
    var guide = MODULE_DEEP_GUIDES[moduleId];
    if (!mod || !guide) return;
    var text = 'GLOSARIO DEL ' + mod.code.toUpperCase() + ' — ' + mod.title + '\n\n' +
      guide.glossary.map(function (g) { return '- **' + g.term + ':** ' + g.desc; }).join('\n');
    copyText(text, 'Glosario del módulo copiado');
  }

  /* ------------------------------------------------------------------------
     16. VIDEOTECA
     ------------------------------------------------------------------------ */
  var VIDEO_FILTERS = [
    ['all', 'Todos (24)'], ['M00', 'M00 · Entorno'], ['M01', 'M01 · Estrategia'], ['M02', 'M02 · AI Research'],
    ['M03', 'M03 · Diseño para IA'], ['M04', 'M04 · Figma MCP'], ['M05', 'M05 · Design Systems'],
    ['M06', 'M06 · Vibecoding'], ['M07', 'M07 · Deploy & Liderazgo']
  ];

  function renderVideoFilters() {
    var wrap = byId('video-filter-pills');
    if (!wrap) return;
    wrap.innerHTML = VIDEO_FILTERS.map(function (f) {
      var href = f[0] === 'all' ? '#/videoteca' : '#/videoteca/' + f[0];
      return '<a class="chip" href="' + href + '" aria-pressed="' + (state.videoModuleFilter === f[0]) + '">' + escapeHtml(f[1]) + '</a>';
    }).join('');
  }

  function renderVideoLibrary() {
    var grid = byId('video-library-grid');
    var badge = byId('video-count-badge');
    if (!grid) return;
    var list = VIDEO_LIBRARY.filter(function (v) { return state.videoModuleFilter === 'all' || v.module === state.videoModuleFilter; });
    if (badge) badge.textContent = 'Mostrando ' + list.length + ' de ' + VIDEO_LIBRARY.length + ' videos';
    grid.innerHTML = list.map(function (v) {
      return '<article class="card video-card">' +
        '<div class="stack stack--sm">' +
          '<div class="split split--inline">' +
            '<span class="badge badge--brand-soft">' + escapeHtml(v.moduleName) + '</span>' +
            '<span class="cluster cluster--tight"><span class="badge badge--success-soft">100% Español</span><span class="t-mono-meta c-secondary">⏱ ' + escapeHtml(v.duration) + '</span></span>' +
          '</div>' +
          '<h2 class="t-h4">' + escapeHtml(v.title) + '</h2>' +
          '<p class="t-body-sm c-secondary">' + escapeHtml(v.takeaway) + '</p>' +
        '</div>' +
        '<div class="card__footer stack stack--sm">' +
          '<div class="split split--inline">' +
            '<span class="t-body-sm c-secondary">Canal: <strong class="c-primary">' + escapeHtml(v.channel) + '</strong></span>' +
            '<a class="btn-compact btn-compact--outline" href="#/leccion/' + escapeHtml(v.lessonId) + '">Ir a lección</a>' +
          '</div>' +
          '<div class="video-card__actions">' +
            '<a class="btn-compact btn-compact--youtube" href="' + escapeHtml(v.url) + '" target="_blank" rel="noopener noreferrer">Ver en YouTube ↗<span class="visually-hidden"> (abre en una pestaña nueva)</span></a>' +
            '<button type="button" class="btn-compact btn-compact--outline" data-action="copy-link" data-url="' + escapeHtml(v.url) + '">Copiar link</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  /* ------------------------------------------------------------------------
     17. KIT IA · HERRAMIENTAS (44) + MODAL Y DICCIONARIO (16)
     ------------------------------------------------------------------------ */
  function renderKitSubtabs() {
    var isTools = state.kitIaSubtab === 'tools';
    var tBtn = byId('kit-subtab-tools');
    var dBtn = byId('kit-subtab-dict');
    if (tBtn) tBtn.setAttribute('aria-selected', String(isTools));
    if (dBtn) dBtn.setAttribute('aria-selected', String(!isTools));
    var tp = byId('kit-panel-tools');
    var dp = byId('kit-panel-dict');
    if (tp) tp.hidden = !isTools;
    if (dp) dp.hidden = isTools;
    syncPill($('.subtabs'), isTools ? tBtn : dBtn, true);
  }

  function renderKitPhasePills() {
    var wrap = byId('kit-phase-pills');
    if (!wrap) return;
    var pills = [['all', 'Todas las fases (6)']].concat(KIT_IA_TOOLS.map(function (p) { return [p.id, Number(p.number) + '. ' + p.title]; }));
    wrap.innerHTML = pills.map(function (p) {
      return '<button type="button" class="chip" data-action="set-phase" data-value="' + p[0] + '" aria-pressed="' + (state.kitIaPhaseFilter === p[0]) + '">' + escapeHtml(p[1]) + '</button>';
    }).join('');
  }

  function renderKitIaTools() {
    renderKitPhasePills();
    var container = byId('kit-tools-container');
    var countEl = byId('kit-tools-count');
    if (!container) return;
    var q = state.kitIaToolSearch.trim().toLowerCase();
    var matchedItems = 0;
    var matchedPhases = 0;

    var html = KIT_IA_TOOLS.map(function (phase) {
      if (state.kitIaPhaseFilter !== 'all' && phase.id !== state.kitIaPhaseFilter) return '';
      var items = phase.items.filter(function (item) {
        return !q || (phase.title + ' ' + item.useCase + ' ' + item.tools.join(' ')).toLowerCase().indexOf(q) !== -1;
      });
      if (!items.length) return '';
      matchedPhases += 1;
      matchedItems += items.length;
      return '<article class="card card--flush">' +
        '<div class="phase-card__head">' +
          '<div class="stack stack--xs">' +
            '<div class="cluster"><span class="badge badge--tone-' + phase.tone + '">FASE ' + escapeHtml(phase.number) + '</span><h2 class="t-h3">' + escapeHtml(phase.title) + '</h2></div>' +
            '<p class="t-body-sm c-secondary">' + escapeHtml(phase.subtitle) + '</p>' +
          '</div>' +
          '<span class="badge badge--neutral">' + items.length + ' ' + (items.length === 1 ? 'caso de uso' : 'casos de uso') + '</span>' +
        '</div>' +
        '<div class="phase-card__body grid grid--3">' + items.map(function (item) {
          var originalIdx = phase.items.indexOf(item);
          return '<div class="use-case">' +
            '<div class="stack stack--sm">' +
              '<h3 class="t-label">' + escapeHtml(item.useCase) + '</h3>' +
              '<div class="cluster cluster--tight">' + item.tools.map(function (t) { return '<span class="tag tag--outlined">' + escapeHtml(t) + '</span>'; }).join('') + '</div>' +
            '</div>' +
            '<div class="use-case__footer"><button type="button" class="btn-compact btn-compact--link" data-action="open-kit-modal" data-phase="' + phase.id + '" data-index="' + originalIdx + '">Cómo aplicarlo <span aria-hidden="true">→</span><span class="visually-hidden">: ' + escapeHtml(item.useCase) + '</span></button></div>' +
          '</div>';
        }).join('') + '</div>' +
      '</article>';
    }).join('');

    if (countEl) {
      countEl.textContent = 'Mostrando ' + matchedItems + ' ' + (matchedItems === 1 ? 'caso de uso' : 'casos de uso') + ' en ' + matchedPhases + ' ' + (matchedPhases === 1 ? 'fase' : 'fases');
    }
    container.innerHTML = matchedItems ? html :
      '<div class="card empty-state">' +
        '<p class="t-label">No se encontraron herramientas para tu búsqueda</p>' +
        '<p class="t-body-sm c-secondary">Prueba con otro término o restablece el filtro de fases.</p>' +
        '<button type="button" class="btn-compact btn-compact--soft" data-action="reset-kit-tools">Mostrar todas las herramientas</button>' +
      '</div>';
  }

  function openKitToolModal(phaseId, itemIndex) {
    var phase = KIT_IA_TOOLS.filter(function (p) { return p.id === phaseId; })[0];
    if (!phase || !phase.items[itemIndex]) return;
    var item = phase.items[itemIndex];
    var detail = KIT_IA_TOOL_DETAILS[phase.id + '::' + item.useCase];
    if (!detail) return;

    var badge = byId('kit-modal-phase');
    badge.className = 'badge badge--tone-' + phase.tone;
    badge.textContent = 'FASE ' + phase.number + ' · ' + phase.title.toUpperCase();
    byId('kit-modal-title').textContent = item.useCase;
    byId('kit-modal-body').innerHTML = '' +
      '<div class="cluster cluster--tight">' + item.tools.map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('') + '</div>' +
      '<div class="panel stack stack--xs"><span class="t-eyebrow c-secondary">1. ¿Qué es y cómo se aborda?</span><p class="t-body">' + escapeHtml(detail.what) + '</p></div>' +
      '<div class="stack stack--sm"><span class="t-eyebrow c-brand">2. Cómo usar cada herramienta</span><ul class="stack stack--sm">' +
        detail.tools.map(function (t) {
          return '<li class="panel panel--sm panel--surface t-body"><strong>' + escapeHtml(t.name) + ':</strong> ' + escapeHtml(t.desc) + '</li>';
        }).join('') + '</ul></div>' +
      '<div class="callout callout--success stack stack--xs"><span class="t-eyebrow c-success">3. Criterio Senior (Human in the Loop)</span><p class="t-body">' + escapeHtml(detail.senior) + '</p></div>';
    byId('kit-modal-body').scrollTop = 0;
    openModal('kit-tool-modal');
  }

  function resetKitToolFilters() {
    state.kitIaPhaseFilter = 'all';
    state.kitIaToolSearch = '';
    var input = byId('kit-tools-search');
    if (input) input.value = '';
    renderKitIaTools();
  }

  function renderKitIaDict() {
    var container = byId('kit-dict-container');
    var countEl = byId('kit-dict-count');
    if (!container) return;
    var q = state.kitIaDictSearch.trim().toLowerCase();
    var filtered = KIT_IA_DICTIONARY.filter(function (e) {
      return !q || (e.term + ' ' + e.meaning + ' ' + e.impact + ' ' + e.tools.join(' ')).toLowerCase().indexOf(q) !== -1;
    });
    if (countEl) countEl.textContent = 'Mostrando ' + filtered.length + ' de ' + KIT_IA_DICTIONARY.length + ' conceptos';
    if (!filtered.length) {
      container.innerHTML = '<div class="card empty-state grid__full"><p class="t-label">No se encontraron conceptos</p>' +
        '<button type="button" class="btn-compact btn-compact--soft" data-action="reset-kit-dict">Limpiar búsqueda</button></div>';
      return;
    }
    container.innerHTML = filtered.map(function (e) {
      var n = KIT_IA_DICTIONARY.indexOf(e) + 1;
      return '<article class="card card--sm concept">' +
        '<div class="stack stack--sm">' +
          '<div class="cluster"><span class="num num--lg">' + pad2(n) + '</span><h3 class="t-h3">' + escapeHtml(e.term) + '</h3></div>' +
          '<p class="t-body-sm c-secondary"><strong class="c-primary">Significado:</strong> ' + escapeHtml(e.meaning) + '</p>' +
          '<p class="t-body-sm callout callout--brand"><strong class="c-brand">Cómo te afecta:</strong> ' + escapeHtml(e.impact) + '</p>' +
        '</div>' +
        '<div class="card__footer cluster cluster--tight"><span class="t-eyebrow c-secondary">Herramientas:</span>' +
          e.tools.map(function (t) { return '<span class="tag">' + escapeHtml(t) + '</span>'; }).join('') + '</div>' +
      '</article>';
    }).join('');
  }

  /* ------------------------------------------------------------------------
     18. GENERADOR DE PROMPTS (7 ENTREGABLES)
     ------------------------------------------------------------------------ */
  function initPromptForm() {
    var sel = byId('pg-deliverable');
    if (sel && !sel.options.length) {
      sel.innerHTML = (D.PROMPT_DELIVERABLES || []).map(function (o) {
        return '<option value="' + o.id + '">' + escapeHtml(o.label) + '</option>';
      }).join('');
    }
    fillPromptDefaults();
  }

  function fillPromptDefaults() {
    var d = D.PROMPT_DEFAULTS || {};
    ['product', 'kpi', 'constraints', 'problem'].forEach(function (k) {
      var el = byId('pg-' + k);
      if (el) el.value = d[k] || '';
    });
    var sel = byId('pg-deliverable');
    if (sel) sel.value = 'prd';
  }

  function buildCustomPrompt(flash) {
    var out = byId('pg-output');
    if (!out || typeof D.buildPromptTemplates !== 'function') return;
    function val(id, ph) { var el = byId(id); var v = el ? el.value.trim() : ''; return v || ph; }
    var templates = D.buildPromptTemplates({
      product: val('pg-product', '[Producto / Industria]'),
      kpi: val('pg-kpi', '[KPI Objetivo]'),
      constraints: val('pg-constraints', '[Restricciones Técnicas / DS]'),
      problem: val('pg-problem', '[Problema o Flujo]')
    });
    var deliverable = val('pg-deliverable', 'prd');
    var next = templates[deliverable] || templates.prd;
    var changed = out.textContent !== next;
    out.textContent = next;
    if (flash && changed) restartAnimation(out, 'is-flashing');
  }

  /* ------------------------------------------------------------------------
     19. AUTOEVALUACIÓN (15 PUNTOS) Y EXPORTACIÓN A MARKDOWN
     ------------------------------------------------------------------------ */
  function setRubricScore(compId, score) {
    state.rubricScores[compId] = score;
    persistState();
    renderRubric();
    var btn = $('[data-action="set-rubric"][data-id="' + compId + '"][data-score="' + score + '"]');
    if (btn) btn.focus();
  }

  function resetRubricOnly() {
    state.rubricScores = {};
    persistState();
    renderRubric();
    showToast('Rúbrica limpiada');
  }

  function renderRubric() {
    var listEl = byId('rubric-competencies-list');
    if (!listEl) return;
    var total = 0;
    var answered = 0;
    var weak = [];
    RUBRIC_COMPETENCIES.forEach(function (c) {
      var v = Number(state.rubricScores[c.id]) || 0;
      if (v > 0) {
        total += v;
        answered += 1;
        if (v < 3) c.modules.forEach(function (m) { if (weak.indexOf(m) === -1) weak.push(m); });
      }
    });
    var pct = Math.round((total / 15) * 100);
    byId('rubric-score-text').textContent = total + ' / 15';
    byId('rubric-answered-text').textContent = answered + ' de ' + RUBRIC_COMPETENCIES.length + ' competencias evaluadas';
    setProgress(byId('rubric-score-bar'), pct);

    var level = 'none';
    var label = 'Sin evaluar';
    var diagnosis = 'Selecciona un nivel en cada una de las 5 competencias inferiores para obtener tu diagnóstico y la ruta exacta de módulos recomendados.';
    if (answered > 0) {
      if (total <= 7) {
        level = 'base'; label = 'Nivel Base · En Transición';
        diagnosis = 'Estás dando tus primeros pasos hacia un flujo IA-First estructurado. Prioriza construir tu memoria base (M00), el marco de Context Engineering (M01) y la triangulación Zero PII (M02).';
      } else if (total <= 12) {
        level = 'competent'; label = 'Nivel Competente · En Consolidación';
        diagnosis = 'Ya integras IA en tu flujo diario. Para dar el salto a Senior/Staff, refuerza el diseño de agentes resolutivos (M03), Figma MCP + Tokens (M04–M05) y la defensa de ROI (M07).';
      } else {
        level = 'senior'; label = 'Nivel Senior / Staff IA-First';
        diagnosis = 'Dominas tanto diseñar CON IA como diseñar PARA IA con criterio de negocio. Estás listo para estandarizar prácticas en tu capítulo y liderar iniciativas de alto impacto.';
      }
    }
    var badge = byId('rubric-level-badge');
    badge.textContent = label;
    badge.setAttribute('data-level', level);
    byId('rubric-diagnosis').textContent = diagnosis;

    var recWrap = byId('rubric-recommendations');
    var recList = byId('rubric-rec-list');
    recWrap.hidden = !weak.length;
    recList.innerHTML = weak.map(function (mId) {
      var mod = findModule(mId);
      return '<a class="btn-compact btn-compact--inverse" href="#/programas/' + mId + '">' + mId + ' · ' + escapeHtml(mod ? mod.title : '') + ' →</a>';
    }).join('');

    listEl.innerHTML = RUBRIC_COMPETENCIES.map(function (c) {
      var current = Number(state.rubricScores[c.id]) || 0;
      return '<article class="card card--sm stack">' +
        '<div class="split split--inline flex-wrap">' +
          '<h2 class="t-h4" id="comp-' + c.id + '">' + escapeHtml(c.title) + '</h2>' +
          '<div class="cluster cluster--tight">' + c.modules.map(function (m) {
            return '<a class="badge badge--brand-soft" href="#/programas/' + m + '">' + m + '</a>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="grid grid--3" role="radiogroup" aria-labelledby="comp-' + c.id + '">' + c.levels.map(function (lvl) {
          var selected = current === lvl.score;
          return '<button type="button" class="level-option" role="radio" aria-checked="' + selected + '" data-action="set-rubric" data-id="' + c.id + '" data-score="' + lvl.score + '">' +
            '<span class="t-mono-label level-option__label">' + escapeHtml(lvl.label) + '</span>' +
            '<span class="t-body-sm c-secondary">' + escapeHtml(lvl.desc) + '</span>' +
          '</button>';
        }).join('') + '</div>' +
      '</article>';
    }).join('');
  }

  function exportProgressMarkdown() {
    var flat = getFlatLessons();
    var totalLessons = flat.length;
    var doneLessons = flat.filter(function (l) { return isDone(l.id); }).length;
    var pctLessons = totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0;
    var totalModChecks = getTotalModuleChecks();
    var doneModChecks = state.completedChecks.filter(function (id) { return id.indexOf('-chk-') !== -1; }).length;
    var rubricTotal = RUBRIC_COMPETENCIES.reduce(function (acc, c) { return acc + (Number(state.rubricScores[c.id]) || 0); }, 0);
    var now = new Date().toLocaleString('es-CL');

    var lines = [
      '# Bitácora de Progreso · AI-First Product Design (Senior Track 2026)',
      '',
      '- **Fecha de exportación:** ' + now,
      '- **Avance de lecciones:** ' + pctLessons + '% (' + doneLessons + '/' + totalLessons + ')',
      '- **Checklists de módulo:** ' + doneModChecks + '/' + totalModChecks,
      '- **Autoevaluación Senior:** ' + rubricTotal + ' / 15 puntos',
      ''
    ];
    CURRICULUM.forEach(function (mod) {
      lines.push('## ' + mod.code + ': ' + mod.title, '');
      mod.lessons.forEach(function (l) {
        lines.push('- [' + (isDone(l.id) ? 'x' : ' ') + '] ' + l.title + ' (' + l.duration + ')');
        var note = String(state.lessonNotes[l.id] || '').trim();
        if (note) lines.push('  - **Nota personal:** ' + note.replace(/\n+/g, ' '));
      });
      lines.push('', '### ' + mod.checklistTitle);
      mod.checklist.forEach(function (chk, idx) {
        lines.push('- [' + (state.completedChecks.indexOf(mod.id + '-chk-' + idx) !== -1 ? 'x' : ' ') + '] ' + chk);
      });
      lines.push('');
    });

    var md = lines.join('\n');
    try {
      var blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'bitacora-ai-first-product-design.md';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast('Bitácora exportada (.md)');
    } catch (err) {
      copyText(md, 'Bitácora copiada al portapapeles');
    }
  }

  function confirmResetProgress() {
    state.completedLessons = [];
    state.completedChecks = [];
    state.lessonNotes = {};
    state.rubricScores = {};
    persistState();
    closeModal('reset-modal');
    showView(state.currentView, false);
    showToast('Progreso reiniciado');
  }

  /* ------------------------------------------------------------------------
     20. DELEGACIÓN DE EVENTOS
     ------------------------------------------------------------------------ */
  var ACTIONS = {
    'toggle-theme': function () { toggleTheme(); },
    'toggle-drawer': function () { toggleDrawer(); },
    'close-drawer': function () { closeDrawer(); },
    'start-course': function () { startOrResumeCourse(); },
    'toggle-capstone': function (el) { toggleCapstone(el); },
    'toggle-home-module': function (el) { toggleHomeModule(el.getAttribute('data-id')); },
    'set-tool-filter': function (el) { state.toolFilter = el.getAttribute('data-value'); renderSidebar(); },
    'reset-sidebar-filters': function () { resetSidebarFilters(); },
    'toggle-lesson': function (el) { toggleLessonComplete(el.getAttribute('data-id')); },
    'copy-glossary': function (el) { copyModuleGlossary(el.getAttribute('data-id')); },
    'copy-link': function (el) { copyText(el.getAttribute('data-url'), 'Enlace de YouTube copiado'); },
    'copy-by-id': function (el) { copyTextById(el.getAttribute('data-id'), el.getAttribute('data-feedback'), el); },
    'copy-prompt': function (el) { copyTextById('pg-output', 'Prompt de contexto copiado', el); },
    'reset-prompt': function () { fillPromptDefaults(); buildCustomPrompt(true); showToast('Campos restablecidos'); },
    'toggle-term': function (el) { toggleTerm(el); },
    'set-phase': function (el) { state.kitIaPhaseFilter = el.getAttribute('data-value'); renderKitIaTools(); },
    'reset-kit-tools': function () { resetKitToolFilters(); },
    'reset-kit-dict': function () {
      state.kitIaDictSearch = '';
      var i = byId('kit-dict-search'); if (i) i.value = '';
      renderKitIaDict();
    },
    'open-kit-modal': function (el) { openKitToolModal(el.getAttribute('data-phase'), Number(el.getAttribute('data-index'))); },
    'close-kit-modal': function () { closeModal('kit-tool-modal'); },
    'set-rubric': function (el) { setRubricScore(el.getAttribute('data-id'), Number(el.getAttribute('data-score'))); },
    'reset-rubric': function () { resetRubricOnly(); },
    'export-md': function () { exportProgressMarkdown(); },
    'open-reset': function () { openModal('reset-modal'); },
    'close-reset': function () { closeModal('reset-modal'); },
    'confirm-reset': function () { confirmResetProgress(); }
  };

  function onClick(e) {
    if (!e.target.closest('.term-wrap')) closeTerms();
    var el = e.target.closest('[data-action]');
    if (el && el.tagName !== 'INPUT') {
      var fn = ACTIONS[el.getAttribute('data-action')];
      if (fn) { e.preventDefault(); fn(el); }
      return;
    }
    /* Navegar desde el cajón lo cierra */
    var link = e.target.closest('a[href^="#/"]');
    if (link && link.closest('#curriculum-sidebar')) closeDrawer(false);
  }

  function onChange(e) {
    var el = e.target;
    if (el.matches('input[type="checkbox"][data-action="toggle-check"]')) {
      toggleChecklistItem(el.getAttribute('data-id'), el);
    } else if (el.closest('[data-form="prompt"]')) {
      buildCustomPrompt(true);
    }
  }

  function onInput(e) {
    var el = e.target;
    var kind = el.getAttribute('data-input');
    if (kind === 'module-search') { state.searchQuery = el.value || ''; renderSidebar(); }
    else if (kind === 'kit-tools-search') { state.kitIaToolSearch = el.value || ''; renderKitIaTools(); }
    else if (kind === 'kit-dict-search') { state.kitIaDictSearch = el.value || ''; renderKitIaDict(); }
    else if (kind === 'lesson-note') {
      var status = $('[data-note-status]');
      if (status) status.textContent = 'Guardando…';
      saveLessonNote(el.getAttribute('data-id'), el.value);
    }
    else if (el.closest('[data-form="prompt"]')) buildCustomPrompt(el.tagName === 'SELECT');
  }

  function onKeydown(e) {
    if (e.key === 'Escape') {
      var openTerm = $('.term[aria-expanded="true"]');
      if (openTerm) { closeTerms(); openTerm.focus(); return; }
      if (openModalId) { closeModal(); return; }
      var sb = byId('curriculum-sidebar');
      if (sb && sb.classList.contains('is-open')) closeDrawer();
      return;
    }
    if (e.key === 'Tab') {
      if (openModalId) { trapFocus(e, byId(openModalId)); return; }
      var drawer = byId('curriculum-sidebar');
      if (drawer && drawer.classList.contains('is-open')) trapFocus(e, drawer);
    }
    /* Flechas en grupos de radio (rúbrica) */
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'ArrowDown' || e.key === 'ArrowUp') && e.target.matches('[role="radio"]')) {
      var group = $all('[role="radio"]', e.target.closest('[role="radiogroup"]'));
      var i = group.indexOf(e.target);
      var nextIdx = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? (i + 1) % group.length : (i - 1 + group.length) % group.length;
      e.preventDefault();
      ACTIONS['set-rubric'](group[nextIdx]);
    }
  }

  /* ------------------------------------------------------------------------
     21. INICIALIZACIÓN
     ------------------------------------------------------------------------ */
  function initApp() {
    try {
      applyTheme(currentTheme(), false);
      watchSystemTheme();
      document.addEventListener('click', onClick);
      document.addEventListener('change', onChange);
      document.addEventListener('input', onInput);
      document.addEventListener('keydown', onKeydown);
      var form = $('[data-form="prompt"]');
      if (form) form.addEventListener('submit', function (e) { e.preventDefault(); });
      window.addEventListener('hashchange', handleRoute);
      window.addEventListener('scroll', requestReadingProgress, { passive: true });
      window.addEventListener('resize', function () { syncAllPills(false); requestReadingProgress(); });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { syncAllPills(false); });
      if (desktopMq) {
        var onMq = function () { if (isDesktop()) closeDrawer(false); };
        if (desktopMq.addEventListener) desktopMq.addEventListener('change', onMq);
        else if (desktopMq.addListener) desktopMq.addListener(onMq);
      }

      initPromptForm();
      updateGlobalProgressUI();
      if (!window.location.hash) {
        history.replaceState(null, '', '#/inicio');
      }
      handleRoute();
    } catch (err) {
      console.error('Error al inicializar AI-First Product Design Academy:', err);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
