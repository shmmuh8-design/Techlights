#!/usr/bin/env node
/* عين مسقط — يبني نسخة نصية (today.txt) ونسخة بيانات (today.json) يقرأها أي مساعد (مثل ياسمين).
   يشتغل تلقائيًا من GitHub Actions كل 3 ساعات. بدون مكتبات خارجية. */
'use strict';
const fs = require('fs');
const path = require('path');
const AM = require('./core.js');

const OUT = __dirname;
const pad = n => String(n).padStart(2, '0');
const hm = h => { let t = Math.round(h * 60); t = ((t % 1440) + 1440) % 1440; return pad(Math.floor(t / 60)) + ':' + pad(t % 60); };

/* الوقت الحالي بتوقيت مسقط */
const nowUtc = new Date();
const now = new Date(nowUtc.getTime() + (nowUtc.getTimezoneOffset() + AM.TZ * 60) * 60000);
const nowH = now.getHours() + now.getMinutes() / 60;
const DAY = new Intl.DateTimeFormat('ar-OM-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
const stamp = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) + ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes());

async function getJSON(url) {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'ain-muscat (techlights.app)' } });
    if (!r.ok) return null;
    return await r.json();
  } catch (e) { return null; }
}

async function wilayat(w) {
  const t = AM.times(now, w.lat, w.lng);
  const prayers = AM.PN.map(([k, n]) => ({ key: k, name: n, time: hm(t[k]) }));
  const next = AM.PN.find(([k]) => k !== 'sunrise' && t[k] > nowH) || AM.PN[0];

  const fc = await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${w.lat}&longitude=${w.lng}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FMuscat&forecast_days=2`);
  const [la, lo] = w.sea;
  const mr = await getJSON(`https://marine-api.open-meteo.com/v1/marine?latitude=${la}&longitude=${lo}&current=wave_height,wave_direction,wave_period,sea_surface_temperature&daily=wave_height_max&hourly=sea_level_height_msl&timezone=Asia%2FMuscat&forecast_days=1`);

  let weather = null;
  if (fc && fc.current && fc.daily) {
    const c = fc.current, d = fc.daily;
    weather = {
      now: Math.round(c.temperature_2m), feels: Math.round(c.apparent_temperature), condition: AM.WC(c.weather_code),
      humidity: Math.round(c.relative_humidity_2m), wind: AM.DIR(c.wind_direction_10m) + ' ' + Math.round(c.wind_speed_10m) + ' كم/س',
      max: Math.round(d.temperature_2m_max[0]), min: Math.round(d.temperature_2m_min[0]), rain: d.precipitation_probability_max[0] ?? 0,
      tomorrow: { condition: AM.WC(d.weather_code[1]), max: Math.round(d.temperature_2m_max[1]), min: Math.round(d.temperature_2m_min[1]), rain: d.precipitation_probability_max[1] ?? 0 }
    };
  }
  let sea = null;
  if (mr && mr.current) {
    const c = mr.current, tides = [];
    const tm = (mr.hourly && mr.hourly.time) || [], sl = (mr.hourly && mr.hourly.sea_level_height_msl) || [];
    for (let i = 1; i < sl.length - 1; i++) {
      if (sl[i] == null) continue;
      if (sl[i] > sl[i - 1] && sl[i] >= sl[i + 1]) tides.push({ type: 'مد', time: tm[i].slice(11, 16), level: +sl[i].toFixed(2) });
      if (sl[i] < sl[i - 1] && sl[i] <= sl[i + 1]) tides.push({ type: 'جزر', time: tm[i].slice(11, 16), level: +sl[i].toFixed(2) });
    }
    sea = {
      wave: +(c.wave_height ?? 0).toFixed(1), state: AM.SEA(c.wave_height ?? 0), waveMax: +((mr.daily && mr.daily.wave_height_max[0]) ?? 0).toFixed(1),
      direction: c.wave_direction != null ? 'من ' + AM.DIR(c.wave_direction) : null, period: c.wave_period ?? null,
      waterTemp: c.sea_surface_temperature != null ? Math.round(c.sea_surface_temperature) : null, tides
    };
  }
  return { key: w.k, name: w.n, prayers, nextPrayer: { name: next[1], time: hm(t[next[0]]) }, sunrise: hm(t.sunrise), sunset: hm(t.maghrib - 1 / 60), weather, sea };
}

(async () => {
  const W = [];
  for (const w of AM.W) W.push(await wilayat(w));
  const m = AM.moonInfo(nowUtc);
  const moon = { phase: m.name, illumination: Math.round(m.illum * 100), ageDays: Math.floor(m.age) };

  const data = {
    site: 'عين مسقط — مدينتك بنظرة', url: 'https://techlights.app/ain-muscat/', updated: stamp + ' (توقيت مسقط)', date: DAY,
    note: 'منصة مستقلة غير تابعة لأي جهة حكومية. مواقيت الصلاة محسوبة فلكيًا (الفجر والعشاء 18°، العصر شافعي) وقد تختلف دقائق عن تقويم وزارة الأوقاف. الطقس والبحر من Open-Meteo.',
    moon, wilayat: W,
    emergency: [{ name: 'الطوارئ (شرطة، إسعاف، إطفاء)', phone: '9999' }].concat(AM.SOS.map(s => ({ name: s.n, phone: s.t, details: s.d }))),
    hospitals: AM.HOSP.map(h => ({ name: h.n, area: h.a, phones: h.nums.map(([l, t]) => ({ label: l, phone: t })) })),
    police: AM.POL.map(p => ({ name: p.n, area: p.a, emergency: '9999' })),
    government: AM.GOV.map(g => ({ name: g.n, url: g.u })),
    heritage: AM.SITES.map(x => ({ name: x.n, nameEn: x.en, wilayat: (AM.W.find(w => w.k === x.w) || {}).n, type: AM.STYPE[x.type][0], about: x.d })),
    nature: AM.NATURE.map(x => ({ name: x.n, nameEn: x.en, wilayat: (AM.W.find(w => w.k === x.w) || {}).n, type: AM.STYPE[x.type][0], about: x.d })),
    markets: AM.SOUQS.map(x => ({ name: x.n, nameEn: x.en, wilayat: (AM.W.find(w => w.k === x.w) || {}).n, type: AM.STYPE[x.type][0], about: x.d }))
  };

  /* النسخة النصية */
  const L = [];
  L.push('عين مسقط — مدينتك بنظرة');
  L.push('الرابط: ' + data.url);
  L.push('آخر تحديث: ' + data.updated + ' — ' + DAY);
  L.push('');
  for (const w of W) {
    L.push('==== ولاية ' + w.name + ' ====');
    L.push('مواقيت الصلاة: ' + w.prayers.map(p => p.name + ' ' + p.time).join(' | '));
    L.push('الصلاة القادمة: ' + w.nextPrayer.name + ' ' + w.nextPrayer.time);
    if (w.weather) {
      const x = w.weather;
      L.push(`الطقس الحين: ${x.condition}، ${x.now}° (الإحساس ${x.feels}°)، الرطوبة ${x.humidity}٪، الرياح ${x.wind}`);
      L.push(`اليوم: العظمى ${x.max}° والصغرى ${x.min}°، فرصة المطر ${x.rain}٪`);
      L.push(`بكرة: ${x.tomorrow.condition}، العظمى ${x.tomorrow.max}° والصغرى ${x.tomorrow.min}°، فرصة المطر ${x.tomorrow.rain}٪`);
    } else L.push('الطقس: غير متاح حاليًا');
    if (w.sea) {
      const s = w.sea;
      L.push(`البحر: ${s.state}، الموج ${s.wave} م (الأقصى اليوم ${s.waveMax} م)${s.direction ? '، ' + s.direction : ''}${s.waterTemp != null ? '، حرارة الماء ' + s.waterTemp + '°' : ''}`);
      if (s.tides.length) L.push('المد والجزر: ' + s.tides.map(t => t.type + ' ' + t.time).join(' | '));
    } else L.push('البحر: غير متاح حاليًا');
    L.push(`الشروق ${w.sunrise} · الغروب ${w.sunset}`);
    L.push('');
  }
  L.push(`القمر: ${moon.phase}، الإضاءة ${moon.illumination}٪، عمره ${moon.ageDays} يوم`);
  L.push('');
  L.push('==== أرقام الطوارئ ====');
  data.emergency.forEach(e => L.push(`${e.name}: ${e.phone}`));
  L.push('');
  L.push('==== المستشفيات الحكومية في مسقط ====');
  data.hospitals.forEach(h => L.push(`${h.name} (${h.area}): ` + h.phones.map(p => p.label + ' ' + p.phone).join('، ')));
  L.push('');
  L.push('==== مراكز الشرطة في محافظة مسقط ====');
  data.police.forEach(p => L.push(`${p.name} (${p.area}) — للبلاغات الطارئة 9999`));
  L.push('');
  L.push('==== القلاع والحصون والمعالم التاريخية ====');
  data.heritage.forEach(x => L.push(`${x.name} (${x.nameEn}) — ولاية ${x.wilayat} · ${x.type}: ${x.about}`));
  L.push('صفحة المعالم: https://techlights.app/ain-muscat/heritage.html');
  L.push('');
  L.push('==== الأسواق الشعبية ====');
  data.markets.forEach(x => L.push(`${x.name} (${x.nameEn}) — ولاية ${x.wilayat} · ${x.type}: ${x.about}`));
  L.push('صفحة الأسواق: https://techlights.app/ain-muscat/markets.html');
  L.push('');
  L.push('==== الشواطئ والحدائق ====');
  data.nature.forEach(x => L.push(`${x.name} (${x.nameEn}) — ولاية ${x.wilayat} · ${x.type}: ${x.about}`));
  L.push('صفحة الشواطئ والحدائق: https://techlights.app/ain-muscat/nature.html');
  L.push('');
  L.push('==== الجهات الحكومية (المواقع الرسمية) ====');
  data.government.forEach(g => L.push(`${g.name}: ${g.url}`));
  L.push('');
  L.push('ملاحظة: ' + data.note);

  fs.writeFileSync(path.join(OUT, 'today.txt'), '\uFEFF' + L.join('\n') + '\n');
  fs.writeFileSync(path.join(OUT, 'today.json'), JSON.stringify(data, null, 1) + '\n');
  const ok = W.filter(w => w.weather).length;
  console.log(`today.txt + today.json — ${stamp} — weather ok for ${ok}/${W.length}`);
})();
