(function () {
  'use strict';

  var D = window.SAFAR_DATA || { countries: [] };
  var TG = window.Telegram && window.Telegram.WebApp;
  var inTg = !!(TG && TG.platform && TG.platform !== 'unknown');
  var app = document.getElementById('app');
  var sheetWrap = document.getElementById('sheet-wrap');
  var sheetBody = document.getElementById('sheet-body');
  var toastEl = document.getElementById('toast');

  var IC = {
    logo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M15.5 3.6a8.6 8.6 0 1 0 5.2 12.2A7 7 0 0 1 15.5 3.6z" fill="currentColor"/><path d="M17.6 7.2l.7 1.7 1.8.2-1.4 1.2.4 1.8-1.5-1-1.6 1 .5-1.8-1.4-1.2 1.8-.2z" fill="currentColor"/></svg>',
    food: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 3c-2 1.5-3 4-3 7v2h3m0-9v18"/></svg>',
    sight: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.6-2.5h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.2" r="3.4"/></svg>',
    rest: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V11M12 11c0-3 2-5 5-5 0 3-2 5-5 5zM12 13c0-2.500-1.800-4.500-4.500-4.500 0 2.500 1.800 4.500 4.500 4.500zM5 21h14"/><circle cx="18.500" cy="4.500" r="1.500"/></svg>',
    mosque: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5v2M6 21v-7.5a6 6 0 0 1 12 0V21M3 21h18M12 4.5c3 2 4.5 3.6 4.5 6M12 4.5c-3 2-4.5 3.6-4.5 6M10 21v-3.5a2 2 0 0 1 4 0V21"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 20.3S4 15.4 4 9.6A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 8 2.3c0 5.8-8 10.7-8 10.7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    locate: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l6.5 18L12 16l-6.5 4z"/></svg>',
    route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5L21 3l-8.500 18-2.300-7.200z"/></svg>'
  };

  var CAT = {
    food: { one: 'Еда', tab: 'Еда', color: 'var(--food)' },
    sight: { one: 'Локация', tab: 'Локации', color: 'var(--sight)' },
    rest: { one: 'Отдых', tab: 'Отдых', color: 'var(--rest)' },
    mosque: { one: 'Мечеть', tab: 'Мечети', color: 'var(--mosque)' }
  };
  var HALAL = {
    certified: 'Халяль-сертификат',
    muslim_owned: 'Заявлено как халяль',
    no_pork: 'Без свинины · уточняйте'
  };
  var HALAL_ORDER = { certified: 0, muslim_owned: 1, no_pork: 2 };
  var INFO = [
    ['visa', '🛂', 'Виза и въезд'],
    ['halal', '🍽', 'Халяль в стране'],
    ['currency', '💱', 'Деньги'],
    ['sim', '📶', 'Связь и интернет'],
    ['transport', '🚕', 'Транспорт'],
    ['etiquette', '🤝', 'Важно знать'],
    ['season', '☀️', 'Когда ехать'],
    ['plugs', '🔌', 'Розетки'],
    ['emergency', '🆘', 'Экстренные номера']
  ];

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function country(id) {
    for (var i = 0; i < D.countries.length; i++) if (D.countries[i].id === id) return D.countries[i];
    return null;
  }
  function cityOf(c, id) {
    for (var i = 0; i < c.cities.length; i++) if (c.cities[i].id === id) return c.cities[i];
    return null;
  }
  function placeOf(c, id) {
    for (var i = 0; i < c.places.length; i++) if (c.places[i].id === id) return c.places[i];
    return null;
  }
  function plural(n, a, b, c) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return a;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return b;
    return c;
  }
  function haptic(kind) {
    if (!inTg || !TG.HapticFeedback) return;
    try {
      if (kind === 'select') TG.HapticFeedback.selectionChanged();
      else TG.HapticFeedback.impactOccurred('light');
    } catch (e) {}
  }
  var toastTimer;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 1900);
  }
  function cap(t) { t = String(t || ''); return t.charAt(0).toUpperCase() + t.slice(1); }
  function title(p) { return p.cat === 'food' ? p.name : (p.nameRu || p.name); }
  function mapsUrl(c, p) {
    var q;
    if (p.address) q = p.name + ', ' + p.address;
    else if (p.lat != null && p.lng != null) q = p.lat + ',' + p.lng;
    else q = p.name + ', ' + c.nameEn;
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  }

  // ---------- favourites ----------
  var FAV_KEY = 'safar_favs';
  var favs = {};
  function favLoad() {
    try { (localStorage.getItem(FAV_KEY) || '').split(',').forEach(function (k) { if (k) favs[k] = 1; }); } catch (e) {}
    if (inTg && TG.CloudStorage && TG.isVersionAtLeast && TG.isVersionAtLeast('6.9')) {
      try {
        TG.CloudStorage.getItem(FAV_KEY, function (err, val) {
          if (err || !val) return;
          var changed = false;
          val.split(',').forEach(function (k) { if (k && !favs[k]) { favs[k] = 1; changed = true; } });
          if (changed) { favSave(); render(true); }
        });
      } catch (e) {}
    }
  }
  function favSave() {
    var v = Object.keys(favs).join(',');
    try { localStorage.setItem(FAV_KEY, v); } catch (e) {}
    if (inTg && TG.CloudStorage && TG.isVersionAtLeast && TG.isVersionAtLeast('6.9')) {
      try { TG.CloudStorage.setItem(FAV_KEY, v.slice(0, 4000)); } catch (e) {}
    }
  }
  function isFav(cid, pid) { return !!favs[cid + '/' + pid]; }
  function favToggle(cid, pid) {
    var k = cid + '/' + pid;
    if (favs[k]) { delete favs[k]; toast('Убрано из избранного'); }
    else { favs[k] = 1; toast('Сохранено в избранное'); }
    favSave();
    haptic();
  }

  // ---------- state & routing ----------
  var S = { view: 'home', country: null, tab: 'food', city: 'all', place: null };
  var query = '';
  var mapCats = { food: true, sight: true, rest: true, mosque: true };
  var lastKey = '';

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function go(patch, push) {
    for (var k in patch) S[k] = patch[k];
    if (push) history.pushState(clone(S), '');
    else history.replaceState(clone(S), '');
    render();
  }
  window.addEventListener('popstate', function (e) {
    S = e.state ? clone(e.state) : { view: 'home', country: null, tab: 'food', city: 'all', place: null };
    render();
  });

  function render(force) {
    var key = [S.view, S.country, S.tab, S.city].join('|');
    if (force || key !== lastKey) {
      var viewChanged = lastKey.split('|').slice(0, 2).join('|') !== [S.view, S.country].join('|');
      lastKey = key;
      destroyMap();
      if (S.view === 'country' && country(S.country)) renderCountry(viewChanged);
      else renderHome();
      if (viewChanged) window.scrollTo(0, 0);
    }
    syncSheet();
    if (inTg && TG.BackButton) {
      try { if (S.view !== 'home' || S.place) TG.BackButton.show(); else TG.BackButton.hide(); } catch (e) {}
    }
  }

  // ---------- cards ----------
  function favBtn(cid, pid) {
    return '<span role="button" tabindex="0" class="fav' + (isFav(cid, pid) ? ' on' : '') + '" data-fav="' + esc(cid + '/' + pid) + '" aria-label="В избранное">' + IC.heart + '</span>';
  }
  function metaLine(c, p, withCity) {
    var parts = [];
    if (p.cat === 'food' && p.cuisine) parts.push(cap(p.cuisine));
    if (p.area) parts.push(p.area);
    if (withCity) { var ct = cityOf(c, p.city); if (ct && ct.name !== p.area) parts.push(ct.name); }
    if (p.cat === 'food' && p.price) parts.push(new Array(p.price + 1).join('$'));
    return parts.map(esc).join(' · ');
  }
  function rowCard(c, p, withCity) {
    var h = '<button class="row" data-open="' + esc(c.id + '/' + p.id) + '">' +
      '<span class="row-ic ' + p.cat + '">' + IC[p.cat] + '</span><span class="row-main">' +
      '<h3>' + esc(title(p)) + '</h3><p class="meta">' + metaLine(c, p, withCity) + '</p>';
    if (p.cat === 'food' && p.halal && HALAL[p.halal]) h += '<span class="badge ' + p.halal + '">' + HALAL[p.halal] + '</span>';
    h += '</span>' + favBtn(c.id, p.id) + '</button>';
    return h;
  }
  function photoCard(c, p, withCity) {
    return '<button class="photo ' + p.cat + '" data-open="' + esc(c.id + '/' + p.id) + '">' +
      (p.img ? '<img loading="lazy" src="' + esc(p.img) + '" alt="" onerror="this.remove()">' : '') +
      '<span class="photo-ph">' + IC[p.cat] + '</span>' +
      '<span class="photo-body"><h3>' + esc(title(p)) + '</h3><p class="meta">' + metaLine(c, p, withCity) + '</p></span>' +
      favBtn(c.id, p.id) + '</button>';
  }

  // ---------- home ----------
  function renderHome() {
    var h = '<header class="home-head"><div class="brand"><div class="brand-mark">' + IC.logo + '</div><div class="brand-name">Сафар</div></div>' +
      '<h1 class="home-title">Халяльная еда, красивые места и мечети — <em>в одном месте</em></h1>' +
      '<p class="home-sub">Выбери страну: всё нужное в поездке собрано здесь, без десяти разных сайтов.</p></header>';
    h += '<div class="section-title">Куда летим</div><div class="countries">';
    D.countries.forEach(function (c) {
      var n = { food: 0, sight: 0, rest: 0, mosque: 0 };
      c.places.forEach(function (p) { n[p.cat]++; });
      h += '<button class="ccard" data-country="' + esc(c.id) + '">' +
        (c.hero ? '<img src="' + esc(c.hero) + '" alt="" onerror="this.remove()">' : '') +
        '<span class="ccard-body"><span class="ccard-name">' + esc(c.flag) + ' ' + esc(c.name) + '</span>' +
        '<span class="ccard-tag">' + esc(c.tagline) + '</span><span class="ccard-counts">' +
        '<span class="pill">' + n.food + ' ' + plural(n.food, 'кафе', 'кафе', 'кафе') + '</span>' +
        '<span class="pill">' + n.sight + ' ' + plural(n.sight, 'локация', 'локации', 'локаций') + '</span>' +
        (n.rest ? '<span class="pill">' + n.rest + ' ' + plural(n.rest, 'место отдыха', 'места отдыха', 'мест отдыха') + '</span>' : '') +
        '<span class="pill">' + n.mosque + ' ' + plural(n.mosque, 'мечеть', 'мечети', 'мечетей') + '</span>' +
        '</span></span></button>';
    });
    h += '</div>';

    var favList = [];
    Object.keys(favs).forEach(function (k) {
      var a = k.split('/'), c = country(a[0]), p = c && placeOf(c, a[1]);
      if (p) favList.push([c, p]);
    });
    if (favList.length) {
      h += '<div class="section-title">Избранное</div><div class="list" style="padding:0 16px">';
      favList.forEach(function (x) { h += rowCard(x[0], x[1], true); });
      h += '</div>';
    }
    h += '<p class="foot">Все места проверены по открытым источникам' + (D.built ? ' (' + esc(D.built) + ')' : '') +
      '. Заведения меняются: статус халяля и часы работы лучше уточнять на месте.</p>';
    app.innerHTML = h;
  }

  // ---------- country ----------
  function filtered(c, cat) {
    return c.places.filter(function (p) {
      return (!cat || p.cat === cat) && (S.city === 'all' || p.city === S.city);
    });
  }
  function renderCountry(full) {
    var c = country(S.country);
    var h = '<div class="chead">' + (c.hero ? '<img src="' + esc(c.heroBig || c.hero) + '" alt="" onerror="this.remove()">' : '') +
      '<button class="back" data-back aria-label="Назад">' + IC.back + '</button>' +
      '<div class="chead-body"><h1' + (c.name.length > 12 ? ' class="long"' : '') + '>' + esc(c.flag) + ' ' + esc(c.name) + '</h1><p>' + esc(c.tagline) + '</p></div></div>';
    h += '<div class="sticky"><div class="chips"><button class="chip' + (S.city === 'all' ? ' on' : '') + '" data-city="all">Вся страна</button>';
    c.cities.forEach(function (ct) {
      h += '<button class="chip' + (S.city === ct.id ? ' on' : '') + '" data-city="' + esc(ct.id) + '">' + esc(ct.name) + '</button>';
    });
    h += '</div><nav class="tabs">';
    ['food', 'sight', 'rest', 'mosque'].forEach(function (t) {
      h += '<button class="tab' + (S.tab === t ? ' on' : '') + '" data-tab="' + t + '">' + CAT[t].tab + '</button>';
    });
    h += '<button class="tab' + (S.tab === 'map' ? ' on' : '') + '" data-tab="map">Карта</button>' +
      '<button class="tab' + (S.tab === 'info' ? ' on' : '') + '" data-tab="info">Инфо</button></nav></div>';
    h += '<div class="pane" id="pane"></div>';
    var y = window.scrollY;
    app.innerHTML = h;
    renderPane();
    if (!full) {
      var head = app.querySelector('.chead');
      var limit = head ? head.offsetHeight : 0;
      window.scrollTo(0, Math.min(y, limit));
    }
    var on = app.querySelector('.chip.on');
    if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  function renderPane() {
    var c = country(S.country), pane = document.getElementById('pane');
    if (S.tab === 'map') return renderMap(c, pane);
    if (S.tab === 'info') return renderInfo(c, pane);
    var h = '';
    if (S.tab === 'mosque') h += '<div id="prayer"></div>';
    h += '<label class="search">' + IC.search + '<input id="q" type="search" enterkeyhint="search" placeholder="' +
      (S.tab === 'food' ? 'Поиск: блюдо, кухня, район' : 'Поиск по названию') + '" value="' + esc(query) + '"></label>';
    if (S.tab === 'food') {
      h += '<p class="note"><b>Халяль-сертификат</b> — есть официальный сертификат. <b>Заявлено как халяль</b> — так говорит само заведение. ' +
        '<b>Без свинины</b> — сертификата нет, уточняйте про мясо и алкоголь.</p>';
    }
    h += '<div id="list"></div>';
    pane.innerHTML = h;
    renderList();
    if (S.tab === 'mosque') renderPrayer(c);
  }

  function renderList() {
    var c = country(S.country), el = document.getElementById('list');
    if (!el) return;
    var q = query.trim().toLowerCase();
    var items = filtered(c, S.tab).filter(function (p) {
      if (!q) return true;
      return [p.name, p.nameRu, p.area, p.cuisine, p.desc].join(' ').toLowerCase().indexOf(q) !== -1;
    });
    if (!items.length) {
      el.innerHTML = '<div class="empty">' + (q ? 'Ничего не нашлось. Попробуй другое слово.' : 'В этом городе пока пусто — посмотри «Вся страна».') + '</div>';
      return;
    }
    if (S.tab === 'food') items.sort(function (a, b) { return (HALAL_ORDER[a.halal] || 0) - (HALAL_ORDER[b.halal] || 0); });
    var card = S.tab === 'food' ? rowCard : photoCard;
    var h = '';
    if (S.city === 'all') {
      c.cities.forEach(function (ct) {
        var part = items.filter(function (p) { return p.city === ct.id; });
        if (!part.length) return;
        h += '<div class="group-title">' + esc(ct.name) + '</div><div class="list">' + part.map(function (p) { return card(c, p); }).join('') + '</div>';
      });
    } else {
      h = '<div class="list">' + items.map(function (p) { return card(c, p); }).join('') + '</div>';
    }
    el.innerHTML = h;
  }

  // ---------- info ----------
  function renderInfo(c, pane) {
    var info = c.info || {}, h = '';
    INFO.forEach(function (it) {
      var text = info[it[0]];
      if (!text) return;
      h += '<div class="info-card' + (it[0] === 'visa' || it[0] === 'halal' ? ' hl' : '') + '"><h3><span>' + it[1] + '</span>' + it[2] + '</h3><p>' + esc(text) + '</p></div>';
    });
    h += '<p class="note">' + (info.checkedOn ? 'Проверено ' + esc(info.checkedOn) + '. ' : '') +
      'Визовые правила приведены для граждан России и могут измениться — перед поездкой сверьтесь с официальными источниками.</p>';
    if (info.sources && info.sources.length) h += sourcesBlock(info.sources);
    pane.innerHTML = h;
  }
  function sourcesBlock(list) {
    var h = '<details class="src"><summary>Источники (' + list.length + ')</summary>';
    list.forEach(function (u) {
      var host = u;
      try { host = new URL(u).hostname.replace(/^www\./, ''); } catch (e) {}
      h += '<a data-ext href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(host) + '</a>';
    });
    return h + '</details>';
  }

  // ---------- prayer times ----------
  var prayerCache = {};
  var PRAYERS = [['Fajr', 'Фаджр'], ['Sunrise', 'Восход'], ['Dhuhr', 'Зухр'], ['Asr', 'Аср'], ['Maghrib', 'Магриб'], ['Isha', 'Иша']];
  var DIRS = ['север', 'северо-восток', 'восток', 'юго-восток', 'юг', 'юго-запад', 'запад', 'северо-запад'];
  function qibla(lat, lng) {
    var r = Math.PI / 180, f1 = lat * r, f2 = 21.4225 * r, dl = (39.8262 - lng) * r;
    var y = Math.sin(dl) * Math.cos(f2);
    var x = Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl);
    return (Math.atan2(y, x) / r + 360) % 360;
  }
  function fetchPrayer(c, ct) {
    var d = new Date();
    var dd = ('0' + d.getDate()).slice(-2) + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + d.getFullYear();
    var key = c.id + ct.id + dd;
    if (!prayerCache[key]) {
      var url = 'https://api.aladhan.com/v1/timings/' + dd + '?latitude=' + ct.lat + '&longitude=' + ct.lng + '&method=' + c.prayerMethod;
      var load = function () {
        return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
      };
      prayerCache[key] = load()
        .catch(function () { return new Promise(function (res) { setTimeout(res, 900); }).then(load); })
        .then(function (j) { return j.data; })
        .catch(function (e) { delete prayerCache[key]; throw e; });
    }
    return prayerCache[key];
  }
  function renderPrayer(c) {
    var el = document.getElementById('prayer');
    if (!el) return;
    var ct = S.city === 'all' ? c.cities[0] : cityOf(c, S.city);
    if (!ct || ct.lat == null) { el.innerHTML = ''; return; }
    var q = qibla(ct.lat, ct.lng);
    var foot = '<div class="prayer-foot"><span class="qibla"><span style="display:inline-grid;transform:rotate(' + q.toFixed(0) + 'deg)">' + IC.arrow.replace('<svg', '<svg width="20" height="20"') + '</span>Кибла: ' + q.toFixed(0) + '° · ' + DIRS[Math.round(q / 45) % 8] + '</span>';
    var head = '<div class="prayer-top"><h3>Намаз сегодня · ' + esc(ct.name) + '</h3>';
    el.innerHTML = '<div class="prayer">' + head + '<span></span></div><div class="skeleton"></div>' + foot + '</div></div>';
    var token = S.country + S.city;
    fetchPrayer(c, ct).then(function (data) {
      if (!document.getElementById('prayer') || token !== S.country + S.city) return;
      var now = '';
      try {
        now = new Intl.DateTimeFormat('en-GB', { timeZone: data.meta.timezone, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
      } catch (e) {}
      var next = '';
      if (now) {
        ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].some(function (k) {
          if (data.timings[k].slice(0, 5) > now) { next = k; return true; }
          return false;
        });
        if (!next) next = 'Fajr';
      }
      var t = '<div class="times">';
      PRAYERS.forEach(function (p) {
        t += '<div class="time' + (p[0] === next ? ' next' : '') + (p[0] === 'Sunrise' ? ' dim' : '') + '"><b>' + esc(data.timings[p[0]].slice(0, 5)) + '</b><i>' + p[1] + '</i></div>';
      });
      t += '</div>';
      el.innerHTML = '<div class="prayer">' + head + '<span>' + (now ? 'сейчас там ' + now : '') + '</span></div>' + t + foot +
        '<span>расчёт: ' + esc(c.prayerMethodName) + '</span></div></div>';
    }).catch(function () {
      if (!document.getElementById('prayer')) return;
      el.innerHTML = '<div class="prayer">' + head + '<span></span></div><p class="note" style="margin:12px 0 0">Не удалось загрузить время намаза — проверь интернет.</p>' + foot + '</div></div>';
    });
  }

  // ---------- map ----------
  var map = null, markerLayer = null, meMarker = null;
  function destroyMap() {
    if (map) { try { map.remove(); } catch (e) {} map = null; markerLayer = null; meMarker = null; }
  }
  function loadLeaflet(cb, fail) {
    if (window.L) return cb();
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(css);
    var s = document.createElement('script');
    s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    s.onload = cb;
    s.onerror = fail;
    document.head.appendChild(s);
  }
  function renderMap(c, pane) {
    var h = '<div class="map-wrap"><div class="map-filters">';
    ['food', 'sight', 'rest', 'mosque'].forEach(function (k) {
      h += '<button class="mf' + (mapCats[k] ? ' on' : '') + '" data-mf="' + k + '"><i style="background:' + CAT[k].color + '"></i>' + CAT[k].tab + '</button>';
    });
    h += '</div><div id="map"></div><button class="locate" data-locate aria-label="Где я">' + IC.locate + '</button></div>';
    pane.innerHTML = h;
    var token = S.country + S.city;
    loadLeaflet(function () {
      var el = document.getElementById('map');
      if (!el || token !== S.country + S.city || S.tab !== 'map') return;
      map = L.map(el, { zoomControl: false, attributionControl: true });
      L.control.zoom({ position: 'topright' }).addTo(map);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; OpenStreetMap'
      }).addTo(map);
      markerLayer = L.layerGroup().addTo(map);
      drawMarkers(c, true);
    }, function () {
      var el = document.getElementById('map');
      if (el) el.innerHTML = '<div class="empty">Карта не загрузилась — проверь интернет.</div>';
    });
  }
  function drawMarkers(c, fit) {
    if (!map) return;
    markerLayer.clearLayers();
    var pts = [];
    filtered(c).forEach(function (p) {
      if (!mapCats[p.cat] || p.lat == null || p.lng == null) return;
      var icon = L.divIcon({
        className: '', iconSize: [30, 30], iconAnchor: [15, 30],
        html: '<div class="pin" style="background:' + CAT[p.cat].color + '">' + IC[p.cat] + '</div>'
      });
      L.marker([p.lat, p.lng], { icon: icon, title: title(p) }).addTo(markerLayer).on('click', function () { openPlace(c.id, p.id); });
      pts.push([p.lat, p.lng]);
    });
    if (fit) {
      if (pts.length > 1) map.fitBounds(pts, { padding: [40, 40], maxZoom: 15 });
      else if (pts.length === 1) map.setView(pts[0], 14);
      else {
        var ct = S.city === 'all' ? c.cities[0] : cityOf(c, S.city);
        map.setView([ct.lat, ct.lng], 10);
      }
    }
  }
  function locateMe() {
    if (!map || !navigator.geolocation) return toast('Геолокация недоступна');
    navigator.geolocation.getCurrentPosition(function (pos) {
      if (!map) return;
      var ll = [pos.coords.latitude, pos.coords.longitude];
      if (meMarker) meMarker.remove();
      meMarker = L.marker(ll, { icon: L.divIcon({ className: '', iconSize: [16, 16], iconAnchor: [8, 8], html: '<div class="me-dot"></div>' }) }).addTo(map);
      map.setView(ll, 14);
    }, function () { toast('Не удалось определить, где ты'); }, { enableHighAccuracy: true, timeout: 8000 });
  }

  // ---------- place sheet ----------
  var shown = '';
  function openPlace(cid, pid) {
    haptic();
    go({ place: cid + '/' + pid }, true);
  }
  function closePlace() {
    if (history.state && history.state.place) history.back();
    else go({ place: null }, false);
  }
  function syncSheet() {
    if (S.place) {
      if (shown !== S.place) { shown = S.place; fillSheet(); }
      if (sheetWrap.hidden) {
        sheetWrap.hidden = false;
        void sheetWrap.offsetWidth;
        sheetWrap.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    } else if (!sheetWrap.hidden) {
      shown = '';
      sheetWrap.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(function () { if (!S.place) sheetWrap.hidden = true; }, 270);
    }
  }
  function fillSheet() {
    var a = S.place.split('/'), c = country(a[0]), p = c && placeOf(c, a[1]);
    if (!p) { sheetBody.innerHTML = '<div class="s-body noimg"><p>Место не найдено.</p></div>'; return; }
    var ct = cityOf(c, p.city);
    var where = [p.area, ct && ct.name !== p.area ? ct.name : null, c.name].filter(Boolean).join(', ');
    var h = '';
    if (p.img) {
      h += '<div class="s-img"><img src="' + esc(p.imgBig || p.img) + '" alt="" onerror="this.parentNode.remove()">' +
        (p.credit ? '<a data-ext href="' + esc(p.credit) + '" target="_blank" rel="noopener">Фото: Wikimedia Commons</a>' : '') + '</div>';
    }
    h += '<div class="s-body' + (p.img ? '' : ' noimg') + '"><div class="kicker ' + p.cat + '">' + CAT[p.cat].one +
      (p.cat === 'food' && p.cuisine ? ' · ' + esc(cap(p.cuisine)) : '') + '</div>';
    h += '<h2>' + esc(title(p)) + '</h2>';
    if (p.cat !== 'food' && p.nameRu && p.nameRu !== p.name) h += '<div class="orig">' + esc(p.name) + '</div>';
    if (p.cat === 'food' && p.halal && HALAL[p.halal]) {
      h += '<div class="s-halal"><span class="badge ' + p.halal + '">' + HALAL[p.halal] + '</span>' + (p.halalNote ? '<p>' + esc(p.halalNote) + '</p>' : '') + '</div>';
    }
    if (p.desc) h += '<p class="s-desc">' + esc(p.desc) + '</p>';
    if (p.tip) h += '<div class="tip"><b>Совет.</b> ' + esc(p.tip) + '</div>';
    h += '<div class="facts"><div class="fact">' + IC.pin + '<span>' + esc(where) + (p.address ? '<br><span style="color:var(--muted)">' + esc(p.address) + '</span>' : '') + '</span></div>';
    if (p.cat === 'food' && p.price) {
      h += '<div class="fact"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M14.500 9.200c-.400-.800-1.300-1.200-2.500-1.200-1.500 0-2.500.800-2.500 2s1 1.700 2.500 2 2.500.800 2.500 2-1 2-2.500 2c-1.200 0-2.100-.400-2.500-1.200"/></svg><span>' +
        ['', 'Недорого', 'Средние цены', 'Дорого'][p.price] + '</span></div>';
    }
    h += '</div>';
    var on = isFav(c.id, p.id);
    h += '<div class="actions"><a class="btn primary" data-ext href="' + esc(mapsUrl(c, p)) + '" target="_blank" rel="noopener">' + IC.route + 'Открыть в Google Картах</a>' +
      '<button class="btn' + (on ? ' on' : '') + '" data-fav="' + esc(c.id + '/' + p.id) + '" aria-label="В избранное">' + IC.heart + '</button></div>';
    if (p.sources && p.sources.length) h += sourcesBlock(p.sources);
    h += '</div>';
    sheetBody.innerHTML = h;
    sheetWrap.querySelector('.sheet').scrollTop = 0;
  }

  // ---------- events ----------
  document.addEventListener('click', function (e) {
    var t = e.target, el;
    if ((el = t.closest('[data-fav]'))) {
      e.preventDefault(); e.stopPropagation();
      var a = el.getAttribute('data-fav').split('/');
      favToggle(a[0], a[1]);
      var on = isFav(a[0], a[1]);
      document.querySelectorAll('[data-fav="' + el.getAttribute('data-fav') + '"]').forEach(function (b) { b.classList.toggle('on', on); });
      if (S.view === 'home' && !S.place) render(true);
      return;
    }
    if ((el = t.closest('a[data-ext]'))) {
      if (inTg && TG.openLink) { e.preventDefault(); try { TG.openLink(el.href); } catch (err) { window.open(el.href, '_blank'); } }
      return;
    }
    if (t.closest('[data-close]')) return closePlace();
    if ((el = t.closest('[data-open]'))) { var b = el.getAttribute('data-open').split('/'); return openPlace(b[0], b[1]); }
    if ((el = t.closest('[data-country]'))) {
      haptic(); query = '';
      return go({ view: 'country', country: el.getAttribute('data-country'), tab: 'food', city: 'all', place: null }, true);
    }
    if (t.closest('[data-back]')) return history.back();
    if ((el = t.closest('[data-tab]'))) { haptic('select'); query = ''; return go({ tab: el.getAttribute('data-tab') }, false); }
    if ((el = t.closest('[data-city]'))) { haptic('select'); return go({ city: el.getAttribute('data-city') }, false); }
    if ((el = t.closest('[data-mf]'))) {
      var k = el.getAttribute('data-mf');
      mapCats[k] = !mapCats[k];
      el.classList.toggle('on', mapCats[k]);
      return drawMarkers(country(S.country), false);
    }
    if (t.closest('[data-locate]')) return locateMe();
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'q') { query = e.target.value; renderList(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && S.place) closePlace();
    if (e.key === 'Enter' && e.target.id === 'q') e.target.blur();
  });

  // ---------- theme & start ----------
  function applyTheme() {
    var dark = inTg ? TG.colorScheme === 'dark' : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var bg = dark ? '#0F1714' : '#F5F0E6';
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', bg);
    if (inTg) {
      try { TG.setHeaderColor(bg); } catch (e) {}
      try { TG.setBackgroundColor(bg); } catch (e) {}
    }
  }
  if (inTg) {
    document.documentElement.classList.add('in-tg');
    try { TG.ready(); TG.expand(); } catch (e) {}
    try { TG.onEvent('themeChanged', applyTheme); } catch (e) {}
    try { TG.BackButton.onClick(function () { history.back(); }); } catch (e) {}
    try { if (TG.disableVerticalSwipes) TG.disableVerticalSwipes(); } catch (e) {}
  } else if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', applyTheme);
  }
  applyTheme();
  favLoad();
  if (history.state && history.state.view) S = clone(history.state);
  else history.replaceState(clone(S), '');
  render(true);
})();
