/* محرك الاختبار */
(function () {
  let Q = null;

  function host() { return document.querySelector('[data-quiz-host]'); }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  window.startQuiz = function (cid, lid) {
    const l = getLesson(cid, lid);
    if (!l || !l.quiz || !l.quiz.length) return;
    Q = {
      cid, lid,
      qs: l.quiz.map((q, i) => {
        const opts = shuffle(q.options.map((t, idx) => ({ t, right: idx === q.correct })));
        return { q: q.q, why: q.why, opts, i };
      }),
      i: 0,
      picks: [],
      locked: false
    };
    render();
    const h = host();
    if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function render() {
    const h = host();
    if (!h || !Q) return;
    const l = getLesson(Q.cid, Q.lid);
    const total = Q.qs.length;

    if (Q.i >= total) return renderResult(h, l);

    const q = Q.qs[Q.i];
    const pick = Q.picks[Q.i];
    const answered = pick !== undefined;

    h.innerHTML = '<div class="quiz">' +
      '<div class="quiz__top"><span>سؤال ' + (Q.i + 1) + ' من ' + total + '</span>' +
        '<span>' + (answered ? (q.opts[pick].right ? 'إجابة صحيحة' : 'راجع التفسير') : 'اختار إجابة') + '</span></div>' +
      '<div class="quiz__segs">' + Q.qs.map((_, i) =>
        '<i class="' + (i < Q.i || (i === Q.i && answered) ? 'done' : i === Q.i ? 'now' : '') + '"></i>').join('') + '</div>' +
      '<div class="quiz__q">' + q.q + '</div>' +
      '<div class="quiz__opts">' + q.opts.map((o, i) => {
        let cls = 'opt';
        if (answered) {
          if (o.right) cls += ' is-right';
          else if (i === pick) cls += ' is-wrong';
        }
        return '<button class="' + cls + '" data-opt="' + i + '"' + (answered ? ' disabled' : '') + '>' +
          '<span class="opt__k">' + ['أ', 'ب', 'ج', 'د'][i] + '</span><span>' + o.t + '</span></button>';
      }).join('') + '</div>' +
      (answered
        ? '<div class="quiz__why' + (q.opts[pick].right ? '' : ' quiz__why--bad') + '">' +
            '<b>' + (q.opts[pick].right ? 'صح، كده بالظبط' : 'الإجابة الصح: ' + q.opts.find(o => o.right).t) + '</b>' +
            q.why + '</div>' +
          '<div class="quiz__actions">' +
            '<button class="btn btn--primary btn--block" data-next="1">' +
              (Q.i === total - 1 ? 'شوف النتيجة' : 'السؤال التالي') + icon('chev') + '</button>' +
          '</div>'
        : '') +
    '</div>';
  }

  function renderResult(h, l) {
    const total = Q.qs.length;
    const right = Q.picks.filter((p, i) => p !== undefined && Q.qs[i].opts[p].right).length;
    const pct = Math.round((right / total) * 100);
    markDone(Q.cid, Q.lid, right, total);
    if (window.refreshTopbar) window.refreshTopbar();

    const C = 2 * Math.PI * 62;
    const off = C * (1 - pct / 100);
    const c = getCourse(Q.cid);
    const nx = nextLesson(c, Q.lid);
    const msg = pct === 100 ? 'كامل، مفيش غلطة' : pct >= 70 ? 'تمام، محتاج مراجعة سريعة' : 'راجع المحاضرة تاني';
    const sub = pct === 100 ? 'الدرس ثابت في دماغك. جاهز لللي بعده؟'
      : pct >= 70 ? 'الأساس موجود، شوف التفسير تحت وثبّت الفرق.'
      : 'مش مشكلة، اسمع المحاضرة تاني بسرعة والاختبار هيفرق كتير.';

    h.innerHTML = '<div class="result">' +
      '<div class="result__ring">' +
        '<svg width="150" height="150" viewBox="0 0 150 150">' +
          '<defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="#35D6A0"/><stop offset="1" stop-color="#CBF35C"/></linearGradient></defs>' +
          '<circle class="bg" cx="75" cy="75" r="62" fill="none" stroke-width="9"/>' +
          '<circle class="fg" cx="75" cy="75" r="62" fill="none" stroke-width="9" ' +
            'stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" data-off="' + off + '"/>' +
        '</svg>' +
        '<div class="result__val"><div><b data-count="' + pct + '">0</b><small>' + right + ' من ' + total + ' صح</small></div></div>' +
      '</div>' +
      '<h2>' + msg + '</h2>' +
      '<p>' + sub + '</p>' +
      '<div class="result__xp">' + icon('spark') + '+' + (20 + right * 10) + ' نقطة XP</div>' +
      '<div class="result__actions">' +
        (nx ? '<button class="btn btn--lime btn--block" data-nav="#/lesson/' + c.id + '/' + nx.id + '">المحاضرة اللي بعدها' + icon('chev') + '</button>' : '') +
        '<button class="btn btn--outline btn--block" data-nav="#/course/' + c.id + '">رجوع للكورس</button>' +
        '<button class="btn btn--ghost btn--block" data-quiz-start="1">أعد الاختبار</button>' +
      '</div>' +
      '<div class="review">' + Q.qs.map((q, i) => {
        const p = Q.picks[i];
        const ok = p !== undefined && q.opts[p].right;
        return '<div class="review__item">' +
          '<div class="review__ico ' + (ok ? 'ok' : 'no') + '">' + icon(ok ? 'check' : 'x') + '</div>' +
          '<div><div class="review__q">' + q.q + '</div>' +
          '<div class="review__a">' + (ok ? 'إجابتك صح' : 'الصح: ' + q.opts.find(o => o.right).t) + '</div></div>' +
        '</div>';
      }).join('') + '</div>' +
    '</div>';

    requestAnimationFrame(() => {
      const fg = h.querySelector('.fg');
      if (fg) fg.style.strokeDashoffset = off;
      const el = h.querySelector('[data-count]');
      if (el) {
        const target = Number(el.dataset.count);
        let n = 0;
        const step = () => {
          n += Math.max(1, Math.round(target / 18));
          if (n >= target) { el.textContent = target; return; }
          el.textContent = n;
          requestAnimationFrame(step);
        };
        setTimeout(step, 220);
      }
    });
    if (pct >= 70) window.confetti();
  }

  document.addEventListener('click', function (e) {
    const opt = e.target.closest('[data-opt]');
    if (opt && Q && !Q.locked) {
      const i = Number(opt.dataset.opt);
      Q.picks[Q.i] = i;
      Q.locked = true;
      render();
      Q.locked = false;
      return;
    }
    const next = e.target.closest('[data-next]');
    if (next && Q) { Q.i++; render(); const h = host(); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });

  /* قصاصات الاحتفال */
  window.confetti = function () {
    const cv = document.getElementById('confetti');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    cv.width = cv.clientWidth * dpr;
    cv.height = cv.clientHeight * dpr;
    cv.style.display = 'block';
    ctx.scale(dpr, dpr);
    const W = cv.clientWidth, H = cv.clientHeight;
    const colors = ['#CBF35C', '#35D6A0', '#F2B33D', '#E4703F', '#0B1F19'];
    const parts = [];
    for (let i = 0; i < 90; i++) {
      parts.push({
        x: W * 0.5 + (Math.random() - 0.5) * W * 0.35,
        y: H * 0.32,
        vx: (Math.random() - 0.5) * 7,
        vy: -Math.random() * 9 - 3,
        r: 2 + Math.random() * 4,
        c: colors[i % colors.length],
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.3,
        life: 1
      });
    }
    let t0 = performance.now();
    function frame(t) {
      const dt = Math.min(32, t - t0) / 16.7;
      t0 = t;
      ctx.clearRect(0, 0, W, H);
      let alive = 0;
      parts.forEach(p => {
        p.vy += 0.28 * dt;
        p.vx *= 0.99;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.life -= 0.008 * dt;
        if (p.life > 0 && p.y < H + 20) {
          alive++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.c;
          ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
          ctx.restore();
        }
      });
      if (alive > 0) requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, W, H); cv.style.display = 'none'; }
    }
    requestAnimationFrame(frame);
  };
})();
