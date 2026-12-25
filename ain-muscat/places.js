/* عين مسقط — صفحات الأماكن (المعالم / الأسواق) */
{
AMUI.init();
const $ = id => document.getElementById(id);
const t = (a, e) => AMUI.t(a, e);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const { W, STYPE, TZ } = AM;
const SITES = AM[document.body.dataset.set || 'SITES'];
const maps = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
let fw = 'all', ft = 'all';

/* small hand-drawn header per type (no photos) */
function art(type, i){
  const sky = ['#5c1a2b', '#662234', '#6e2839'][i % 3];
  const sand = '#c98b4b', stone = '#e3b04b', dark = '#3b0d18';
  let g = '';
  if (type === 'fort') g = `<rect x="120" y="58" width="120" height="60" fill="${stone}"/><rect x="100" y="40" width="40" height="78" rx="4" fill="${stone}"/><rect x="220" y="44" width="36" height="74" rx="4" fill="${stone}"/>
    ${[0,1,2,3,4].map(k => `<rect x="${124 + k * 24}" y="50" width="12" height="10" fill="${stone}"/>`).join('')}<rect x="168" y="86" width="22" height="32" rx="11" fill="${dark}"/><rect x="112" y="60" width="8" height="12" fill="${dark}"/><rect x="232" y="62" width="8" height="12" fill="${dark}"/>`;
  else if (type === 'palace') g = `<rect x="110" y="64" width="140" height="54" fill="${stone}"/>${[0,1,2,3,4,5].map(k => `<rect x="${118 + k * 22}" y="56" width="10" height="62" fill="#3a7bd5"/>`).join('')}<rect x="104" y="56" width="152" height="10" fill="${stone}"/>`;
  else if (type === 'museum') g = `<polygon points="180,32 250,62 110,62" fill="${stone}"/><rect x="114" y="62" width="132" height="8" fill="${stone}"/>${[0,1,2,3,4].map(k => `<rect x="${122 + k * 26}" y="72" width="10" height="40" fill="${stone}"/>`).join('')}<rect x="110" y="112" width="140" height="8" fill="${stone}"/>`;
  else if (type === 'souq') g = `<rect x="96" y="56" width="168" height="62" fill="${stone}"/>${[0,1,2,3].map(k => `<path d="M${108 + k * 40} 118 v-30 a14 14 0 0 1 28 0 v30Z" fill="${dark}"/><path d="M${104 + k * 40} 60 h36 l-6 14 h-24Z" fill="${['#e0624f','#5cc28b','#f3cf7a','#e0624f'][k]}"/>`).join('')}<rect x="92" y="50" width="176" height="8" fill="${stone}"/>`;
  else if (type === 'fish') g = `<path d="M90 70 Q180 30 270 70" stroke="${stone}" stroke-width="8" fill="none"/><rect x="104" y="72" width="152" height="46" fill="${stone}"/><path d="M150 96 q22 -16 44 0 q-22 16 -44 0Z M194 96 l14 -10 v20Z" fill="${dark}"/><circle cx="160" cy="94" r="2.5" fill="${stone}"/>`;
  else if (type === 'beach') g = `<path d="M0 92 Q90 82 180 92 T360 92 V118 H0Z" fill="#2f8fb0"/><path d="M0 102 Q90 94 180 102 T360 102 V118 H0Z" fill="${stone}"/><path d="M150 100 l18 -56" stroke="${dark}" stroke-width="4"/><path d="M126 52 Q168 22 210 60Z" fill="#e0624f"/>`;
  else if (type === 'park') g = `${[0,1,2].map(k => `<rect x="${126 + k * 50}" y="80" width="8" height="38" fill="${dark}"/><circle cx="${130 + k * 50}" cy="70" r="${22 - k * 2}" fill="${['#5cc28b','#3fa66f','#6fd39a'][k]}"/>`).join('')}<rect x="96" y="112" width="168" height="6" fill="#5cc28b"/>`;
  else if (type === 'weekly') g = `${[0,1,2].map(k => `<path d="M${100 + k * 56} 118 v-40 l26 -22 l26 22 v40Z" fill="${['#e3b04b','#e0624f','#5cc28b'][k]}"/><rect x="${116 + k * 56}" y="92" width="20" height="26" fill="${dark}"/>`).join('')}`;
  else g = `<rect x="150" y="70" width="60" height="48" fill="${stone}"/><path d="M150 70 Q180 26 210 70Z" fill="${stone}"/><rect x="226" y="34" width="10" height="84" fill="${stone}"/><circle cx="231" cy="30" r="6" fill="${stone}"/><rect x="172" y="92" width="16" height="26" rx="8" fill="${dark}"/>`;
  return `<svg class="art" viewBox="0 0 360 118" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="360" height="118" fill="${sky}"/><circle cx="300" cy="30" r="14" fill="#f3cf7a" opacity=".85"/><path d="M0 96 Q60 70 120 92 T240 88 T360 90 V118 H0Z" fill="#4a1220"/>${g}<rect y="114" width="360" height="4" fill="${sand}"/></svg>`;
}

function filters(){
  const wl = [{ k:'all', n:'كل الولايات', en:'All wilayats' }].concat(W.filter(w => SITES.some(s => s.w === w.k)));
  $('fW').innerHTML = wl.map(w => `<button class="chip ${fw === w.k ? 'on' : ''}" role="tab" aria-selected="${fw === w.k}" data-k="${w.k}">${esc(t(w.n, w.en))}</button>`).join('');
  const tl = [['all', ['الكل', 'All']]].concat(Object.entries(STYPE).filter(([k]) => SITES.some(s => s.type === k)));
  $('fT').innerHTML = tl.map(([k, v]) => `<button class="chip ${ft === k ? 'on' : ''}" role="tab" aria-selected="${ft === k}" data-k="${k}">${esc(t(v[0], v[1]))}</button>`).join('');
  $('fW').querySelectorAll('button').forEach(b => b.onclick = () => { fw = b.dataset.k; filters(); list(); });
  $('fT').querySelectorAll('button').forEach(b => b.onclick = () => { ft = b.dataset.k; filters(); list(); });
}
function list(){
  const xs = SITES.filter(s => (fw === 'all' || s.w === fw) && (ft === 'all' || s.type === ft));
  $('sites').innerHTML = xs.length ? xs.map((s, i) => {
    const w = W.find(x => x.k === s.w);
    return `<article class="site" id="${s.k}">${art(s.type, i)}<div class="bd">
      <h2>${esc(t(s.n, s.en))}</h2>
      <div class="meta"><span>📍 ${esc(t(w.n, w.en))}</span><span>${esc(t(STYPE[s.type][0], STYPE[s.type][1]))}</span><span lang="${AMUI.lang === 'en' ? 'ar' : 'en'}">${esc(t(s.en, s.n))}</span></div>
      <p>${esc(t(s.d, s.den))}</p>
      <a class="call gh" href="${maps(s.m)}" target="_blank" rel="noopener">📍 ${t('افتح في الخريطة', 'Open in Maps')}</a>
    </div></article>`;
  }).join('') : `<p class="intro">${t('ما فيه معالم بهالاختيار', 'No landmarks for this filter')}</p>`;
}
function clock(){
  const d = new Date(), now = new Date(d.getTime() + (d.getTimezoneOffset() + TZ * 60) * 60000);
  $('clk').textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  $('dt').textContent = new Intl.DateTimeFormat(AMUI.lang === 'en' ? 'en-GB' : 'ar-OM-u-nu-latn', { weekday:'long', day:'numeric', month:'long' }).format(now);
}
AMUI.onLang(() => { filters(); list(); clock(); });
filters(); list(); clock(); setInterval(clock, 30000);
}
