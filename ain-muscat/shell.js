/* عين مسقط — الهيدر المشترك واللغة (عربي/English) */
var AMUI = (function(){
  var KEY = 'am-lang', subs = [];
  var lang = 'ar';
  try { lang = localStorage.getItem(KEY) || ((/^en/i.test(navigator.language || '') && !/^ar/i.test(navigator.language || '')) ? 'en' : 'ar'); } catch(e) {}
  try { var q = new URLSearchParams(location.search).get('lang'); if (q === 'en' || q === 'ar') lang = q; } catch(e) {}
  function t(ar, en){ return lang === 'en' ? en : ar; }
  var PAGES = [
    { k:'today', href:'./', ar:'☀️ اليوم', en:'☀️ Today' },
    { k:'heritage', href:'heritage.html', ar:'🏰 المعالم', en:'🏰 Landmarks' },
    { k:'markets', href:'markets.html', ar:'🛍️ الأسواق', en:'🛍️ Souqs' },
    { k:'nature', href:'nature.html', ar:'🏖️ الشواطئ', en:'🏖️ Beaches' }
  ];
  function header(){
    var page = document.body.getAttribute('data-page');
    var h = document.getElementById('shell');
    h.innerHTML =
      '<header class="hero"><div class="wrap top">' +
        '<div class="brand">' + EYE + '<div><h1 data-en="Ain Muscat">عين مسقط</h1><small data-en="Your city at a glance">مدينتك بنظرة</small></div></div>' +
        '<div class="hdr-end"><div class="clock"><span id="clk">--:--</span><small id="dt"></small></div>' +
        '<button class="lang" id="langBtn" type="button" aria-label="Change language">English</button></div>' +
      '</div>' + SKY + '</header>' +
      '<nav class="ptabs" aria-label="Pages">' + PAGES.map(function(p){
        var sp = function(x){ var i = x.indexOf(' '); return '<span aria-hidden="true" style="font-size:18px">' + x.slice(0, i) + '</span><span>' + x.slice(i + 1) + '</span>'; };
        return '<a href="' + p.href + '"' + (p.k === page ? ' aria-current="page"' : '') + ' data-en="' + sp(p.en).replace(/"/g, '&quot;') + '">' + sp(p.ar) + '</a>';
      }).join('') + '</nav>';
    document.getElementById('langBtn').onclick = function(){ set(lang === 'en' ? 'ar' : 'en'); };
  }
  function apply(){
    var html = document.documentElement;
    html.lang = lang; html.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-en]').forEach(function(el){
      if (!el.hasAttribute('data-ar')) el.setAttribute('data-ar', el.innerHTML);
      el.innerHTML = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ar');
    });
    document.querySelectorAll('[data-en-label]').forEach(function(el){
      if (!el.hasAttribute('data-ar-label')) el.setAttribute('data-ar-label', el.getAttribute('aria-label') || '');
      el.setAttribute('aria-label', lang === 'en' ? el.getAttribute('data-en-label') : el.getAttribute('data-ar-label'));
    });
    var b = document.getElementById('langBtn'); if (b) b.textContent = lang === 'en' ? 'عربي' : 'English';
    var tt = document.querySelector('title'); if (tt && tt.dataset.en) { if (!tt.dataset.ar) tt.dataset.ar = tt.textContent; tt.textContent = lang === 'en' ? tt.dataset.en : tt.dataset.ar; }
  }
  function set(l){ lang = l; try { localStorage.setItem(KEY, l); } catch(e) {} apply(); subs.forEach(function(f){ f(lang); }); }
  function onLang(f){ subs.push(f); }
  function init(){ header(); apply(); }
  var EYE = "<div class=\"eye\" aria-hidden=\"true\"><svg width=\"28\" height=\"28\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#3b0d18\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3.2\" fill=\"#3b0d18\"/></svg></div>";
  var SKY = "<svg class=\"sky\" viewBox=\"0 0 760 170\" preserveAspectRatio=\"xMidYMax slice\" aria-hidden=\"true\">\n    <circle cx=\"600\" cy=\"70\" r=\"26\" fill=\"#f3cf7a\" opacity=\".9\"/>\n    <path d=\"M0 120 L70 70 L120 100 L190 45 L250 95 L320 60 L380 105 L450 55 L520 100 L590 65 L660 105 L760 75 V170 H0Z\" fill=\"#4f1c2b\" opacity=\".85\"/>\n    <path d=\"M0 135 L90 100 L160 125 L240 90 L330 128 L420 98 L510 130 L620 100 L760 125 V170 H0Z\" fill=\"#3d1220\"/>\n    <g fill=\"#2c0a13\">\n      <rect x=\"80\" y=\"118\" width=\"70\" height=\"30\"/><rect x=\"92\" y=\"104\" width=\"14\" height=\"14\"/><rect x=\"124\" y=\"104\" width=\"14\" height=\"14\"/>\n      <rect x=\"300\" y=\"78\" width=\"9\" height=\"70\"/><circle cx=\"304.5\" cy=\"76\" r=\"7\"/><rect x=\"290\" y=\"120\" width=\"60\" height=\"28\"/>\n      <path d=\"M330 120 a20 20 0 0 1 40 0z\"/>\n      <rect x=\"470\" y=\"112\" width=\"110\" height=\"36\"/><rect x=\"490\" y=\"98\" width=\"18\" height=\"14\"/><rect x=\"545\" y=\"98\" width=\"18\" height=\"14\"/>\n      <rect x=\"640\" y=\"122\" width=\"60\" height=\"26\"/>\n    </g>\n    <rect y=\"146\" width=\"760\" height=\"24\" fill=\"#3b0d18\"/>\n    <path d=\"M0 150 Q40 146 80 150 T160 150 T240 150 T320 150 T400 150 T480 150 T560 150 T640 150 T720 150 T800 150\" stroke=\"#e3b04b\" stroke-opacity=\".35\" fill=\"none\"/>\n  </svg>";
  return { init: init, t: t, get lang(){ return lang; }, set: set, onLang: onLang, apply: apply };
})();
