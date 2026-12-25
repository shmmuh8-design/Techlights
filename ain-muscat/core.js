/* عين مسقط — البيانات والحسابات المشتركة (تستخدمها الصفحة وسكربت النسخة النصية) */
var AM = (function(){
const TZ = 4;
const W = [
  { k:'muscat', n:'مسقط', en:'Muscat', lat:23.6143, lng:58.5925, sea:[23.65,58.62] },
  { k:'muttrah', n:'مطرح', en:'Muttrah', lat:23.6155, lng:58.5640, sea:[23.65,58.58] },
  { k:'bawshar', n:'بوشر', en:'Bawshar', lat:23.5800, lng:58.4000, sea:[23.64,58.46] },
  { k:'seeb', n:'السيب', en:'Seeb', lat:23.6703, lng:58.1890, sea:[23.71,58.19] },
  { k:'amerat', n:'العامرات', en:'Al Amerat', lat:23.5230, lng:58.4950, sea:[23.65,58.62] },
  { k:'quriyat', n:'قريات', en:'Quriyat', lat:23.2640, lng:58.9170, sea:[23.30,58.96] }
];

const SOS = [
  { i:'💧', n:'بلاغات المياه', en:'Water reports', d:'انقطاع أو تسرب المياه', den:'Water outages or leaks', t:'1442' },
  { i:'⚡', n:'بلاغات الكهرباء', en:'Electricity reports', d:'انقطاع أو أعطال الكهرباء', den:'Power outages or faults', t:'80070008' },
  { i:'🩺', n:'مركز اتصال وزارة الصحة', en:'Ministry of Health call centre', d:'استفسارات ومواعيد · 7:30 ص – 9:30 م', den:'Enquiries & appointments · 7:30 am – 9:30 pm', t:'1212' },
  { i:'☎️', n:'خدمة عملاء وزارة الصحة', en:'Ministry of Health customer service', d:'رقم الخدمة العام', den:'General service line', t:'24441999' }
];

const HOSP = [
  { n:'المستشفى السلطاني', en:'Royal Hospital', a:'بوشر · مقابل مجمع السلطان قابوس الرياضي', aen:'Bawshar · opposite Sultan Qaboos Sports Complex', nums:[['المقسم','24599000','Switchboard']], m:'المستشفى السلطاني مسقط' },
  { n:'مستشفى خولة', en:'Khoula Hospital', a:'مسقط · الوطية', aen:'Muscat · Al Wattayah', nums:[['المقسم','22501000','Switchboard'],['الطوارئ','22503625','Emergency']], m:'مستشفى خولة مسقط' },
  { n:'مستشفى النهضة', en:'Al Nahdha Hospital', a:'مطرح · روي، مقابل حلة السعد', aen:'Muttrah · Ruwi, opposite Hillat Al Saad', nums:[['المقسم','22503333','Switchboard']], m:'مستشفى النهضة روي' },
  { n:'مستشفى جامعة السلطان قابوس', en:'Sultan Qaboos University Hospital', a:'السيب · الخوض', aen:'Seeb · Al Khoudh', nums:[['المقسم','24147777','Switchboard']], m:'مستشفى جامعة السلطان قابوس' },
  { n:'مستشفى المسرة', en:'Al Masarra Hospital', a:'الطب النفسي وعلاج الإدمان', aen:'Psychiatry & addiction treatment', nums:[['المقسم','24873000','Switchboard'],['طوارئ نفسية','24873268','Psychiatric emergency']], m:'مستشفى المسرة مسقط' },
  { n:'مستشفى قريات', en:'Quriyat Hospital', a:'قريات', aen:'Quriyat', nums:[['خدمة عملاء الصحة','24441999','MOH customer service']], m:'مستشفى قريات' }
];

const POL = [
  { n:'قيادة شرطة محافظة مسقط', en:'Muscat Governorate Police Command', a:'القرم · المقر العام لشرطة عُمان السلطانية', aen:'Qurum · Royal Oman Police headquarters', m:'قيادة شرطة محافظة مسقط القرم' },
  { n:'مراكز الشرطة في ولاية مسقط', en:'Police stations in Muscat wilayat', a:'مسقط القديمة وما حولها', aen:'Old Muscat and surroundings', m:'مركز شرطة مسقط' },
  { n:'مراكز الشرطة في ولاية مطرح', en:'Police stations in Muttrah', a:'مطرح · روي · الوادي الكبير', aen:'Muttrah · Ruwi · Wadi Kabir', m:'مركز شرطة مطرح' },
  { n:'مراكز الشرطة في ولاية بوشر', en:'Police stations in Bawshar', a:'القرم · الخوير · الغبرة · العذيبة', aen:'Qurum · Al Khuwair · Ghubrah · Azaiba', m:'مركز شرطة بوشر' },
  { n:'مراكز الشرطة في ولاية السيب', en:'Police stations in Seeb', a:'السيب · المعبيلة · الخوض · الموالح', aen:'Seeb · Maabilah · Al Khoudh · Al Mawaleh', m:'مركز شرطة السيب' },
  { n:'مراكز الشرطة في ولاية العامرات', en:'Police stations in Al Amerat', a:'العامرات', aen:'Al Amerat', m:'مركز شرطة العامرات' },
  { n:'مراكز الشرطة في ولاية قريات', en:'Police stations in Quriyat', a:'قريات', aen:'Quriyat', m:'مركز شرطة قريات' }
];

const GOV = [
  { i:'🌐', n:'البوابة الموحدة للخدمات الحكومية', en:'Unified government services portal', u:'https://gov.om' },
  { i:'🏙️', n:'محافظة مسقط', en:'Muscat Governorate', u:'https://gov.om/muscat-governorate' },
  { i:'👮', n:'شرطة عُمان السلطانية', en:'Royal Oman Police', u:'https://www.rop.gov.om' },
  { i:'🏥', n:'وزارة الصحة', en:'Ministry of Health', u:'https://www.moh.gov.om' },
  { i:'🏗️', n:'بلدية مسقط', en:'Muscat Municipality', u:'https://www.mm.gov.om' },
  { i:'⛅', n:'الأرصاد العُمانية', en:'Oman Meteorology', u:'https://met.gov.om' },
  { i:'🎓', n:'وزارة التربية والتعليم', en:'Ministry of Education', u:'https://home.moe.gov.om' },
  { i:'🕌', n:'وزارة الأوقاف والشؤون الدينية', en:'Ministry of Endowments and Religious Affairs', u:'https://www.mara.gov.om' },
  { i:'💼', n:'وزارة التجارة والصناعة وترويج الاستثمار', en:'Ministry of Commerce, Industry and Investment Promotion', u:'https://www.business.gov.om' },
  { i:'🏠', n:'وزارة الإسكان والتخطيط العمراني', en:'Ministry of Housing and Urban Planning', u:'https://eservices.housing.gov.om' },
  { i:'⚖️', n:'وزارة العدل والشؤون القانونية', en:'Ministry of Justice and Legal Affairs', u:'https://www.mjla.gov.om' },
  { i:'🤝', n:'وزارة التنمية الاجتماعية', en:'Ministry of Social Development', u:'https://www.mosd.gov.om' }
];

/* ---------- prayer times ---------- */
function times(date, lat, lng){
  const d2r = Math.PI / 180, r2d = 180 / Math.PI;
  let Y = date.getFullYear(), M = date.getMonth() + 1; const D0 = date.getDate();
  if(M <= 2){ Y--; M += 12; }
  const A = Math.floor(Y / 100), B = 2 - A + Math.floor(A / 4);
  const JD = Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + D0 + B - 1524.5;
  const D = JD - 2451545.0;
  const g = (357.529 + 0.98560028 * D) % 360, q = (280.459 + 0.98564736 * D) % 360;
  const L = (q + 1.915 * Math.sin(g * d2r) + 0.020 * Math.sin(2 * g * d2r)) % 360;
  const e = 23.439 - 0.00000036 * D;
  const RA = Math.atan2(Math.cos(e * d2r) * Math.sin(L * d2r), Math.cos(L * d2r)) * r2d / 15;
  const decl = Math.asin(Math.sin(e * d2r) * Math.sin(L * d2r)) * r2d;
  let EqT = q / 15 - (((RA % 24) + 24) % 24); EqT = (((EqT + 12) % 24) + 24) % 24 - 12;
  const noon = 12 + TZ - lng / 15 - EqT;
  const T = a => Math.acos((-Math.sin(a * d2r) - Math.sin(lat * d2r) * Math.sin(decl * d2r)) / (Math.cos(lat * d2r) * Math.cos(decl * d2r))) * r2d / 15;
  const asrA = -Math.atan(1 / (1 + Math.tan(Math.abs(lat - decl) * d2r))) * r2d;
  return { fajr:noon - T(18), sunrise:noon - T(0.833), dhuhr:noon + 1 / 60, asr:noon + T(asrA), maghrib:noon + T(0.833) + 1 / 60, isha:noon + T(18) };
}
const PN = [['fajr','الفجر','Fajr'],['sunrise','الشروق','Sunrise'],['dhuhr','الظهر','Dhuhr'],['asr','العصر','Asr'],['maghrib','المغرب','Maghrib'],['isha','العشاء','Isha']];

/* ---------- moon ---------- */
function moonInfo(date){
  const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14) / 86400000;
  const age = (((date.getTime() / 86400000 - ref) % syn) + syn) % syn;
  const illum = (1 - Math.cos(2 * Math.PI * age / syn)) / 2;
  const names = ['محاق','هلال متزايد','تربيع أول','أحدب متزايد','بدر','أحدب متناقص','تربيع أخير','هلال متناقص'];
  const namesEn = ['New moon','Waxing crescent','First quarter','Waxing gibbous','Full moon','Waning gibbous','Last quarter','Waning crescent'];
  const idx = Math.floor(((age / syn) * 8) + 0.5) % 8;
  return { age, illum, name:names[idx], nameEn:namesEn[idx], waxing: age < syn / 2 };
}
/* ---------- weather codes ---------- */
const WC = (c, en) => { const i = c === 0 ? 0 : c <= 2 ? 1 : c === 3 ? 2 : c <= 48 ? 3 : c <= 57 ? 4 : c <= 67 ? 5 : c <= 77 ? 6 : c <= 82 ? 7 : c <= 99 ? 8 : 9;
  return (en ? ['Clear','Partly cloudy','Cloudy','Fog','Drizzle','Rain','Snow','Showers','Thunderstorms','—'] : ['صافٍ','غائم جزئيًا','غائم','ضباب','رذاذ','أمطار','ثلوج','زخات مطر','عواصف رعدية','—'])[i]; };
const DIR = (d, en) => (en ? ['north','north-east','east','south-east','south','south-west','west','north-west'] : ['شمالية','شمالية شرقية','شرقية','جنوبية شرقية','جنوبية','جنوبية غربية','غربية','شمالية غربية'])[Math.round(((d % 360) + 360) % 360 / 45) % 8];
const SEA = (h, en) => { const i = h < 0.5 ? 0 : h < 1.25 ? 1 : h < 2.5 ? 2 : h < 4 ? 3 : 4; return (en ? ['calm','slight to moderate','moderate to rough','rough','very rough'] : ['هادئ','خفيف إلى متوسط الموج','متوسط إلى مضطرب','مضطرب','هائج'])[i]; };


/* ---------- القلاع والحصون والمعالم ---------- */
const SITES = [
  { k:'jalali', w:'muscat', type:'fort', n:'قلعة الجلالي', en:'Al Jalali Fort', m:'Al Jalali Fort Muscat',
    d:'تحرس ميناء مسقط القديمة من الشرق. بناها البرتغاليون في ثمانينيات القرن السادس عشر على أساسات حصن عُماني أقدم، ورُمّمت وصارت متحفًا خاصًا للتراث العُماني. تُشاهد من الخارج.',
    den:'Guards the eastern side of Old Muscat harbour. Built by the Portuguese in the 1580s on the foundations of an earlier Omani fort; restored as a private museum of Omani heritage. Best viewed from outside.' },
  { k:'mirani', w:'muscat', type:'fort', n:'قلعة الميراني', en:'Al Mirani Fort', m:'Al Mirani Fort Muscat',
    d:'توأم قلعة الجلالي على الجهة الغربية من الميناء، أُعيد بناؤها حصنًا عام 1588م، واعتنى بترميمها اليعاربة والبوسعيديون.',
    den:'Twin of Al Jalali on the west side of the harbour. Rebuilt as a fort in 1588 and later restored under the Ya’ariba and Al Busaidi.' },
  { k:'alam', w:'muscat', type:'palace', n:'قصر العلم', en:'Al Alam Palace', m:'Al Alam Palace Muscat',
    d:'القصر الرسمي للاحتفالات في قلب مسقط القديمة بواجهته الزرقاء والذهبية المميزة، ويُشاهد من الخارج.',
    den:'The ceremonial palace at the heart of Old Muscat, known for its blue-and-gold facade. Viewed from outside.' },
  { k:'zubair', w:'muscat', type:'museum', n:'متحف بيت الزبير', en:'Bait Al Zubair Museum', m:'Bait Al Zubair Museum',
    d:'متحف ومركز ثقافي خاص افتُتح عام 1998م في مسقط القديمة، يعرض الحِرف والأزياء والأسلحة والمقتنيات العُمانية.',
    den:'A private museum and cultural centre in Old Muscat, opened in 1998, showing Omani crafts, costumes, weapons and collections.' },
  { k:'national', w:'muscat', type:'museum', n:'المتحف الوطني', en:'National Museum', m:'National Museum Oman',
    d:'المؤسسة الثقافية الأبرز في عُمان، افتُتح في 30 يوليو 2016م مقابل قصر العلم، ويحكي تاريخ عُمان من أقدم الاستيطان إلى اليوم.',
    den:'Oman’s flagship cultural institution, opened on 30 July 2016 opposite Al Alam Palace, telling Oman’s story from the earliest settlement to today.' },
  { k:'walls', w:'muscat', type:'landmark', n:'سور مسقط القديم وبوابته', en:'Old Muscat walls & gate', m:'Muscat Gate Museum',
    d:'أجزاء من سور المدينة القديم تتلوّى على التلال بأبراج المراقبة، وعند البوابة متحف صغير يحكي تاريخ مسقط.',
    den:'Sections of the old city wall wind up the hills with watchtowers; a small museum at the gate tells Muscat’s history.' },
  { k:'muttrahfort', w:'muttrah', type:'fort', n:'قلعة مطرح', en:'Muttrah Fort', m:'Muttrah Fort',
    d:'تعتلي جبلًا فوق ميناء مطرح وتحرس الطريق إلى مسقط القديمة، ويعود تاريخها إلى القرن السادس عشر، وهي من أشهر معالم مطرح.',
    den:'Perched on a hill above Muttrah harbour, guarding the road to Old Muscat. Dates back to the 16th century and is an icon of Muttrah.' },
  { k:'souq', w:'muttrah', type:'landmark', n:'سوق مطرح', en:'Muttrah Souq', m:'Muttrah Souq',
    d:'من أقدم الأسواق التقليدية في عُمان على كورنيش مطرح: لبان وفضيات وأقمشة وعطور وحِرف.',
    den:'One of Oman’s oldest traditional markets on the Muttrah Corniche: frankincense, silver, fabrics, perfumes and crafts.' },
  { k:'baitfalaj', w:'muttrah', type:'museum', n:'متحف قوات السلطان المسلحة (حصن بيت الفلج)', en:'Sultan’s Armed Forces Museum (Bait Al Falaj)', m:'Sultan Armed Forces Museum Bait Al Falaj',
    d:'في روي، داخل حصن بيت الفلج الذي بُني عام 1845م، ويعرض التاريخ العسكري لعُمان.',
    den:'In Ruwi, housed in Bait Al Falaj fort built in 1845, presenting Oman’s military history.' },
  { k:'grandmosque', w:'bawshar', type:'landmark', n:'جامع السلطان قابوس الأكبر', en:'Sultan Qaboos Grand Mosque', m:'Sultan Qaboos Grand Mosque',
    d:'أكبر جوامع عُمان وأحد أجمل معالمها المعمارية، بثريّاته وسجّاده ونقوشه. التزم باللباس المحتشم وأوقات زيارة غير المسلمين.',
    den:'Oman’s largest mosque and one of its finest buildings, famed for its chandelier, carpet and carvings. Modest dress required; check visiting hours for non-Muslims.' },
  { k:'opera', w:'bawshar', type:'landmark', n:'دار الأوبرا السلطانية مسقط', en:'Royal Opera House Muscat', m:'Royal Opera House Muscat',
    d:'صرح ثقافي في شاطئ القرم يجمع بين العمارة العُمانية الحديثة والفنون العالمية.',
    den:'A cultural landmark in Shatti Al Qurum blending modern Omani architecture with world-class performing arts.' },
  { k:'seebfort', w:'seeb', type:'fort', n:'حصن السيب', en:'Al Seeb Fort', m:'Seeb Fort',
    d:'من أبرز المعالم التاريخية في محافظة مسقط، عمره أكثر من قرنين، وكان مقرًا لمكتب الوالي حتى 1994م، ورُمّم ليبرز طابعه المعماري التقليدي.',
    den:'A prominent historic landmark of Muscat Governorate, over two centuries old. It housed the Wali’s office until 1994 and has been restored to its traditional character.' },
  { k:'quriyatfort', w:'quriyat', type:'fort', n:'حصن قريات', en:'Quriyat Fort', m:'Quriyat Fort',
    d:'حصن تاريخي في قلب ولاية قريات الساحلية، شاهد على تاريخها البحري والتجاري.',
    den:'A historic fort in the heart of coastal Quriyat, witness to its maritime and trading past.' },
  { k:'sirah', w:'quriyat', type:'landmark', n:'برج الصيرة', en:'Al Sirah Tower', m:'Al Sirah Tower Quriyat',
    d:'برج مراقبة قديم فوق صخرة على البحر عند قريات، ومن أجمل مواقع التصوير وقت الغروب والمد.',
    den:'An old watchtower on a rock by the sea in Quriyat — a favourite photo spot at sunset and high tide.' }
];

/* ---------- الأسواق ---------- */
const SOUQS = [
  { k:'muttrahsouq', w:'muttrah', type:'souq', n:'سوق مطرح', en:'Muttrah Souq', m:'Muttrah Souq',
    d:'أقدم أسواق عُمان وأشهرها، عمره أكثر من قرنين، على كورنيش مطرح. أزقة ضيقة ومحلات للذهب والفضة والملابس التقليدية والعطور واللبان والتحف والحِرف. وجنبه سوق العطارين للبان والعطور والأعشاب.',
    den:'Oman’s oldest and best-known souq, more than two centuries old, on the Muttrah Corniche. Narrow lanes of gold, silver, traditional clothing, perfume, frankincense, antiques and crafts — with the Attarin souq next door for frankincense, perfumes and herbs.' },
  { k:'muttrahfish', w:'muttrah', type:'fish', n:'سوق السمك في مطرح', en:'Muttrah Fish Market', m:'Muttrah Fish Market',
    d:'مبنى حديث على الكورنيش افتُتح في أغسطس 2017 بجانب سوق السمك القديم (1960م)، سقفه المظلل مستوحى من الخط العربي، وفيه سوق للخضار والفواكه. أحسن وقت له الصبح بدري.',
    den:'A modern building on the corniche, opened in August 2017 beside the original 1960 fish market. Its shading canopy is inspired by Arabic calligraphy, and it also houses a fruit and vegetable market. Best early in the morning.' },
  { k:'friday', w:'muttrah', type:'weekly', n:'سوق الجمعة (الوادي الكبير)', en:'Friday Market (Wadi Al Kabir)', m:'Friday Market Wadi Al Kabir Muscat',
    d:'سوق شعبي أسبوعي يوم الجمعة في الوادي الكبير، معروف بتنوعه: نباتات وحيوانات أليفة وحِرف وسجاد وتحف ومستعمل، والمساومة فيه جزء من التجربة. أعلنت بلدية مسقط عن مشروع لتطويره.',
    den:'A weekly Friday flea market in Wadi Al Kabir, known for its mix of plants, pets, crafts, carpets, antiques and second-hand goods — bargaining is part of the fun. Muscat Municipality has announced a redevelopment project for it.' },
  { k:'ruwi', w:'muttrah', type:'souq', n:'سوق روي', en:'Ruwi Souq', m:'Ruwi Souq Street',
    d:'من الأسواق التجارية المعروفة في محافظة مسقط، فيه محلات متنوعة للخدمات والبضائع بأسعار مناسبة.',
    den:'One of Muscat Governorate’s well-known commercial souqs, with a wide range of shops for goods and services at good prices.' },
  { k:'seebsouq', w:'seeb', type:'souq', n:'سوق السيب', en:'Seeb Souq', m:'Seeb Souq',
    d:'أخو سوق مطرح، وأكثر أسواق محافظة مسقط تنوعًا: حوالي 5,200 م² و125 محلًا. ملابس تقليدية وخياطين وذهب وعطور ولبان وبهارات وحلوى عُمانية وقهوة وتمور، وأقسام للخضار والفواكه واللحم والسمك. تجدد حديثًا وزحمته بعد العصر وفي رمضان بعد الفطور.',
    den:'“Muttrah’s sister” and the most diverse souq in Muscat Governorate: about 5,200 m² and 125 shops. Traditional clothing and tailors, gold, perfume, frankincense, spices, Omani halwa, coffee and dates, plus fruit, vegetable, meat and fish sections. Recently renovated; busiest in the evenings and after iftar in Ramadan.' },
  { k:'seebfish', w:'seeb', type:'fish', n:'سوق السمك في السيب', en:'Seeb Fish Market', m:'Seeb Fish Market',
    d:'على الساحل قرب سوق السيب. روح الصبح بدري وتلقى السمك طالع للتو من قوارب الصيادين.',
    den:'On the coast by Seeb Souq. Go early in the morning for fish straight off the fishermen’s boats.' }
];

/* ---------- الشواطئ والحدائق ---------- */
const NATURE = [
  { k:'qurumbeach', w:'bawshar', type:'beach', n:'شاطئ القرم', en:'Qurum Beach', m:'Qurum Beach Muscat',
    d:'أشهر شواطئ مسقط وأحبها للناس، رمل ذهبي ممتد حوالي 4 كم، مناسب للمشي والسباحة، ووجهة معروفة لمشاهدة الغروب.',
    den:'Muscat’s best-loved city beach — about 4 km of golden sand for walks and swimming, and a favourite sunset spot.' },
  { k:'azaiba', w:'bawshar', type:'beach', n:'شاطئ العذيبة', en:'Azaiba Beach', m:'Azaiba Beach Muscat',
    d:'واجهة بحرية طويلة يرتادها الأهالي للمشي والجلسات العائلية، خاصة في العطل ونهاية الأسبوع.',
    den:'A long waterfront popular with residents for walks and family evenings, especially at weekends and holidays.' },
  { k:'almouj', w:'seeb', type:'beach', n:'شاطئ الموج', en:'Al Mouj Beach', m:'Al Mouj Beach Muscat',
    d:'شاطئ مرتب جنب مارينا الموج، فيه مطاعم ومقاهي قريبة، ومياهه هادئة غالبًا.',
    den:'A groomed beach beside the Al Mouj marina, with restaurants and cafés nearby and usually calm water.' },
  { k:'seebcorniche', w:'seeb', type:'beach', n:'كورنيش السيب', en:'Seeb Corniche', m:'Seeb Corniche',
    d:'كورنيش بطول حوالي 2 كم بمساحات مشجرة للمشي والجلوس على البحر، وتشوف فيه الصيادين وقواربهم، وقريب من سوق السيب.',
    den:'A 2 km landscaped corniche for walking by the sea and watching the fishermen, close to Seeb Souq.' },
  { k:'kalbuh', w:'muttrah', type:'park', n:'حديقة وخليج كلبوه', en:'Kalbuh Bay Park', m:'Kalbuh Bay Park',
    d:'حديقة تمتد داخل البحر في نهاية كورنيش مطرح، وقفة حلوة بين مطرح ومسقط القديمة، وفيها شاطئ عام صغير.',
    den:'A park jutting into the sea at the end of the Muttrah Corniche — a good stop between Muttrah and Old Muscat, with a small public beach.' },
  { k:'qantab', w:'muscat', type:'beach', n:'شاطئ قنتب', en:'Qantab Beach', m:'Qantab Beach',
    d:'قرية صيادين على خليج صغير بين البستان والخيران، ومنها تنطلق رحلات القوارب للخلجان القريبة.',
    den:'A fishing village on a small bay between Al Bustan and Al Khairan, and a starting point for boat trips to the nearby coves.' },
  { k:'khairan', w:'muscat', type:'beach', n:'بندر الخيران', en:'Bandar Al Khairan', m:'Bandar Al Khairan',
    d:'خلجان وبحيرات بين الجبال بمياه صافية وشواطئ رملية منعزلة، وأحلى طريقة توصلها بالقارب.',
    den:'Lagoons and coves among the mountains with clear water and secluded sandy beaches — best reached by boat.' },
  { k:'yiti', w:'muscat', type:'beach', n:'شاطئ يتي', en:'Yiti Beach', m:'Yiti Beach Muscat',
    d:'شاطئ هادئ وأقل زحمة، تحيط فيه منحدرات صخرية وجبال.',
    den:'A quieter, less crowded beach framed by rugged cliffs and mountains.' },
  { k:'sifah', w:'muscat', type:'beach', n:'شاطئ السيفة', en:'Al Sifah Beach', m:'Al Sifah Beach',
    d:'رمل أبيض قرب جبل السيفة، حوالي 40 دقيقة جنوب مسقط، هادئ وبعيد عن الزحمة، ومن أماكن تعشيش السلاحف. حافظ على هدوء الشاطئ وما تزعجها.',
    den:'White sand near Jebel Sifah, about 40 minutes south of Muscat — calm and uncrowded, and a turtle-nesting spot. Keep quiet and keep your distance.' },
  { k:'qurumpark', w:'muttrah', type:'park', n:'حديقة القرم الطبيعية', en:'Qurum Natural Park', m:'Qurum Natural Park',
    d:'«رئة مسقط»، افتُتحت عام 1993م وهي أكبر حديقة في مسقط: بحيرة ونافورة وتلّ الشلال وحديقة ورود وممرات للمشي. أحلى وقت لها العصر والمساء.',
    den:'“The lungs of Muscat”, opened in 1993 and the largest park in the city: a lake and fountain, a waterfall hill, a rose garden and walking paths. Best in the late afternoon and evening.' },
  { k:'riyam', w:'muttrah', type:'park', n:'حديقة ريام', en:'Riyam Park', m:'Riyam Park Muscat',
    d:'بعد قلعة مطرح على الكورنيش، وفوقها المبخرة الكبيرة على التل بإطلالة رائعة على الميناء، وفيها ألعاب للأطفال.',
    den:'Past Muttrah Fort on the corniche, crowned by the giant incense burner on the hill with fine harbour views, and rides for children.' },
  { k:'wadikabir', w:'muttrah', type:'park', n:'حديقة الوادي الكبير', en:'Wadi Al Kabir Park', m:'Wadi Kabir Park Muscat',
    d:'حديقة عامة في الوادي الكبير بمساحات خضراء للعائلات.',
    den:'A public park in Wadi Al Kabir with green space for families.' },
  { k:'sahwa', w:'seeb', type:'park', n:'حديقة برج الصحوة', en:'Burj Al Sahwa Park', m:'Burj Al Sahwa Park',
    d:'من الحدائق العامة المعروفة في مسقط، عند دوار برج الصحوة.',
    den:'One of Muscat’s well-known public parks, by the Burj Al Sahwa roundabout.' },
  { k:'ameratpark', w:'amerat', type:'park', n:'حديقة العامرات العامة', en:'Al Amerat Public Park', m:'Amerat Park',
    d:'من الحدائق العامة الكبيرة في المحافظة، بمساحات خضراء واسعة للعائلات والأطفال.',
    den:'One of the governorate’s large public parks, with wide green spaces for families and children.' }
];
const STYPE = { fort:['قلاع وحصون','Forts & castles'], palace:['قصر','Palace'], museum:['متحف','Museum'], landmark:['معلم','Landmark'], souq:['سوق تقليدي','Traditional souq'], fish:['سوق السمك','Fish market'], weekly:['سوق أسبوعي','Weekly market'], beach:['شاطئ','Beach'], park:['حديقة','Park'] };

return { W, SOS, HOSP, POL, GOV, SITES, SOUQS, NATURE, STYPE, TZ, times, PN, moonInfo, WC, DIR, SEA };
})();
if (typeof module !== 'undefined') module.exports = AM;
