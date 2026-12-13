/* التطبيق: التوجيه والشريط العلوي والمشغّل */
(function () {
  const D = window.DATA;
  const app = document.getElementById('app');
  const view = document.getElementById('view');
  const topbar = document.getElementById('topbar');
  let deferredPrompt = null;
  let currentRoute = {};

  /* ————— التوجيه ————— */
  function parse() {
    const h = (location.hash || '#/home').replace(/^#\/?/, '');
    const p = h.split('/').filter(Boolean);
    if (!p.length) return { name: 'home' };
    if (p[0] === 'course') return { name: 'course', id: p[1], tab: p[2] };
    if (p[0] === 'lesson') return { name: 'lesson', cid: p[1], lid: p[2], tab: p[3] };
    if (p[0] === 'courses') return { name: 'courses', cat: p[1] };
    return { name: p[0] };
  }

  function render() {
    const r = parse();
    currentRoute = r;
    let html = '';
    switch (r.name) {
      case 'home': html = viewHome(); break;
      case 'courses': html = viewCourses(r.cat); break;
      case 'course': html = viewCourse(r.id, r.tab); break;
      case 'lesson': html = viewLesson(r.cid, r.lid, r.tab); break;
      case 'progress': html = viewProgress(); break;
      case 'profile': html = viewProfile(); break;
      case 'locked': html = viewLocked(); break;
      default: html = viewHome();
    }
    view.innerHTML = html;
    renderTopbar(r);
    setTab(r);
    initPlayer();
    window.scrollTo(0, 0);
  }

  function renderTopbar(r) {
    const st = D.STUDENT;
    if (r.name === 'course' || r.name === 'locked') { topbar.style.display = 'none'; return; }
    topbar.style.display = 'flex';

    if (r.name === 'home') {
      const hour = new Date().getHours();
      const hello = hour < 12 ? 'صباح الخير' : hour < 18 ? 'مساء الخير' : 'مساء الخير';
      topbar.innerHTML =
        '<div class="topbar__id">' +
          '<div class="avatar">' + st.initials + '</div>' +
          '<div class="topbar__text"><span class="topbar__hello">' + hello + '</span>' +
          '<span class="topbar__name">' + st.name + '</span></div>' +
        '</div>' +
        '<div class="topbar__spacer"></div>' +
        '<span class="pill" data-nav="#/progress">' + icon('flame') + S.streak + ' أيام</span>';
      return;
    }

    if (r.name === 'lesson') {
      const c = getCourse(r.cid);
      const l = c && getLesson(r.cid, r.lid);
      const idx = c && l ? c.lessons.indexOf(l) + 1 : 1;
      topbar.innerHTML =
        '<button class="iconbtn" data-nav="#/course/' + (c ? c.id : '') + '" aria-label="رجوع">' + icon('chev') + '</button>' +
        '<div class="topbar__text" style="margin-inline-start:2px">' +
          '<span class="topbar__hello">' + (c ? c.title : '') + '</span>' +
          '<span class="topbar__name">محاضرة ' + idx + ' من ' + (c ? c.lessons.length : 0) + '</span>' +
        '</div>' +
        '<div class="topbar__spacer"></div>' +
        '<button class="iconbtn iconbtn--ghost" data-toast="الرابط اتنسخ" aria-label="مشاركة">' + icon('more') + '</button>';
      return;
    }

    if (r.name === 'courses') {
      topbar.innerHTML =
        '<div class="brandmark">' + logoMark(30) + 'مِشرَح</div>' +
        '<div class="topbar__spacer"></div>' +
        '<button class="iconbtn" data-toast="البحث هيشتغل في النسخة الكاملة" aria-label="بحث">' + icon('search') + '</button>';
      return;
    }

    topbar.innerHTML =
      '<div class="brandmark">' + logoMark(30) + 'مِشرَح</div>' +
      '<div class="topbar__spacer"></div>' +
      '<button class="iconbtn iconbtn--ghost" data-nav="#/courses" aria-label="الكورسات">' + icon('search') + '</button>';
  }

  window.refreshTopbar = function () { renderTopbar(currentRoute); };

  function setTab(r) {
    const map = { home: 'home', courses: 'courses', course: 'courses', lesson: 'courses', progress: 'progress', profile: 'profile' };
    const on = map[r.name] || 'home';
    document.querySelectorAll('.tab').forEach(t => {
      t.classList.toggle('is-on', t.dataset.tab === on);
    });
  }

  /* ————— المشغّل ————— */
  let pl = null;
  function initPlayer() {
    const root = document.getElementById('player');
    if (!root) { pl = null; return; }
    const media = root.querySelector('audio, video');
    if (!media) { pl = null; return; }
    const cid = root.dataset.cid, lid = root.dataset.lid;
    const wave = root.querySelector('[data-wave]');
    const barsEls = wave ? Array.from(wave.querySelectorAll('i')) : [];
    const cur = root.querySelector('[data-cur]');
    const dur = root.querySelector('[data-dur]');
    const fill = root.querySelector('[data-seekfill]');
    const speedBtn = root.querySelector('[data-speed]');
    const speeds = [1, 1.25, 1.5, 2, 0.75];
    let si = 0;
    let lastSave = 0;
    const lesson = getLesson(cid, lid);
    const saved = (S.progress[cid] || {})[lid];

    if (saved && saved.pos > 2 && !saved.done && saved.pos < lesson.duration - 3) {
      media.currentTime = saved.pos;
    }

    function paint() {
      const d = media.duration || lesson.duration || 1;
      const ratio = Math.min(1, (media.currentTime || 0) / d);
      const n = Math.round(ratio * barsEls.length);
      barsEls.forEach((b, i) => b.classList.toggle('on', i < n));
      if (cur) cur.textContent = fmt(media.currentTime || 0);
      if (dur) dur.textContent = fmt(d);
      if (fill) fill.style.width = (ratio * 100) + '%';
    }

    function setPlaying(on) {
      root.classList.toggle('is-playing', on);
      root.querySelectorAll('[data-play]').forEach(b => {
        b.innerHTML = on ? icon('pause') : icon('play');
        b.setAttribute('aria-label', on ? 'إيقاف مؤقت' : 'تشغيل');
      });
    }

    root.querySelectorAll('[data-play]').forEach(b => {
      b.addEventListener('click', () => {
        if (media.paused) {
          media.play().catch(() => {});
        } else {
          media.pause();
        }
      });
    });

    media.addEventListener('play', () => setPlaying(true));
    media.addEventListener('pause', () => { setPlaying(false); savePos(); });
    media.addEventListener('timeupdate', () => {
      paint();
      const now = Date.now();
      if (now - lastSave > 4000) { lastSave = now; savePos(); }
    });
    media.addEventListener('loadedmetadata', paint);
    media.addEventListener('ended', () => {
      setPlaying(false);
      paint();
      setPos(cid, lid, lesson.duration);
      toast('خلصت المحاضرة — الاختبار جاهز');
      const seg = document.querySelector('[data-seg] [data-tab="quiz"]');
      if (seg) seg.click();
    });

    function savePos() {
      if (!media.duration) return;
      if (media.currentTime > 1) setPos(cid, lid, Math.floor(media.currentTime));
    }

    root.querySelectorAll('[data-seek]').forEach(b => {
      b.addEventListener('click', () => {
        const delta = Number(b.dataset.seek);
        media.currentTime = Math.max(0, Math.min(media.duration || lesson.duration, media.currentTime + delta));
        paint();
      });
    });

    if (wave) {
      const seekTo = (clientX) => {
        const rect = wave.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (rect.right - clientX) / rect.width));
        media.currentTime = ratio * (media.duration || lesson.duration);
        paint();
      };
      wave.addEventListener('click', e => seekTo(e.clientX));
      let dragging = false;
      wave.addEventListener('pointerdown', e => { dragging = true; seekTo(e.clientX); wave.setPointerCapture(e.pointerId); });
      wave.addEventListener('pointermove', e => { if (dragging) seekTo(e.clientX); });
      wave.addEventListener('pointerup', () => { dragging = false; });
    }

    if (speedBtn) {
      speedBtn.addEventListener('click', () => {
        si = (si + 1) % speeds.length;
        media.playbackRate = speeds[si];
        speedBtn.textContent = speeds[si] + '×';
      });
    }

    pl = { media, root };
    paint();
  }

  /* ————— توست ————— */
  let toastTimer;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2400);
  }
  window.toast = toast;

  /* ————— الأحداث ————— */
  document.addEventListener('click', function (e) {
    const nav = e.target.closest('[data-nav]');
    if (nav) { e.preventDefault(); location.hash = nav.dataset.nav; return; }

    const cat = e.target.closest('[data-cat]');
    if (cat) { location.hash = '#/courses/' + cat.dataset.cat; return; }

    const tabBtn = e.target.closest('[data-seg] [data-tab]');
    if (tabBtn) {
      const seg = tabBtn.closest('[data-seg]');
      seg.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('is-on', b === tabBtn));
      const host = seg.parentElement;
      host.querySelectorAll('[data-panel]').forEach(p => {
        p.hidden = p.dataset.panel !== tabBtn.dataset.tab;
      });
      return;
    }

    const cont = e.target.closest('[data-continue]');
    if (cont) {
      const c = getCourse(cont.dataset.continue);
      if (!c.lessons.length) { toast('المحاضرات هتتنزل قريبًا'); return; }
      const p = S.progress[c.id] || {};
      const next = c.lessons.find(l => !(p[l.id] && p[l.id].done)) || c.lessons[0];
      location.hash = '#/lesson/' + c.id + '/' + next.id;
      return;
    }

    const les = e.target.closest('[data-lesson]');
    if (les) {
      const state = les.dataset.state;
      if (state === 'locked') { toast('المحاضرة دي تفتح بعد اللي قبلها'); return; }
      location.hash = '#/lesson/' + currentRoute.id + '/' + les.dataset.lesson;
      return;
    }

    const qs = e.target.closest('[data-quiz-start]');
    if (qs) {
      startQuiz(currentRoute.cid, currentRoute.lid);
      return;
    }

    const tg = e.target.closest('[data-toggle]');
    if (tg) {
      const k = tg.dataset.toggle;
      S.settings[k] = !S.settings[k];
      tg.classList.toggle('is-on', S.settings[k]);
      save();
      toast(S.settings[k] ? 'تم التفعيل' : 'تم الإيقاف');
      return;
    }

    const inst = e.target.closest('[data-install]');
    if (inst) {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(() => { deferredPrompt = null; });
      } else {
        toast('من قائمة المتصفح اختار «تثبيت التطبيق»');
      }
      return;
    }

    const lg = e.target.closest('[data-logout]');
    if (lg) { toast('في النسخة الكاملة: الخروج من كل الأجهزة'); return; }

    const ab = e.target.closest('[data-about]');
    if (ab) { toast('مِشرَح v0.1 — نموذج تجريبي'); return; }

    const row = e.target.closest('[data-row]');
    if (row) { toast('قيد التطوير في النسخة الكاملة'); return; }

    const t = e.target.closest('[data-toast]');
    if (t) { toast(t.dataset.toast); return; }
  });

  /* ملاحظات المحاضرة */
  document.addEventListener('input', function (e) {
    const n = e.target.closest('[data-notes]');
    if (!n || !currentRoute.cid) return;
    S.notes[currentRoute.cid + '/' + currentRoute.lid] = n.value;
    save();
  });

  /* شريط علوي بظل عند التمرير */
  window.addEventListener('scroll', () => {
    topbar.classList.toggle('is-stuck', window.scrollY > 6);
  }, { passive: true });

  /* التثبيت */
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });

  window.addEventListener('hashchange', render);
  render();

  /* Service worker */
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();
