/* أيقونات خطية موحّدة */
(function () {
  const P = {
    home: '<path d="M3.5 10.9 12 3.6l8.5 7.3V19a1.6 1.6 0 0 1-1.6 1.6h-4.2v-5.6H9.3v5.6H5.1A1.6 1.6 0 0 1 3.5 19z"/>',
    book: '<path d="M4.5 4.9A1.9 1.9 0 0 1 6.4 3H19.5v18H6.4a1.9 1.9 0 0 1-1.9-1.9z"/><path d="M8.6 3v18"/>',
    chart: '<path d="M4 20V13M10 20V6M16 20v-9M2.5 20h19"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20.2c.9-3.6 3.8-5.4 7.2-5.4s6.3 1.8 7.2 5.4"/>',
    play: '<path d="M8.4 5.6 18.6 12 8.4 18.4z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="7" y="5.5" width="3.6" height="13" rx="1.4" fill="currentColor" stroke="none"/><rect x="13.4" y="5.5" width="3.6" height="13" rx="1.4" fill="currentColor" stroke="none"/>',
    chev: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
    check: '<path d="M4.8 12.6 9.6 17.4 19.4 6.8"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.6V12l3.2 2"/>',
    star: '<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 17l-5.3 2.8 1.1-5.9L3.5 9.8l5.9-.8z" fill="currentColor" stroke="none"/>',
    flame: '<path d="M12 3.2c3.4 3 5.4 5.6 5.4 8.6a5.4 5.4 0 0 1-10.8 0c0-1.4.5-2.6 1.5-3.8.4 1.4 1.2 2.2 2.2 2.4-.3-2.6.2-4.7 1.7-7.2z" fill="currentColor" stroke="none"/>',
    shield: '<path d="M12 3.2 19 6v6.1c0 4.4-2.9 7.4-7 8.7-4.1-1.3-7-4.3-7-8.7V6z"/><path d="m8.8 12.2 2.2 2.2 4.2-4.4"/>',
    lock: '<rect x="4.6" y="10.4" width="14.8" height="10" rx="3"/><path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6"/>',
    download: '<path d="M12 3.8v11.4M7.6 11l4.4 4.4L16.4 11"/><path d="M4.5 18.2v1.4a1.6 1.6 0 0 0 1.6 1.6h11.8a1.6 1.6 0 0 0 1.6-1.6v-1.4"/>',
    bell: '<path d="M18 9.4a6 6 0 1 0-12 0c0 4-1.6 5.4-1.6 5.4h15.2S18 13.4 18 9.4z"/><path d="M10.2 18.4a2 2 0 0 0 3.6 0"/>',
    search: '<circle cx="11" cy="11" r="6.6"/><path d="m16 16 4.4 4.4"/>',
    more: '<circle cx="6" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
    bookmark: '<path d="M6.4 4.4h11.2v16.2L12 16.8l-5.6 3.8z"/>',
    back15: '<path d="M11.4 5.4a7.6 7.6 0 1 0 7.4 9.2"/><path d="M11.6 2.4 8 5.6l3.6 3"/>',
    fwd15: '<path d="M12.6 5.4a7.6 7.6 0 1 1-7.4 9.2"/><path d="M12.4 2.4 16 5.6l-3.6 3"/>',
    notes: '<path d="M5 4.6h14v14.8H5z"/><path d="M8.4 8.6h7.2M8.4 12h7.2M8.4 15.4h4"/>',
    quiz: '<circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .9-1 1.6v.3"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/>',
    trophy: '<path d="M8 4.4h8v4.2a4 4 0 0 1-8 0z"/><path d="M8 5.6H5.2v1.6a3 3 0 0 0 3 3M16 5.6h2.8v1.6a3 3 0 0 1-3 3"/><path d="M12 12.6v4M9 20h6"/>',
    wifi: '<path d="M3.6 8.6a13 13 0 0 1 16.8 0M6.6 12a8.4 8.4 0 0 1 10.8 0M9.6 15.4a3.9 3.9 0 0 1 4.8 0"/><circle cx="12" cy="18.6" r="1.1" fill="currentColor" stroke="none"/>',
    globe: '<circle cx="12" cy="12" r="8.6"/><path d="M3.6 12h16.8M12 3.4c2.4 2.4 3.6 5.4 3.6 8.6S14.4 18.2 12 20.6C9.6 18.2 8.4 15.2 8.4 12S9.6 5.8 12 3.4z"/>',
    help: '<circle cx="12" cy="12" r="8.6"/><path d="M9.7 9.7a2.4 2.4 0 1 1 3.2 2.2c-.7.3-.9.9-.9 1.5v.2"/><circle cx="12" cy="16.8" r="1" fill="currentColor" stroke="none"/>',
    info: '<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.4"/><circle cx="12" cy="7.9" r="1" fill="currentColor" stroke="none"/>',
    x: '<path d="M6.4 6.4l11.2 11.2M17.6 6.4 6.4 17.6"/>',
    install: '<path d="M12 3.6v9.6M8.4 9.6 12 13.2l3.6-3.6"/><path d="M5 14.6v3.2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3.2"/>',
    audio: '<path d="M4 10v4M8 6.6v10.8M12 4v16M16 7.4v9.2M20 10.4v3.2"/>',
    video: '<rect x="3.4" y="6" width="12.6" height="12" rx="3"/><path d="m16 10.6 4.6-2.6v8l-4.6-2.6z"/>',
    file: '<path d="M6 3.6h7.2L18 8.4v12H6z"/><path d="M13.2 3.6v5h4.8"/>',
    spark: '<path d="M12 3.4l1.8 5.2 5.2 1.8-5.2 1.8L12 17.4l-1.8-5.2L5 10.4l5.2-1.8z"/>',
    eye: '<path d="M2.8 12S6 6.6 12 6.6 21.2 12 21.2 12 18 17.4 12 17.4 2.8 12 2.8 12z"/><circle cx="12" cy="12" r="2.8"/>',
    logout: '<path d="M14.4 7.6V5.4a1.8 1.8 0 0 0-1.8-1.8H5.4a1.8 1.8 0 0 0-1.8 1.8v13.2a1.8 1.8 0 0 0 1.8 1.8h7.2a1.8 1.8 0 0 0 1.8-1.8v-2.2"/><path d="M9.6 12h10.8M17.4 9l3 3-3 3"/>',
    devices: '<rect x="2.8" y="5.4" width="13" height="9.4" rx="2"/><path d="M6.6 18.6h6"/><rect x="16.6" y="10.4" width="4.6" height="8" rx="1.4"/>',
    fire: '<path d="M12 3.2c3.4 3 5.4 5.6 5.4 8.6a5.4 5.4 0 0 1-10.8 0c0-1.4.5-2.6 1.5-3.8.4 1.4 1.2 2.2 2.2 2.4-.3-2.6.2-4.7 1.7-7.2z" fill="currentColor" stroke="none"/>',
    arrow: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    expand: '<path d="M4 9V4.6h4.4M20 15v4.4h-4.4M20 9V4.6h-4.4M4 15v4.4h4.4"/>'
  };

  window.icon = function (name, cls) {
    const d = P[name] || P.info;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' +
      (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true">' + d + '</svg>';
  };

  /* شعار المنصة */
  window.logoMark = function (size) {
    const s = size || 30;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 48 48" aria-hidden="true">' +
      '<rect width="48" height="48" rx="15" fill="#0B1F19"/>' +
      '<circle cx="24" cy="24" r="12.5" fill="none" stroke="#CBF35C" stroke-width="2.6"/>' +
      '<path d="M21 18.6l8.6 5.4-8.6 5.4z" fill="#CBF35C"/></svg>';
  };

  /* أغلفة الكورسات — رسوم متجهة بدل صور */
  const MOTIF = {
    fish: '<path d="M6 12c4-5.5 11-6.5 15-2.5-2 6-9 8.5-13 6.5z"/><path d="M21 9.5 25.5 6v12L21 14.5"/><circle cx="10.5" cy="11" r=".9" fill="currentColor" stroke="none"/><path d="M2 14.5c1.6 1.6 3.4 2 5 1.6"/>',
    anatomy: '<path d="M4 9c2.5-2.4 6-2.4 8.5 0s6 2.4 8.5 0"/><path d="M4 14.5c2.5-2.4 6-2.4 8.5 0s6 2.4 8.5 0"/><path d="M12 4.5v15"/><circle cx="6" cy="19" r="1.6"/><circle cx="18" cy="19" r="1.6"/>',
    internal: '<path d="M2.5 13h4l2-5 3 9 2.5-6 1.8 3h5.7"/><path d="M4 19.5h16"/>',
    surgery: '<path d="M4 20 20 4"/><path d="M15.5 4H20v4.5"/><path d="M9 15l-3 3"/><circle cx="6" cy="18" r="1.4"/>',
    food: '<path d="M12 3.5 21 8v8l-9 4.5L3 16V8z"/><path d="M3 8l9 4.5L21 8M12 12.5v8"/>',
    poultry: '<path d="M12 3.5c3.6 0 6 3.6 6 8.2 0 4.4-2.7 7.8-6 7.8s-6-3.4-6-7.8c0-4.6 2.4-8.2 6-8.2z"/><path d="M9.6 10.6c1-1.4 2.4-1.4 3.4-.4"/>'
  };

  function coverHero(course) {
    const c = course.cover;
    const motif = MOTIF[c.motif] || MOTIF.fish;
    const hex = (c.bg.match(/#[0-9A-Fa-f]{6}/g) || ['#0E3B2E', '#155B45']);
    const id = 'gh_' + course.id;
    const dots = [];
    for (let y = 0; y < 6; y++) for (let x = 0; x < 7; x++) dots.push('<circle cx="' + (18 + x * 15) + '" cy="' + (18 + y * 15) + '" r="1.4"/>');
    return '<svg viewBox="0 0 220 170" preserveAspectRatio="xMidYMid slice" class="art">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + hex[0] + '"/><stop offset="1" stop-color="' + (hex[1] || hex[0]) + '"/></linearGradient></defs>' +
      '<rect width="220" height="170" fill="url(#' + id + ')"/>' +
      '<circle cx="196" cy="18" r="74" fill="none" stroke="' + c.accent + '" stroke-opacity=".2"/>' +
      '<circle cx="196" cy="18" r="50" fill="none" stroke="' + c.accent + '" stroke-opacity=".14"/>' +
      '<g fill="' + c.accent + '" opacity=".15">' + dots.join('') + '</g>' +
      '<g transform="translate(26 66) scale(2.5)" fill="none" stroke="' + c.accent + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity=".9">' + motif + '</g>' +
      '<circle cx="20" cy="150" r="4" fill="' + c.accent + '" opacity=".8"/>' +
      '</svg>';
  }

  window.coverArt = function (course, opts) {
    const o = opts || {};
    if (o.hero) return coverHero(course);
    const id = 'g_' + course.id + (o.suffix || '');
    const c = course.cover;
    const motif = MOTIF[c.motif] || MOTIF.fish;
    const hex = (c.bg.match(/#[0-9A-Fa-f]{6}/g) || ['#0E3B2E', '#155B45']);
    const dots = [];
    for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++) dots.push('<circle cx="' + (16 + x * 15) + '" cy="' + (18 + y * 15) + '" r="1.3"/>');
    return '<svg viewBox="0 0 220 124" preserveAspectRatio="xMidYMid slice" class="art">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + hex[0] + '"/>' +
      '<stop offset="1" stop-color="' + (hex[1] || hex[0]) + '"/></linearGradient></defs>' +
      '<rect width="220" height="124" fill="url(#' + id + ')"/>' +
      '<circle cx="196" cy="14" r="58" fill="none" stroke="' + c.accent + '" stroke-opacity=".22"/>' +
      '<circle cx="196" cy="14" r="38" fill="none" stroke="' + c.accent + '" stroke-opacity=".16"/>' +
      '<g fill="' + c.accent + '" opacity=".16">' + dots.join('') + '</g>' +
      '<g transform="translate(20 24) scale(2.1)" fill="none" stroke="' + c.accent + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity=".92">' + motif + '</g>' +
      '<circle cx="20" cy="112" r="4" fill="' + c.accent + '" opacity=".85"/>' +
      '</svg>';
  };
})();
