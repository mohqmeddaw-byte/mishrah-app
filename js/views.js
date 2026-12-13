/* الواجهات */
(function () {
  const D = window.DATA;

  function courseCard(c) {
    const st = courseStats(c);
    const ins = instructor(c.instructor);
    const enrolled = S.enrolled.indexOf(c.id) >= 0;
    return '<a class="course" href="#/course/' + c.id + '">' +
      '<div class="cover">' + coverArt(c) +
        '<span class="cover__tag">' + (c.kind === 'audio' ? 'صوتي' : 'فيديو') + '</span>' +
        '<span class="cover__len">' + icon('clock') + fmtLong(st.secs) + '</span>' +
      '</div>' +
      '<div class="course__body">' +
        '<div class="course__title">' + c.title + '</div>' +
        '<div class="course__meta">' +
          '<span>' + ins.name + '</span><span class="dot"></span>' +
          '<span>' + st.total + ' محاضرة</span><span class="dot"></span>' +
          '<span class="star">' + icon('star') + c.rating + '</span>' +
        '</div>' +
        (enrolled
          ? '<div class="progress progress--lime"><i style="width:' + st.pct + '%"></i></div>' +
            '<div class="progress-note"><span>أكملت ' + st.done + ' من ' + st.total + '</span><span>' + st.pct + '%</span></div>'
          : '') +
      '</div></a>';
  }

  function rowCard(c) {
    const ins = instructor(c.instructor);
    const st = courseStats(c);
    return '<a class="row-card" href="#/course/' + c.id + '">' +
      '<div class="row-card__art">' + coverArt(c, { suffix: 'r' }) + '</div>' +
      '<div class="row-card__body">' +
        '<div class="row-card__title">' + c.title + '</div>' +
        '<div class="row-card__meta">' + ins.name + '<span class="dot"></span>' +
          (c.soon ? 'يُفتح قريبًا' : st.total + ' محاضرة') + '<span class="dot"></span>' + c.rating + ' ★</div>' +
      '</div>' +
      '<span class="lesson__chev">' + icon('chev') + '</span>' +
    '</a>';
  }

  function continueTarget() {
    const last = S.lastLesson || { course: 'fish', lesson: 'l3' };
    let c = getCourse(last.course) || D.COURSES[0];
    let l = getLesson(c.id, last.lesson);
    if (!l) { c = D.COURSES[0]; l = c.lessons[0]; }
    const p = (S.progress[c.id] || {})[l.id] || { pos: 0 };
    const pct = Math.min(99, Math.round(((p.pos || 0) / l.duration) * 100)) || 0;
    return { c, l, pct, left: Math.max(0, l.duration - (p.pos || 0)), idx: c.lessons.indexOf(l) + 1 };
  }

  window.viewHome = function () {
    const t = continueTarget();
    const ins = instructor(t.c.instructor);
    const enrolled = S.enrolled.map(id => getCourse(id)).filter(Boolean);
    const explore = D.COURSES.filter(c => S.enrolled.indexOf(c.id) < 0);

    return '<div class="view">' +
      '<div class="hero">' +
        '<div class="hero__dots"></div>' +
        '<div class="hero__top">' +
          '<span class="hero__tag"><i></i>داخل المحاضرة</span>' +
          '<span class="hero__count">' + t.idx + ' من ' + t.c.lessons.length + '</span>' +
        '</div>' +
        '<div class="hero__title">' + t.l.title + '</div>' +
        '<div class="hero__sub">' + t.c.title + ' · ' + ins.name + '</div>' +
        '<div class="hero__bar"><i style="width:' + t.pct + '%"></i></div>' +
        '<div class="hero__foot">' +
          '<button class="hero__play" data-nav="#/lesson/' + t.c.id + '/' + t.l.id + '" aria-label="كمّل المحاضرة">' + icon('play') + '</button>' +
          '<div class="hero__cta">كمّل المحاضرة<span>متبقي ' + fmt(t.left) + '</span></div>' +
          '<div class="hero__right"><div class="hero__pct">' + t.pct + '%<small>مكتمل</small></div></div>' +
        '</div>' +
      '</div>' +

      '<div class="stats">' +
        '<div class="stat"><div class="stat__value">' + S.streak + ' <small>يوم</small></div><div class="stat__label">سلسلة المذاكرة</div></div>' +
        '<div class="stat"><div class="stat__value">' + minutesWatched() + ' <small>د</small></div><div class="stat__label">سمعت هذا الأسبوع</div></div>' +
        '<div class="stat"><div class="stat__value">' + quizAvg() + '<small>%</small></div><div class="stat__label">متوسط الاختبارات</div></div>' +
      '</div>' +

      '<div class="section">' +
        '<div class="section__head"><div class="section__title">كورساتك</div>' +
          '<a class="section__link" href="#/courses">الكل ' + icon('chev') + '</a></div>' +
        enrolled.map(courseCard).join('') +
      '</div>' +

      '<div class="section">' +
        '<div class="section__head"><div class="section__title">مقترح لك</div>' +
          '<a class="section__link" href="#/courses">استكشف ' + icon('chev') + '</a></div>' +
        explore.slice(0, 4).map(rowCard).join('') +
      '</div>' +

      '<div class="section">' +
        '<div class="section__head"><div class="section__title">دكاترة على المنصة</div></div>' +
        '<div class="people">' + Object.keys(D.INSTRUCTORS).map(k => {
          const p = D.INSTRUCTORS[k];
          return '<div class="person"><div class="avatar avatar--' + p.tone + '">' + p.initials + '</div>' +
            '<div class="person__name">' + p.name.replace('د. ', '') + '</div>' +
            '<div class="person__role">' + p.role + '</div></div>';
        }).join('') + '</div>' +
      '</div>' +

      '<div class="foot-note">مِشرَح · نموذج تجريبي v0.1<br>المحتوى الأول من ملاحظاتك في أمراض الأسماك</div>' +
    '</div>';
  };

  window.viewCourses = function (cat) {
    const active = cat || 'all';
    const list = D.COURSES.filter(c => active === 'all' || c.category === active);
    return '<div class="view">' +
      '<div class="section__head" style="margin-top:6px"><div class="section__title" style="font-size:21px">استكشف الكورسات</div></div>' +
      '<div class="chips">' + D.CATEGORIES.map(x =>
        '<button class="chip' + (x.id === active ? ' is-on' : '') + '" data-cat="' + x.id + '">' + x.label + '</button>').join('') + '</div>' +
      '<div class="section" style="margin-top:14px">' + (list.length ? list.map(courseCard).join('') :
        '<div class="big-card center muted tiny">مفيش كورسات في القسم ده لسه</div>') + '</div>' +
    '</div>';
  };

  window.viewCourse = function (id, tab) {
    const c = getCourse(id);
    if (!c) return '<div class="view"><div class="big-card">الكورس مش موجود</div></div>';
    const ins = instructor(c.instructor);
    const st = courseStats(c);
    const p = S.progress[c.id] || {};
    const active = tab || 'lessons';

    const lessons = c.lessons.length ? c.lessons.map((l, i) => {
      const state = lessonState(c, l, i);
      const lp = p[l.id];
      const num = state === 'done' ? icon('check') : state === 'locked' ? icon('lock') : (i + 1);
      const meta = state === 'locked'
        ? '<span>يفتح بعد المحاضرة السابقة</span>'
        : '<span>' + fmt(l.duration) + '</span>' +
          (l.quiz && l.quiz.length ? '<span class="lesson__badge lesson__badge--quiz">' + icon('quiz') + l.quiz.length + ' أسئلة</span>' : '') +
          (lp && lp.done ? '<span class="lesson__badge">' + icon('check') + lp.score + '/' + lp.total + '</span>' : '');
      return '<div class="lesson lesson--' + state + '" data-lesson="' + l.id + '" data-state="' + state + '">' +
        '<div class="lesson__num">' + num + '</div>' +
        '<div class="lesson__body"><div class="lesson__title">' + l.title + '</div><div class="lesson__meta">' + meta + '</div></div>' +
        '<span class="lesson__chev">' + icon('chev') + '</span>' +
      '</div>';
    }).join('') : '<div class="big-card center"><div class="muted tiny" style="line-height:1.9">المحاضرات بتتنزل تدريجيًا.<br>فعّل الإشعارات وهتعرف أول ما الكورس يفتح.</div></div>';

    return '<div class="view view--flush" style="padding-bottom:0">' +
      '<div class="hero-cover">' + coverArt(c, { hero: true }) +
        '<div class="hero-cover__scrim"></div>' +
        '<div class="hero-cover__bar">' +
          '<button class="iconbtn" data-nav="#/home" aria-label="رجوع">' + icon('chev') + '</button>' +
          '<button class="iconbtn" data-toast="اتحفظ في كورساتك" aria-label="حفظ">' + icon('bookmark') + '</button>' +
        '</div>' +
        '<div class="hero-cover__info">' +
          '<div class="hero-cover__kicker">' +
            '<span class="tag tag--lime">' + (c.kind === 'audio' ? 'محاضرات صوتية' : 'محاضرات فيديو') + '</span>' +
            c.tags.map(t => '<span class="tag">' + t + '</span>').join('') +
          '</div>' +
          '<div class="hero-cover__title">' + c.title + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="sheet">' +
        '<div class="teacher">' +
          '<div class="avatar avatar--' + ins.tone + '">' + ins.initials + '</div>' +
          '<div><div class="teacher__name">' + ins.name + '</div><div class="teacher__role">' + ins.role + '</div></div>' +
          '<button class="btn btn--sm btn--ghost" data-toast="تمت المتابعة">متابعة</button>' +
        '</div>' +

        '<div class="facts">' +
          '<div class="fact"><b>' + st.total + '</b><span>محاضرة</span></div>' +
          '<div class="fact"><b>' + courseMinutes(c) + ' د</b><span>المدة</span></div>' +
          '<div class="fact"><b>' + c.rating + '</b><span>' + c.ratings + ' تقييم</span></div>' +
        '</div>' +

        '<div class="enroll">' +
          '<div class="enroll__txt">' +
            '<div class="enroll__t">' + (st.done ? 'أكملت ' + st.done + ' من ' + st.total + ' محاضرة' : 'لسه ما بدأتش الكورس') + '</div>' +
            '<div class="enroll__s">' + st.pct + '% من الكورس · ' + st.done + ' اختبار خلصت</div>' +
          '</div>' +
          '<button class="btn btn--lime" data-continue="' + c.id + '">' + (st.done ? 'كمّل' : 'ابدأ') + '</button>' +
        '</div>' +

        '<div class="segmented" data-seg>' +
          '<button class="' + (active === 'lessons' ? 'is-on' : '') + '" data-tab="lessons">المحاضرات</button>' +
          '<button class="' + (active === 'about' ? 'is-on' : '') + '" data-tab="about">عن الكورس</button>' +
          '<button class="' + (active === 'files' ? 'is-on' : '') + '" data-tab="files">ملفات</button>' +
        '</div>' +

        '<div data-panel="lessons"' + (active !== 'lessons' ? ' hidden' : '') + '><div class="lessons">' + lessons + '</div></div>' +
        '<div data-panel="about"' + (active !== 'about' ? ' hidden' : '') + '><div class="about-text mt12">' +
          '<p>' + c.about + '</p>' +
          '<p class="tiny muted">المحتوى متاح أونلاين وأوفلاين بعد التحميل. الحساب مربوط بجهاز واحد، والعلامة المائية باسمك بتظهر على كل محاضرة.</p>' +
        '</div></div>' +
        '<div data-panel="files"' + (active !== 'files' ? ' hidden' : '') + '><div class="mt12">' +
          (c.attachment
            ? '<a class="file-row" href="' + c.attachment.url + '" target="_blank" rel="noopener">' +
              '<div class="file-row__icon">' + icon('file') + '</div>' +
              '<div><div class="file-row__name">' + c.attachment.name + '</div><div class="file-row__meta">' + c.attachment.meta + '</div></div>' +
              '<span class="iconbtn">' + icon('download') + '</span></a>'
            : '<div class="big-card center muted tiny" style="line-height:1.9">مفيش ملفات مرفوعة على الكورس ده لسه</div>') +
        '</div></div>' +
        '<div style="height:34px"></div>' +
      '</div>' +
    '</div>';
  };
})();

/* ————— المحاضرة والتقدم والحساب ————— */
(function () {
  const D = window.DATA;

  function bars(seed, n) {
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 9973;
    const out = [];
    for (let i = 0; i < n; i++) {
      h = (h * 1103515245 + 12345) % 2147483648;
      const v = 18 + (h % 78);
      out.push('<i style="height:' + v + '%"></i>');
    }
    return out.join('');
  }

  window.viewLesson = function (cid, lid, tab) {
    const c = getCourse(cid);
    const l = c && getLesson(cid, lid);
    if (!l) return '<div class="view"><div class="big-card">المحاضرة مش موجودة</div></div>';
    const i = c.lessons.indexOf(l);
    const p = (S.progress[cid] || {})[l.id] || { done: false, score: 0, total: 0, pos: 0 };
    const active = tab || 'points';
    const st = D.STUDENT;
    const isVideo = l.media.type === 'video';

    const media = isVideo
      ? '<video playsinline preload="metadata" poster="' + l.media.poster + '" src="' + l.media.src + '"></video>'
      : '<div class="player__glow"></div>' +
        '<div class="player__art"><span class="player__ring"></span><span class="player__ring"></span>' + icon('audio') + '</div>';

    return '<div class="view">' +
      '<div class="player" id="player" data-kind="' + l.media.type + '" data-cid="' + cid + '" data-lid="' + l.id + '">' +
        '<div class="player__stage">' + media +
          '<span class="player__shield">' + icon('shield') + 'منع التسجيل</span>' +
          '<button class="player__speed" data-speed>1×</button>' +
          '<div class="player__wm"><span>' + st.name + ' · ' + st.phone + '</span></div>' +
          '<div class="player__center"><button class="player__bigplay" data-play aria-label="تشغيل">' + icon('play') + '</button></div>' +
        '</div>' +
        '<div class="player__ctrl">' +
          '<div class="player__seek"><i data-seekfill></i></div>' +
          '<div class="wave" data-wave>' + bars(cid + l.id, 52) + '</div>' +
          '<div class="player__time"><span data-cur>0:00</span><span data-dur>' + fmt(l.duration) + '</span></div>' +
          '<div class="player__buttons">' +
            '<button class="player__btn" data-seek="-15" aria-label="رجوع 15 ثانية">' + icon('back15') + '</button>' +
            '<button class="player__btn player__btn--main" data-play aria-label="تشغيل">' + icon('play') + '</button>' +
            '<button class="player__btn" data-seek="15" aria-label="تقديم 15 ثانية">' + icon('fwd15') + '</button>' +
          '</div>' +
        '</div>' +
        (isVideo ? '' : '<audio preload="metadata" src="' + l.media.src + '"></audio>') +
      '</div>' +

      '<div class="lesson-head">' +
        '<h1>' + l.title + '</h1>' +
        '<div class="lesson-head__meta">' +
          '<span>' + c.title + '</span><span class="dot"></span>' +
          '<span>محاضرة ' + (i + 1) + ' من ' + c.lessons.length + '</span><span class="dot"></span>' +
          '<span>' + fmt(l.duration) + '</span>' +
          (l.quiz && l.quiz.length ? '<span class="dot"></span><span>' + l.quiz.length + ' أسئلة</span>' : '') +
        '</div>' +
      '</div>' +

      '<div class="segmented" data-seg>' +
        '<button class="' + (active === 'points' ? 'is-on' : '') + '" data-tab="points">نقاط المحاضرة</button>' +
        '<button class="' + (active === 'quiz' ? 'is-on' : '') + '" data-tab="quiz">الاختبار</button>' +
        '<button class="' + (active === 'notes' ? 'is-on' : '') + '" data-tab="notes">ملاحظاتي</button>' +
      '</div>' +

      '<div data-panel="points"' + (active !== 'points' ? ' hidden' : '') + '><div class="points">' +
        l.points.map((t, n) => '<div class="point"><div class="point__n">' + (n + 1) + '</div><p>' + t + '</p></div>').join('') +
      '</div></div>' +

      '<div data-panel="quiz"' + (active !== 'quiz' ? ' hidden' : '') + ' data-quiz-host>' + quizStart(l, p) + '</div>' +

      '<div data-panel="notes"' + (active !== 'notes' ? ' hidden' : '') + '><div class="notes-box">' +
        '<textarea data-notes placeholder="اكتب اللي فهمته من المحاضرة هنا…">' + ((S.notes[cid + '/' + l.id]) || '') + '</textarea>' +
        '<div class="notes-box__hint">' + icon('check') + 'بيتحفظ تلقائيًا على الجهاز</div>' +
      '</div></div>' +
      '<div style="height:26px"></div>' +
    '</div>';
  };

  function quizStart(l, p) {
    if (!l.quiz || !l.quiz.length) {
      return '<div class="big-card center mt12"><div class="muted tiny" style="line-height:1.9">المحاضرة دي ملهاش اختبار.<br>ركّز في الصوت وكمّل اللي بعدها.</div></div>';
    }
    if (p.done) {
      return '<div class="quiz-start"><div class="quiz-start__k">خلصت الاختبار</div>' +
        '<h3>نتيجتك ' + p.score + ' من ' + p.total + '</h3>' +
        '<p>تقدر تعيده في أي وقت — الأسئلة بتتغير ترتيبها.</p>' +
        '<button class="btn btn--lime btn--block" data-quiz-start="1">أعد الاختبار</button></div>';
    }
    return '<div class="quiz-start"><div class="quiz-start__k">اختبار سريع</div>' +
      '<h3>' + l.quiz.length + ' أسئلة على المحاضرة</h3>' +
      '<p>سؤال ورا سؤال، وكل إجابة بيظهر تفسيرها فورًا. النتيجة بتتحفظ في تقدمك.</p>' +
      '<button class="btn btn--lime btn--block" data-quiz-start="1">' + icon('play') + 'ابدأ الاختبار</button></div>';
  }

  window.viewProgress = function () {
    const days = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'];
    const today = todayIndex();
    const totalDone = D.COURSES.reduce((a, c) => a + courseStats(c).done, 0);
    const totalLessons = D.COURSES.reduce((a, c) => a + c.lessons.length, 0);
    const enrolled = S.enrolled.map(getCourse).filter(c => c && c.lessons.length);

    return '<div class="view">' +
      '<div class="section__head" style="margin-top:6px"><div class="section__title" style="font-size:21px">تقدمك</div>' +
        '<span class="pill pill--soft">' + icon('flame') + S.streak + ' أيام</span></div>' +

      '<div class="big-card">' +
        '<div class="week">' + days.map((d, i) =>
          '<div class="day' + (S.week[i] ? ' is-on' : '') + (i === today ? ' is-today' : '') + '">' +
            '<div class="day__l">' + d + '</div>' +
            '<div class="day__c">' + (S.week[i] ? icon('check') : '') + '</div></div>').join('') +
        '</div>' +
        '<div class="divider"></div>' +
        '<div style="display:flex;align-items:center;gap:14px">' +
          '<div style="flex:1">' +
            '<div class="mini__v" style="font-size:26px">' + totalDone + ' <small>من ' + totalLessons + ' محاضرة</small></div>' +
            '<div class="mini__l">إجمالي المحاضرات اللي خلصتها</div>' +
          '</div>' +
          '<div style="text-align:center">' +
            '<div class="hero__pct" style="color:var(--ink);font-size:22px">' + S.xp + '</div>' +
            '<div class="mini__l">نقاط XP</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid-2">' +
        '<div class="mini"><div class="mini__v">' + minutesWatched() + ' <small>دقيقة</small></div><div class="mini__l">وقت المذاكرة</div>' +
          '<div class="mini__bar"><i style="width:' + Math.min(100, minutesWatched()) + '%"></i></div></div>' +
        '<div class="mini"><div class="mini__v">' + quizAvg() + '<small>%</small></div><div class="mini__l">متوسط الاختبارات</div>' +
          '<div class="mini__bar"><i style="width:' + quizAvg() + '%"></i></div></div>' +
      '</div>' +

      '<div class="section"><div class="section__head"><div class="section__title">تقدمك في الكورسات</div></div>' +
        enrolled.map(c => {
          const st = courseStats(c);
          return '<a class="row-card" href="#/course/' + c.id + '">' +
            '<div class="row-card__art">' + coverArt(c, { suffix: 'p' }) + '</div>' +
            '<div class="row-card__body"><div class="row-card__title">' + c.title + '</div>' +
              '<div class="progress" style="margin-top:8px"><i style="width:' + st.pct + '%"></i></div>' +
              '<div class="progress-note" style="margin-top:5px"><span>' + st.done + ' من ' + st.total + '</span><span>' + st.pct + '%</span></div>' +
            '</div></a>';
        }).join('') +
      '</div>' +

      '<div class="section"><div class="section__head"><div class="section__title">إنجازاتك</div></div>' +
        '<div class="badges">' +
          '<div class="badge"><div class="badge__ico">' + icon('spark') + '</div><div class="badge__t">أول محاضرة</div></div>' +
          '<div class="badge' + (quizAvg() >= 80 ? '' : ' badge--off') + '"><div class="badge__ico">' + icon('trophy') + '</div><div class="badge__t">شاطر في الاختبارات</div></div>' +
          '<div class="badge' + (S.streak >= 7 ? '' : ' badge--off') + '"><div class="badge__ico">' + icon('flame') + '</div><div class="badge__t">7 أيام متواصلة</div></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  };

  window.viewProfile = function () {
    const st = D.STUDENT;
    const s = S.settings;
    return '<div class="view">' +
      '<div class="profile-card">' +
        '<div class="avatar avatar--lg">' + st.initials + '</div>' +
        '<div><div class="profile-card__name">' + st.name + '</div>' +
          '<div class="profile-card__sub">' + st.university + '</div>' +
          '<div class="profile-card__sub" style="margin-top:6px"><span class="pill pill--lime" style="height:24px;font-size:11px">' + st.year + '</span></div></div>' +
      '</div>' +

      '<div class="stats" style="margin-top:12px">' +
        '<div class="stat"><div class="stat__value">' + S.enrolled.length + '</div><div class="stat__label">كورس</div></div>' +
        '<div class="stat"><div class="stat__value">' + S.xp + '</div><div class="stat__label">نقطة XP</div></div>' +
        '<div class="stat"><div class="stat__value">' + S.streak + '</div><div class="stat__label">يوم متواصل</div></div>' +
      '</div>' +

      '<div class="shield-card">' +
        '<div class="shield-card__head">' +
          '<div class="shield-card__ico">' + icon('shield') + '</div>' +
          '<div><div class="shield-card__t">الحماية والحساب</div><div class="shield-card__s">جهاز واحد فقط · بدون تسجيل شاشة</div></div>' +
        '</div>' +
        '<div class="shield-row"><span>الجهاز المرتبط</span><span class="shield-row__v">' + st.device + '</span></div>' +
        '<div class="shield-row"><span>منع تسجيل الشاشة</span><span class="shield-row__v">' + icon('check') + 'مفعّل</span></div>' +
        '<div class="shield-row"><span>علامة مائية باسمك</span><span class="shield-row__v">' + icon('check') + 'ظاهرة</span></div>' +
        '<button class="btn" data-nav="#/locked">' + icon('devices') + 'معاينة شاشة القفل</button>' +
      '</div>' +

      '<div class="list">' +
        row('bell', 'الإشعارات', '<span class="switch' + (s.notifications ? ' is-on' : '') + '" data-toggle="notifications"></span>') +
        row('download', 'تحميل المحاضرات على الواي فاي فقط', '<span class="switch' + (s.wifiOnly ? ' is-on' : '') + '" data-toggle="wifiOnly"></span>') +
        row('install', 'ثبّت التطبيق على الشاشة', '<span class="list-row__s">Android</span>', 'data-install') +
      '</div>' +

      '<div class="list">' +
        row('globe', 'اللغة', '<span class="list-row__s">العربية</span>') +
        row('help', 'المساعدة والدعم', '') +
        row('info', 'عن مِشرَح', '<span class="list-row__s">v0.1 تجريبي</span>', 'data-about') +
      '</div>' +

      '<div class="list"><button class="list-row" data-logout>' +
        '<div class="list-row__ico">' + icon('logout') + '</div>' +
        '<div class="list-row__t">تسجيل الخروج من كل الأجهزة</div>' +
        '<span class="list-row__chev">' + icon('chev') + '</span></button></div>' +

      '<div class="foot-note">نموذج تجريبي للعرض فقط · مش منشور على متجر<br>كل الأسماء والدكاترة هنا افتراضية ما عدا محتوى الأسماك</div>' +
    '</div>';
  };

  function row(ico, title, right, attr) {
    const isSwitch = (right || '').indexOf('switch') >= 0;
    return '<button class="list-row"' + (attr ? ' ' + attr : '') + ' data-row>' +
      '<div class="list-row__ico">' + icon(ico) + '</div>' +
      '<div class="list-row__t">' + title + '</div>' + (right || '') +
      (isSwitch ? '' : '<span class="list-row__chev">' + icon('chev') + '</span>') + '</button>';
  }

  window.viewLocked = function () {
    return '<div class="locked">' +
      '<div class="locked__ico">' + icon('lock') + '</div>' +
      '<h2>حسابك مفتوح<br>على جهاز تاني</h2>' +
      '<p>حساب مِشرَح بيشتغل على جهاز واحد في نفس الوقت. لو حد تاني دخل بحسابك، الجهاز ده بيتقفل تلقائيًا لحماية المحاضرات.</p>' +
      '<div class="locked__device">الجهاز النشط حاليًا: <span>' + D.STUDENT.device + '</span></div>' +
      '<button class="btn btn--lime" data-nav="#/profile">استخدم الجهاز ده بدل التاني</button>' +
      '<div class="locked__back" data-nav="#/profile">رجوع</div>' +
    '</div>';
  };
})();
