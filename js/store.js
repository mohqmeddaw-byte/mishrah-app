/* الحالة والتخزين المحلي */
(function () {
  const KEY = 'mishrah.v1';
  const D = window.DATA;

  const seed = {
    enrolled: ['fish', 'anatomy'],
    progress: {
      fish: {
        l1: { done: true, score: 4, total: 4, pos: 162 },
        l2: { done: true, score: 3, total: 4, pos: 191 },
        l3: { done: false, score: 0, total: 0, pos: 64 }
      },
      anatomy: { a1: { done: true, score: 1, total: 1, pos: 18 } }
    },
    notes: {},
    xp: 340,
    streak: 4,
    week: [1, 1, 0, 1, 1, 1, 0],
    settings: { notifications: true, wifiOnly: false, watermark: true, shield: true },
    lastLesson: { course: 'fish', lesson: 'l3' }
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(seed));
      const s = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(seed)), s);
    } catch (e) {
      return JSON.parse(JSON.stringify(seed));
    }
  }

  const S = load();
  window.S = S;

  window.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  };

  window.resetState = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  };

  window.getCourse = function (id) { return D.COURSES.find(c => c.id === id); };
  window.getLesson = function (cid, lid) {
    const c = getCourse(cid);
    return c ? c.lessons.find(l => l.id === lid) : null;
  };
  window.instructor = function (id) { return D.INSTRUCTORS[id] || { name: '', role: '', initials: '' }; };

  window.courseStats = function (c) {
    const p = S.progress[c.id] || {};
    const total = c.lessons.length;
    const done = c.lessons.filter(l => p[l.id] && p[l.id].done).length;
    const secs = c.lessons.reduce((a, l) => a + l.duration, 0);
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0, secs };
  };

  window.lessonState = function (c, l, i) {
    const p = (S.progress[c.id] || {})[l.id];
    if (p && p.done) return 'done';
    const prev = i > 0 ? c.lessons[i - 1] : null;
    const prevP = prev ? (S.progress[c.id] || {})[prev.id] : null;
    if (i === 0 || (prevP && prevP.done) || c.id === 'fish') return (p && p.pos > 3) ? 'current' : 'open';
    return 'locked';
  };

  window.nextLesson = function (c, lid) {
    const i = c.lessons.findIndex(l => l.id === lid);
    return i >= 0 && i < c.lessons.length - 1 ? c.lessons[i + 1] : null;
  };

  window.fmt = function (sec) {
    sec = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + String(s).padStart(2, '0');
  };

  window.fmtLong = function (sec) {
    const m = Math.round((sec || 0) / 60);
    if (m < 60) return m + ' دقيقة';
    const h = Math.floor(m / 60), r = m % 60;
    return h + ' س ' + (r ? r + ' د' : '');
  };

  window.courseMinutes = function (c) {
    return Math.round(c.lessons.reduce((a, l) => a + l.duration, 0) / 60);
  };

  window.quizAvg = function () {
    let got = 0, tot = 0;
    Object.keys(S.progress).forEach(cid => {
      Object.keys(S.progress[cid]).forEach(lid => {
        const p = S.progress[cid][lid];
        if (p.done && p.total) { got += p.score; tot += p.total; }
      });
    });
    return tot ? Math.round((got / tot) * 100) : 0;
  };

  window.minutesWatched = function () {
    let secs = 0;
    Object.keys(S.progress).forEach(cid => {
      Object.keys(S.progress[cid]).forEach(lid => { secs += S.progress[cid][lid].pos || 0; });
    });
    return Math.round(secs / 60);
  };

  window.markDone = function (cid, lid, score, total) {
    S.progress[cid] = S.progress[cid] || {};
    const prev = S.progress[cid][lid] || {};
    S.progress[cid][lid] = Object.assign({}, prev, { done: true, score, total });
    if (S.enrolled.indexOf(cid) < 0) S.enrolled.push(cid);
    S.xp += 20 + score * 10;
    save();
  };

  window.setPos = function (cid, lid, pos) {
    S.progress[cid] = S.progress[cid] || {};
    const prev = S.progress[cid][lid] || { done: false, score: 0, total: 0, pos: 0 };
    if (prev.done) return;
    S.progress[cid][lid] = Object.assign({}, prev, { pos });
    S.lastLesson = { course: cid, lesson: lid };
    save();
  };

  window.todayIndex = function () { return (new Date().getDay() + 1) % 7; }; /* 0 = السبت */
})();
