const PRODUCTS = [
  { id: 1, title: 'Футболка «СЫКТЫВКАР UNDERGROUND» (Премиум)', meta: 'Оверсайз · Хлопок 350 г/м² · S–2XL', price: 3500, oldPrice: 4000, status: 'in', statusText: 'В наличии', img: 'media/products/premium/front.jpg', gallery: ['media/products/premium/front.jpg','media/products/premium/1.jpg','media/products/premium/2.jpg','media/products/premium/3.jpg','media/products/premium/4.jpg','media/products/premium/5.jpg','media/products/premium/6.jpg','media/products/premium/7.jpg','media/products/premium/8.jpg'], desc: 'Премиальная плотность 350 г/м², 100% хлопок, свободный крой оверсайз. Размерный ряд S – 2XL.' },
  { id: 2, title: 'Футболка «СЫКТЫВКАР UNDERGROUND» (База)', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 2500, oldPrice: 3000, status: 'in', statusText: 'В наличии', img: 'media/products/base/front.jpg', gallery: ['media/products/base/front.jpg','media/products/base/1.jpg','media/products/base/2.jpg','media/products/base/3.jpg','media/products/base/4.jpg','media/products/base/5.jpg','media/products/base/6.jpg','media/products/base/7.jpg','media/products/base/8.jpg'], desc: 'Базовая модель из плотного хлопка 240 г/м², свободный крой оверсайз. Размерный ряд S – 2XL.' },
  { id: 3, title: 'Футболка «DRZ»', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 2500, oldPrice: 3000, status: 'in', statusText: 'В наличии', img: 'media/products/drz/front.jpg', gallery: ['media/products/drz/front.jpg','media/products/drz/1.jpg','media/products/drz/2.jpg','media/products/drz/3.jpg','media/products/drz/4.jpg','media/products/drz/5.jpg','media/products/drz/6.jpg','media/products/drz/7.jpg','media/products/drz/8.jpg'], desc: 'Фирменный принт «DRZ». Крой оверсайз, 100% хлопок плотностью 240 г/м². Размерный ряд S – 2XL.' },
  { id: 4, title: 'Футболка «Арка»', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 2500, oldPrice: 3500, status: 'in', statusText: 'В наличии', img: 'media/products/arka/front.jpg', gallery: ['media/products/arka/front.jpg','media/products/arka/1.jpg','media/products/arka/2.jpg','media/products/arka/3.jpg','media/products/arka/4.jpg','media/products/arka/5.jpg','media/products/arka/6.jpg','media/products/arka/7.jpg','media/products/arka/8.jpg'], desc: 'Модель «Арка». Крой оверсайз, 100% хлопок плотностью 240 г/м². Размерный ряд S – 2XL.' },
  { id: 5, title: 'Футболка «Малой»', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 2500, oldPrice: 3000, status: 'in', statusText: 'В наличии', img: 'media/products/maloy/front.jpg', gallery: ['media/products/maloy/front.jpg','media/products/maloy/1.jpg','media/products/maloy/2.jpg','media/products/maloy/3.jpg','media/products/maloy/4.jpg','media/products/maloy/5.jpg','media/products/maloy/6.jpg','media/products/maloy/7.jpg','media/products/maloy/8.jpg'], desc: 'Модель «Малой». Крой оверсайз, 100% хлопок плотностью 240 г/м². Размерный ряд S – 2XL.' },
  { id: 6, title: 'Футболка «РЖД»', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 2500, oldPrice: 3000, status: 'in', statusText: 'В наличии', img: 'media/products/rzhd/front.jpg', gallery: ['media/products/rzhd/front.jpg','media/products/rzhd/1.jpg','media/products/rzhd/2.jpg','media/products/rzhd/3.jpg','media/products/rzhd/4.jpg','media/products/rzhd/5.jpg','media/products/rzhd/6.jpg','media/products/rzhd/7.jpg','media/products/rzhd/8.jpg'], desc: 'Модель «РЖД». Крой оверсайз, 100% хлопок плотностью 240 г/м². Размерный ряд S – 2XL.' },
  { id: 7, title: 'Футболка «Kiga»', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 0, oldPrice: null, status: 'pre', statusText: 'Под заказ', img: 'media/products/kiga/front.jpg', gallery: ['media/products/kiga/front.jpg','media/products/kiga/1.jpg','media/products/kiga/2.jpg','media/products/kiga/3.jpg','media/products/kiga/4.jpg','media/products/kiga/5.jpg','media/products/kiga/6.jpg','media/products/kiga/7.jpg','media/products/kiga/8.jpg'], desc: 'Модель «Kiga» изготавливается под заказ. Крой оверсайз, 100% хлопок 240 г/м². Размерный ряд S – 2XL.' }
];
const LOOKBOOK = [
{ img: 'media/look/look-1.jpg?v=5', tag: '01 // АВАРИЙНЫЙ ОБЪЕКТ', item: 'Панама КомиЛето + худи ТРЕНД «БОМБИЛА» + плащ 11' },
{ img: 'media/look/look-2.jpg?v=5', tag: '02 // LIVE STAGE', item: 'Футболка СЫКТЫВКАР UNDERGROUND Premium + шорты НЕФТЬ + кепка ТРЕНД' },
{ img: 'media/look/look-3.jpg?v=5', tag: '03 // ДЕТАЛИ', item: 'СЫКТЫВКАР UNDERGROUND МИР' },
{ img: 'media/look/look-4.jpg?v=5', tag: '04 // ZAЖИГАЛКА СТРУНЫ «МАКС»', item: 'Крайне ограниченная серия' },
{ img: 'media/look/look-5.jpg?v=5', tag: '05 // STUDIO AKG', item: 'Кепка Шеврон 11' },
{ img: 'media/look/look-6.jpg?v=5', tag: '06 // НОЧНОЙ SAINT-P.', item: 'СЫКТЫВКАР UNDERGROUND PREMIUM' },
{ img: 'media/look/look-7.jpg?v=5', tag: '07 // ДВОРЫ 78', item: 'DRZ PRODUCTION' },
{ img: 'media/look/look-8.jpg?v=5', tag: '08 // ДВОРЫ 11 ЗА УГЛОМ', item: 'Drop 01' },
{ img: 'media/look/look-9.jpg?v=5', tag: '09 // LAB / FIT', item: 'Бини-шапка-балаклава «САМОРЕЗ» + нательное бельё «ЧЕРНЯГА» Сыктывкар Underground + С.И.З. (очки, перчатки)' }
];
const EVENTS = [
{ img: 'media/look/look-2.jpg?v=5', title: 'LIVE STAGE // СУРГУТ', date: '2026 · ПРЕЗЕНТАЦИЯ', desc: 'Выступление и презентация: на артисте — футболка СЫКТЫВКАР UNDERGROUND Premium, шорты НЕФТЬ, кепка ТРЕНД.' }
];
const VHS_TAPES = [
{ id: 0, title: 'КАССЕТА 01: «Ночъ»', short: '01 · НОЧЪ', src: 'media/video/vhs-1.mp4', maxTime: 32 },
{ id: 1, title: 'КАССЕТА 02: «PROD BY DRZ — Улица и производство»', short: '02 · УЛИЦА', src: 'media/video/vhs-2.mp4', maxTime: null },
{ id: 2, title: 'КАССЕТА 03: «Около»', short: '03 · ОКОЛО', src: 'media/video/vhs-3.mp4', maxTime: null },
{ id: 3, title: 'КАССЕТА 04: «STUDIO BACKSTAGE — Чердак»', short: '04 · ЧЕРДАК', src: 'media/video/vhs-4.mp4', maxTime: null }
];
const TAPES = {
A: { side: 'SIDE A', title: 'Буйно голова', src: 'media/audio/side-a.aac' },
B: { side: 'SIDE B', title: 'Сыктывче!?', src: 'media/audio/side-b.mp3' }
};
let currentSide = 'A';
let isPlaying = false;
const audioEl = document.getElementById('boomboxAudio');
function el(tag, className, text) {
const node = document.createElement(tag);
if (className) node.className = className;
if (text !== undefined) node.textContent = text;
return node;
}
/* --- i18n: перевод основных надписей (шапка, hero, заголовки, подбор размера, корзина) --- */
const I18N = {};
I18N.ru = {
'nav.tv': 'Видеодвойка', 'nav.reel': 'Бобинник', 'nav.drop': 'Дроп 01', 'nav.archive': 'Архив', 'nav.events': 'События',
'nav.cart': 'Корзина', 'nav.order': 'Заказ',
'hero.slogan': 'Мы создаём — Ты носишь.', 'hero.btnDrop': 'Смотреть дроп ↓', 'hero.btnTape': 'Включить кассету ▶',
'sec.catalog': '01 / КАТАЛОГ // ДОСТАВКА ПО ВСЕМУ МИРУ — ВЕСЬ ДРОП',
'sec.about': '02 / О НАС // СЫКТЫВКАР UNDERGROUND', 'sec.order': '03 / ОФОРМИТЬ ЗАКАЗ',
'sec.archive': '04 / УЛИЧНЫЙ АРХИВ — LOOKBOOK', 'sec.wall': '07 / СТЕНА ГОРОДА — WALL 11',
'sec.tv': '05 / ВИДЕОДВОЙКА FUNAI — VHS', 'sec.audio': '06 / БОБИННИК YW-11 — ПЛЁНКА A/B',
'sec.events': 'МЕРОПРИЯТИЯ — ГДЕ МЫ БЫЛИ (ДОП. АРХИВ)',
'filter.all': 'Все', 'filter.in': 'В наличии', 'filter.pre': 'Под заказ',
'size.title': 'ИНТЕРАКТИВНЫЙ ПОДБОР — Узнай свой размер за 5 секунд',
'size.height': 'Твой рост:', 'size.weight': 'Твой вес:',
'size.pro': 'Профессиональные параметры — обхват груди, талии, бёдер',
'size.rec': 'РЕКОМЕНДУЕМЫЙ РАЗМЕР ДРОПА:', 'size.note': 'Свободный крой оверсайз. Размерный ряд от S до 2XL.',
'cart.copy': 'Скопировать заказ и открыть @youwear ↗'
};
I18N.en = {
'nav.tv': 'TV + VHS', 'nav.reel': 'Reel deck', 'nav.drop': 'Drop 01', 'nav.archive': 'Archive', 'nav.events': 'Events',
'nav.cart': 'Cart', 'nav.order': 'Order',
'hero.slogan': 'We create — You wear.', 'hero.btnDrop': 'See the drop ↓', 'hero.btnTape': 'Play the tape ▶',
'sec.catalog': '01 / CATALOG // WORLDWIDE SHIPPING — FULL DROP',
'sec.about': '02 / ABOUT US // SYKTYVKAR UNDERGROUND', 'sec.order': '03 / PLACE AN ORDER',
'sec.archive': '04 / STREET ARCHIVE — LOOKBOOK', 'sec.wall': '07 / CITY WALL — WALL 11',
'sec.tv': '05 / FUNAI TV-VCR COMBO — VHS', 'sec.audio': '06 / REEL DECK YW-11 — TAPE A/B',
'sec.events': 'EVENTS — WHERE WE HAVE BEEN (EXTRA ARCHIVE)',
'filter.all': 'All', 'filter.in': 'In stock', 'filter.pre': 'Pre-order',
'size.title': 'INTERACTIVE FIT — FIND YOUR SIZE IN 5 SECONDS',
'size.height': 'Your height:', 'size.weight': 'Your weight:',
'size.pro': 'Pro measurements — chest, waist, hips',
'size.rec': 'RECOMMENDED DROP SIZE:', 'size.note': 'Loose oversize fit. Sizes from S to 2XL.',
'cart.copy': 'Copy the order and open @youwear ↗'
};
I18N.be = {
'nav.tv': 'Відэапара', 'nav.reel': 'Бабіна', 'nav.drop': 'Дроп 01', 'nav.archive': 'Архіў', 'nav.events': 'Падзеі',
'nav.cart': 'Кошык', 'nav.order': 'Заказ',
'hero.slogan': 'Мы ствараем — Ты носіш.', 'hero.btnDrop': 'Глядзець дроп ↓', 'hero.btnTape': 'Уключыць касету ▶',
'sec.catalog': '01 / КАТАЛОГ // ДАСТАЎКА ПА ЎСІМ СВЕЦЕ — УВЕСЬ ДРОП',
'sec.about': '02 / ПРА НАС // СЫКТЫЎКАР UNDERGROUND', 'sec.order': '03 / АФОРМІЦЬ ЗАКАЗ',
'sec.archive': '04 / ВУЛІЧНЫ АРХІЎ — LOOKBOOK', 'sec.wall': '07 / СЦЯНА ГОРАДА — WALL 11',
'sec.tv': '05 / ВІДЭАПАРА FUNAI — VHS', 'sec.audio': '06 / БАБІНА YW-11 — СТУЖКА A/B',
'sec.events': 'МЕРАПРЫЕМСТВЫ — ДЗЕ МЫ БЫЛІ (ДАД. АРХІЎ)',
'filter.all': 'Усе', 'filter.in': 'У наяўнасці', 'filter.pre': 'Пад заказ',
'size.title': 'ІНТЭРАКТЫЎНЫ ПАДБОР — ДАВЕДАЙСЯ СВОЙ ПАМЕР ЗА 5 СЕКУНД',
'size.height': 'Твой рост:', 'size.weight': 'Твая вага:',
'size.pro': 'Прафесійныя параметры — абхапленне грудзей, таліі, сцёгнаў',
'size.rec': 'РЭКАМЕНДАВАНЫ ПАМЕР ДРОПА:', 'size.note': 'Свабодны крой оверсайз. Памерны шэраг ад S да 2XL.',
'cart.copy': 'Скапіяваць заказ і адкрыць @youwear ↗'
};
I18N.uk = {
'nav.tv': 'Відеопара', 'nav.reel': 'Бобіна', 'nav.drop': 'Дроп 01', 'nav.archive': 'Архів', 'nav.events': 'Події',
'nav.cart': 'Кошик', 'nav.order': 'Замовлення',
'hero.slogan': 'Ми створюємо — Ти носиш.', 'hero.btnDrop': 'Дивитися дроп ↓', 'hero.btnTape': 'Увімкнути касету ▶',
'sec.catalog': '01 / КАТАЛОГ // ДОСТАВКА ПО ВСЬОМУ СВІТУ — УВЕСЬ ДРОП',
'sec.about': '02 / ПРО НАС // СИКТИВКАР UNDERGROUND', 'sec.order': '03 / ОФОРМИТИ ЗАМОВЛЕННЯ',
'sec.archive': '04 / ВУЛИЧНИЙ АРХІВ — LOOKBOOK', 'sec.wall': '07 / СТІНА МІСТА — WALL 11',
'sec.tv': '05 / ВІДЕОПАРА FUNAI — VHS', 'sec.audio': '06 / БОБІНА YW-11 — СТРІЧКА A/B',
'sec.events': 'ЗАХОДИ — ДЕ МИ БУЛИ (ДОД. АРХІВ)',
'filter.all': 'Усі', 'filter.in': 'В наявності', 'filter.pre': 'Під замовлення',
'size.title': 'ІНТЕРАКТИВНИЙ ПІДБІР — ДІЗНАЙСЯ СВІЙ РОЗМІР ЗА 5 СЕКУНД',
'size.height': 'Твій зріст:', 'size.weight': 'Твоя вага:',
'size.pro': 'Професійні параметри — обхват грудей, талії, стегон',
'size.rec': 'РЕКОМЕНДОВАНИЙ РОЗМІР ДРОПУ:', 'size.note': 'Вільний крій оверсайз. Розмірний ряд від S до 2XL.',
'cart.copy': 'Скопіювати замовлення і відкрити @youwear ↗'
};
I18N.ka = {
'nav.tv': 'ტელე + VHS', 'nav.reel': 'კოჭა', 'nav.drop': 'დროპი 01', 'nav.archive': 'არქივი', 'nav.events': 'ღონისძიებები',
'nav.cart': 'კალათა', 'nav.order': 'შეკვეთა',
'hero.slogan': 'ჩვენ ვქმნით — შენ ატარებ.', 'hero.btnDrop': 'დროპის ნახვა ↓', 'hero.btnTape': 'კასეტის ჩართვა ▶',
'sec.catalog': '01 / კატალოგი // მიწოდება მთელ მსოფლიოში — მთელი დროპი',
'sec.about': '02 / ჩვენ შესახებ // SYKTYVKAR UNDERGROUND', 'sec.order': '03 / შეკვეთის გაფორმება',
'sec.archive': '04 / ქუჩის არქივი — LOOKBOOK', 'sec.wall': '07 / ქალაქის კედელი — WALL 11',
'sec.tv': '05 / FUNAI TV-VCR — VHS', 'sec.audio': '06 / კოჭა YW-11 — ლენტა A/B',
'sec.events': 'ღონისძიებები — სადაც ვიყავით (დამატ. არქივი)',
'filter.all': 'ყველა', 'filter.in': 'მარაგშია', 'filter.pre': 'შეკვეთით',
'size.title': 'ინტერაქტიული შერჩევა — გაიგე შენი ზომა 5 წამში',
'size.height': 'შენი სიმაღლე:', 'size.weight': 'შენი წონა:',
'size.pro': 'პროფესიონალური პარამეტრები — გულმკერდი, წელი, თეძოები',
'size.rec': 'დროპის რეკომენდებული ზომა:', 'size.note': 'თავისუფალი ოვერსაიზ პოშივი. ზომები S-დან 2XL-მდე.',
'cart.copy': 'შეკვეთის კოპირება და @youwear-ის გახსნა ↗'
};
I18N.zh = {
'nav.tv': '电视录像机', 'nav.reel': '开盘机', 'nav.drop': '第一弹', 'nav.archive': '档案', 'nav.events': '活动',
'nav.cart': '购物车', 'nav.order': '下单',
'hero.slogan': '我们创造 — 你来穿。', 'hero.btnDrop': '查看系列 ↓', 'hero.btnTape': '播放磁带 ▶',
'sec.catalog': '01 / 目录 // 全球配送 — 全部系列',
'sec.about': '02 / 关于我们 // 瑟克特夫卡尔 UNDERGROUND', 'sec.order': '03 / 提交订单',
'sec.archive': '04 / 街头档案 — LOOKBOOK', 'sec.wall': '07 / 城市墙 — WALL 11',
'sec.tv': '05 / FUNAI 电视录像一体机 — VHS', 'sec.audio': '06 / 开盘机 YW-11 — 磁带 A/B',
'sec.events': '活动 — 我们去过的地方（额外档案）',
'filter.all': '全部', 'filter.in': '有货', 'filter.pre': '预订',
'size.title': '互动选码 — 5 秒找到你的尺码',
'size.height': '你的身高:', 'size.weight': '你的体重:',
'size.pro': '专业围度 — 胸围、腰围、臀围',
'size.rec': '推荐尺码:', 'size.note': '宽松 oversized 版型，尺码 S 至 2XL。',
'cart.copy': '复制订单并打开 @youwear ↗'
};
I18N.su = {
'nav.tv': '𒂷', 'nav.reel': '𒂷', 'nav.drop': '𒁕𒊑 01', 'nav.archive': '𒌓𒁕', 'nav.events': '𒂍𒋗',
'nav.cart': '𒋗𒁕', 'nav.order': '𒁲𒁕',
'hero.slogan': '𒀭𒉌 𒉈𒂗 — 𒍣𒁕 𒈾', 'hero.btnDrop': '𒁕𒊑 𒈬𒍑 ↓', 'hero.btnTape': '𒂷 𒁕𒀀 ▶',
'sec.catalog': '01 / 𒁕𒊑 — 𒆠𒂗𒂠',
'sec.about': '02 / 𒈾𒈨 — SYKTYVKAR UNDERGROUND', 'sec.order': '03 / 𒁲𒁕 𒈬𒍑',
'sec.archive': '04 / 𒌓𒁕 — LOOKBOOK', 'sec.wall': '07 / 𒂍𒁕 — WALL 11',
'sec.tv': '05 / 𒂷 — FUNAI', 'sec.audio': '06 / 𒂷 — YW-11',
'sec.events': '𒂍𒋗 — 𒆠 (𒌓𒁕)',
'filter.all': '𒀀𒈾', 'filter.in': '𒈬𒍑', 'filter.pre': '𒁲𒁕',
'size.title': '𒈾 𒈬𒍑 — 𒆠 5 𒂆',
'size.height': '𒈾:', 'size.weight': '𒉺:',
'size.pro': '𒋗 — 𒄑𒇷, 𒁕𒅗, 𒈾',
'size.rec': '𒈾 𒈬𒍑:', 'size.note': '𒀀𒈾 𒈬𒍑 — S 2XL.',
'cart.copy': '𒋗𒁕 𒁲𒁕 @youwear ↗'
};
/* расширение словаря: доп. ключи и языки «анунаки» (an), «коми» (kv) из i18n-extra.js */
function mergeI18n(extra) {
if (!extra || typeof extra !== 'object') return;
Object.keys(extra).forEach(lang => {
const dict = extra[lang];
if (!dict) return;
if (!I18N[lang]) I18N[lang] = {};
Object.keys(dict).forEach(k => { I18N[lang][k] = dict[k]; });
});
}
if (typeof window !== 'undefined' && window.YW_I18N_EXTRA) mergeI18n(window.YW_I18N_EXTRA);
let currentLang = 'ru';
function applyLang(lang) {
const code = I18N[lang] ? lang : 'ru';
currentLang = code;
const dict = I18N[code];
const nodes = document.querySelectorAll('[data-i18n]');
for (let i = 0; i < nodes.length; i++) {
const n = nodes[i];
const key = n.getAttribute('data-i18n');
if (key && dict[key] !== undefined) n.textContent = dict[key];
}
const phs = document.querySelectorAll('[data-i18n-ph]');
for (let i = 0; i < phs.length; i++) {
const n = phs[i];
const key = n.getAttribute('data-i18n-ph');
if (key && dict[key] !== undefined) n.setAttribute('placeholder', dict[key]);
}
const tts = document.querySelectorAll('[data-i18n-title]');
for (let i = 0; i < tts.length; i++) {
const n = tts[i];
const key = n.getAttribute('data-i18n-title');
if (key && dict[key] !== undefined) n.setAttribute('title', dict[key]);
}
if (document.documentElement) document.documentElement.setAttribute('lang', code);
const sel = document.getElementById('langSelect');
if (sel) sel.value = code;
}
function setLang(lang) {
const code = I18N[lang] ? lang : 'ru';
try { localStorage.setItem('yw_lang', code); } catch (e) {}
applyLang(code);
}
(function initLang() {
let saved = null;
try { saved = localStorage.getItem('yw_lang'); } catch (e) {}
if (saved && I18N[saved] && saved !== 'ru') applyLang(saved);
})();
function clickSFX() {
try {
const ctx = new (window.AudioContext || window.webkitAudioContext)();
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.type = 'triangle';
osc.frequency.setValueAtTime(160, ctx.currentTime);
osc.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.06);
gain.gain.setValueAtTime(0.18, ctx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
osc.connect(gain);
gain.connect(ctx.destination);
osc.start();
osc.stop(ctx.currentTime + 0.06);
} catch (e) {}
}
function updateDeckUI() {
const status = document.getElementById('bbStatus');
const playBtn = document.getElementById('playBtn');
const rl = document.getElementById('reelLeft');
const rr = document.getElementById('reelRight');
const tn = document.getElementById('tapeTrackName');
const badge = document.getElementById('tapeSideBadge');
if (tn) tn.textContent = TAPES[currentSide].title;
if (badge) badge.textContent = TAPES[currentSide].side;
const reverse = currentSide === 'B';
if (rl && rr) {
rl.classList.toggle('spin', isPlaying);
rr.classList.toggle('spin', isPlaying);
rl.classList.toggle('rev', reverse);
rr.classList.toggle('rev', reverse);
}
if (playBtn) playBtn.classList.toggle('active', isPlaying);
if (status) {
if (isPlaying) {
status.textContent = 'ИГРАЕТ ' + TAPES[currentSide].side + ': ' + TAPES[currentSide].title.toUpperCase();
} else {
status.textContent = 'ПЛЁНКА ' + TAPES[currentSide].side + ' — ЖМИ PLAY';
}
status.classList.remove('warn');
}
}
function playTape() {
clickSFX();
if (!audioEl.src || !audioEl.src.includes(TAPES[currentSide].src)) {
audioEl.src = TAPES[currentSide].src;
}
isPlaying = true;
updateDeckUI();
const p = audioEl.play();
if (p && p.catch) {
p.catch(() => {
isPlaying = false;
updateDeckUI();
const st = document.getElementById('bbStatus');
if (st) {
st.textContent = 'ОШИБКА: ПРОВЕРЬ ФАЙЛ ' + TAPES[currentSide].src;
st.classList.add('warn');
}
});
}
}
/* клик по бобине: левая — SIDE A (плёнка вперёд), правая — SIDE B (в обратную сторону) */
function playSide(side) {
if (side !== 'A' && side !== 'B') return;
if (isPlaying && currentSide === side) { stopTape(); return; }
const changed = currentSide !== side;
currentSide = side;
if (changed) {
audioEl.src = TAPES[currentSide].src;
const t = document.getElementById('tapeTimer');
if (t) t.textContent = '00:00';
updateReelTape(0);
}
playTape();
}
function stopTape(silent) {
if (!silent) clickSFX();
audioEl.pause();
isPlaying = false;
updateDeckUI();
}
function flipTape() {
clickSFX();
const wasPlaying = isPlaying;
stopTape(true);
currentSide = currentSide === 'A' ? 'B' : 'A';
audioEl.src = TAPES[currentSide].src;
const t = document.getElementById('tapeTimer');
if (t) t.textContent = '00:00';
updateReelTape(0);
if (wasPlaying) playTape();
else updateDeckUI();
}
/* перемотка ленты между катушками: на SIDE A лента уходит с левой катушки на правую, на SIDE B — обратно */
function updateReelTape(progress) {
const tl = document.getElementById('reelTapeLeft');
const tr = document.getElementById('reelTapeRight');
if (!tl || !tr) return;
const p = Math.max(0, Math.min(1, Number(progress) || 0));
const a = currentSide === 'A' ? p : 1 - p;
const left = Math.round(92 - a * 34);
const right = Math.round(58 + a * 34);
tl.style.width = left + '%';
tl.style.height = left + '%';
tr.style.width = right + '%';
tr.style.height = right + '%';
}
function toggleReelDeck() {
const deck = document.getElementById('reelDeck');
if (!deck) return;
const collapsed = deck.classList.toggle('collapsed');
const btn = document.getElementById('reelCollapseBtn');
if (btn) btn.textContent = collapsed ? '▴' : '▾';
try { localStorage.setItem('yw_reel_min', collapsed ? '1' : '0'); } catch (e) {}
}
function initReelDeck() {
try {
if (localStorage.getItem('yw_reel_min') === '1') {
const deck = document.getElementById('reelDeck');
if (deck) deck.classList.add('collapsed');
const btn = document.getElementById('reelCollapseBtn');
if (btn) btn.textContent = '▴';
}
} catch (e) {}
}
/* ==== Бобинник: перетаскивание (по умолчанию едет за тобой, можно оставить на месте) ==== */
let reelDrag = null;
function reelSavedPos() {
try {
const raw = JSON.parse(localStorage.getItem('yw_reel_pos') || 'null');
if (raw && typeof raw.x === 'number' && typeof raw.y === 'number') return raw;
} catch (e) {}
return null;
}
function applyReelPos() {
const deck = document.getElementById('reelDeck');
if (!deck) return;
const pos = reelSavedPos();
if (pos) {
deck.classList.add('pinned');
deck.style.position = 'absolute';
deck.style.right = 'auto';
deck.style.left = Math.max(0, Math.round(pos.x)) + 'px';
deck.style.top = Math.max(0, Math.round(pos.y)) + 'px';
deck.title = 'Нажми, чтобы плеер снова ездил с тобой';
} else {
deck.classList.remove('pinned', 'dragging');
deck.style.position = '';
deck.style.left = '';
deck.style.top = '';
deck.style.right = '';
deck.title = 'Перетащи плеер в любое место — он там останется';
}
}
function redockReel() {
try { localStorage.removeItem('yw_reel_pos'); } catch (e) {}
applyReelPos();
}
function initReelDrag() {
const deck = document.getElementById('reelDeck');
if (!deck || typeof deck.addEventListener !== 'function') return;
applyReelPos();
deck.addEventListener('pointerdown', (ev) => {
// по кнопкам и бобинам — обычный клик, не перетаскивание
let node = ev.target;
while (node && node !== deck) {
const tg = node.tagName ? String(node.tagName).toLowerCase() : '';
if (tg === 'button' || (tg === 'div' && node.classList && node.classList.contains('reel'))) return;
node = node.parentNode;
}
if (typeof ev.button === 'number' && ev.button !== 0) return;
const r = deck.getBoundingClientRect ? deck.getBoundingClientRect() : { left: 0, top: 0 };
reelDrag = { dx: ev.clientX - r.left, dy: ev.clientY - r.top, startX: ev.clientX, startY: ev.clientY, moved: false };
if (deck.setPointerCapture && ev.pointerId !== undefined) { try { deck.setPointerCapture(ev.pointerId); } catch (e) {} }
});
deck.addEventListener('pointermove', (ev) => {
if (!reelDrag) return;
const dist = Math.abs(ev.clientX - reelDrag.startX) + Math.abs(ev.clientY - reelDrag.startY);
if (!reelDrag.moved && dist < 5) return;
reelDrag.moved = true;
deck.classList.add('dragging');
deck.classList.remove('pinned');
deck.style.position = 'fixed';
deck.style.right = 'auto';
const vw = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1024;
const vh = typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : 768;
deck.style.left = Math.max(0, Math.min(vw - 60, ev.clientX - reelDrag.dx)) + 'px';
deck.style.top = Math.max(0, Math.min(vh - 40, ev.clientY - reelDrag.dy)) + 'px';
});
const endDrag = () => {
if (!reelDrag) return;
const moved = reelDrag.moved;
reelDrag = null;
deck.classList.remove('dragging');
if (moved) {
const r = deck.getBoundingClientRect ? deck.getBoundingClientRect() : { left: 0, top: 0 };
const sx = typeof window !== 'undefined' && window.scrollX ? window.scrollX : 0;
const sy = typeof window !== 'undefined' && window.scrollY ? window.scrollY : 0;
const x = Math.round(r.left + sx), y = Math.round(r.top + sy);
deck.classList.add('pinned');
deck.style.position = 'absolute';
deck.style.right = 'auto';
deck.style.left = x + 'px';
deck.style.top = y + 'px';
try { localStorage.setItem('yw_reel_pos', JSON.stringify({ x, y })); } catch (e) {}
deck.title = 'Нажми, чтобы плеер снова ездил с тобой';
} else if (deck.classList.contains('pinned')) {
redockReel();                                    // клик по закреплённому плееру — вернуть «к себе»
}
};
deck.addEventListener('pointerup', endDrag);
deck.addEventListener('pointercancel', endDrag);
}
audioEl.addEventListener('timeupdate', () => {
const m = String(Math.floor(audioEl.currentTime / 60)).padStart(2, '0');
const s = String(Math.floor(audioEl.currentTime % 60)).padStart(2, '0');
document.getElementById('tapeTimer').textContent = m + ':' + s;
const dur = audioEl.duration || 0;
updateReelTape(dur > 0 ? audioEl.currentTime / dur : 0);
});
audioEl.addEventListener('ended', () => {
isPlaying = false;
updateDeckUI();
const status = document.getElementById('bbStatus');
status.textContent = 'КОНЕЦ ' + TAPES[currentSide].side + ' — НАЖМИ «ПЕРЕВЕРНУТЬ (A/B)»';
status.classList.add('warn');
});
/* ==== Корзина: лимиты и чистка (защита от «миллиона товаров») ==== */
const CART_LIMITS = { maxPositions: 20, maxQtyPerItem: 10, maxTotalQty: 40, cooldownMs: 400 };
const CART_SIZES = ['S', 'M', 'L', 'XL', '2XL'];
let cartLastAt = 0;
let cartAlertTimer = null;
function cartItemQty(it) {
return Math.min(CART_LIMITS.maxQtyPerItem, Math.max(1, Math.floor(Number(it && it.qty) || 1)));
}
function cartPrice(title, fallback) {
const p = PRODUCTS.find(x => x.title === title);
if (p) return p.price;                      // цена — только из каталога, а не из localStorage
const n = Number(fallback);
return isFinite(n) && n > 0 ? Math.round(n) : 0;
}
function cleanCart(list) {
if (!Array.isArray(list)) return [];
const out = [];
list.forEach(it => {
if (!it || typeof it !== 'object') return;
const title = String(it.title || '').slice(0, 80);
if (!title) return;
const size = CART_SIZES.indexOf(String(it.size)) !== -1 ? String(it.size) : 'S';
const qty = cartItemQty(it);
const price = cartPrice(title, it.price);
const same = out.find(x => x.title === title && x.size === size);
if (same) same.qty = Math.min(CART_LIMITS.maxQtyPerItem, same.qty + qty);
else if (out.length < CART_LIMITS.maxPositions) out.push({ title, price, size, qty });
});
let left = CART_LIMITS.maxTotalQty;         // общий лимит штук
const capped = [];
for (const it of out) {
if (left <= 0) break;
it.qty = Math.min(it.qty, left);
left -= it.qty;
capped.push(it);
}
return capped;
}
function loadCart() {
let raw = [];
try { raw = JSON.parse(localStorage.getItem('yw_cart') || '[]'); } catch (e) { raw = []; }
return cleanCart(raw);
}
function saveCart() {
try { localStorage.setItem('yw_cart', JSON.stringify(cart)); } catch (e) {}
}
function cartTotalQty() { return cart.reduce((a, i) => a + (i.qty || 1), 0); }
function cartAlert(msg) {
const fb = document.getElementById('copyFeedback');
if (!fb) return;
fb.textContent = msg;
clearTimeout(cartAlertTimer);
cartAlertTimer = setTimeout(() => { if (fb.textContent === msg) fb.textContent = ''; }, 3500);
}
let cart = loadCart();
let selectedProduct = null;
let selectedSize = 'S';
function renderProducts(filter = 'all') {
const grid = document.getElementById('productsGrid');
grid.innerHTML = '';
const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.status === filter);
list.forEach(p => {
const card = el('div', 'card');
const imgWrap = el('div', 'card-img');
const badge = el('span', 'stock-tag ' + p.status, p.statusText);
const img = el('img');
img.src = p.img;
img.alt = p.title;
img.loading = 'lazy';
img.decoding = 'async';
imgWrap.append(badge, img);

// Набор фото товара: лайтбокс листает все 9 фото внутри одного товара
const photoList = (p.gallery || [p.img]).map(x => ({ src: x, caption: p.title }));
// клик по главному фото (на тач-устройствах hover-галереи нет) — открыть все фото товара
img.style.cursor = 'zoom-in';
img.onclick = () => openPhoto(p.img, p.title, photoList);

// Галерея 8-9 фото при наведении
const galleryWrap = el('div', 'card-gallery');
p.gallery.forEach((src, i) => {
const gImg = el('img');
gImg.src = src;
gImg.alt = p.title + ' ' + (i + 1);
gImg.loading = 'lazy';
gImg.decoding = 'async';
gImg.onclick = () => openPhoto(src, p.title, photoList);
galleryWrap.appendChild(gImg);
});
imgWrap.appendChild(galleryWrap);

const body = el('div', 'card-body');
const title = el('div', 'card-title', p.title);
const meta = el('div', 'card-meta', p.meta);
const priceBox = el('div', 'card-price');
if (p.price > 0) {
priceBox.appendChild(el('span', '', p.price.toLocaleString('ru-RU') + ' ₽'));
if (p.oldPrice) {
priceBox.appendChild(el('span', 'old-price', p.oldPrice.toLocaleString('ru-RU') + ' ₽'));
}
} else {
priceBox.appendChild(el('span', '', 'Под заказ (уточнить)'));
}
const btn = el('button', 'card-btn', p.price > 0 ? 'Выбрать размер' : 'Оформить предзаказ');
btn.onclick = () => openProductModal(p.id);
body.append(title, meta, priceBox, btn);
card.append(imgWrap, body);
grid.appendChild(card);
});
}
function filterProducts(type, btn) {
document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
btn.classList.add('active');
renderProducts(type);
}
function openProductModal(id) {
selectedProduct = PRODUCTS.find(p => p.id === id);
selectedSize = 'S';
document.getElementById('pmStatus').textContent = selectedProduct.statusText.toUpperCase();
document.getElementById('pmTitle').textContent = selectedProduct.title;
document.getElementById('pmPrice').textContent = selectedProduct.price > 0
? selectedProduct.price.toLocaleString('ru-RU') + ' ₽'
: 'Под заказ (цена уточняется в @youwear)';
document.getElementById('pmDesc').textContent = selectedProduct.desc;
const pmGal = document.getElementById('pmGallery');
if (pmGal) {
pmGal.innerHTML = '';
(selectedProduct.gallery || [selectedProduct.img]).forEach((src, i) => {
const im = el('img');
im.src = src;
im.alt = selectedProduct.title + ' — фото ' + (i + 1);
im.loading = 'lazy';
im.decoding = 'async';
im.onclick = () => openPhoto(src, selectedProduct.title, (selectedProduct.gallery || [selectedProduct.img]).map(x => ({ src: x, caption: selectedProduct.title })));
pmGal.appendChild(im);
});
}
document.querySelectorAll('.size-pill').forEach((node, i) => node.classList.toggle('active', i === 0));
openModal('productModal');
}
function selectSizePill(btn, size) {
selectedSize = size;
document.querySelectorAll('.size-pill').forEach(b => b.classList.remove('active'));
btn.classList.add('active');
}
function confirmAddToCart() {
if (!selectedProduct) return;
const now = Date.now();
if (now - cartLastAt < CART_LIMITS.cooldownMs) return;      // защита от «залипания» кнопки
const size = CART_SIZES.indexOf(selectedSize) !== -1 ? selectedSize : 'S';
const exist = cart.find(i => i.title === selectedProduct.title && i.size === size);
if (exist) {
if ((exist.qty || 1) >= CART_LIMITS.maxQtyPerItem) {
cartReject('Одного размера — максимум ' + CART_LIMITS.maxQtyPerItem + ' шт. Для опта пиши в @youwear.');
return;
}
if (cartTotalQty() >= CART_LIMITS.maxTotalQty) {
cartReject('В корзине уже максимум ' + CART_LIMITS.maxTotalQty + ' шт. Оформи заказ или почисти корзину.');
return;
}
exist.qty = (exist.qty || 1) + 1;
} else {
if (cart.length >= CART_LIMITS.maxPositions) {
cartReject('Корзина заполнена: не больше ' + CART_LIMITS.maxPositions + ' позиций.');
return;
}
if (cartTotalQty() >= CART_LIMITS.maxTotalQty) {
cartReject('В корзине уже максимум ' + CART_LIMITS.maxTotalQty + ' шт. Оформи заказ или почисти корзину.');
return;
}
cart.push({ title: selectedProduct.title, price: selectedProduct.price, size, qty: 1 });
}
cartLastAt = now;
saveCart();
updateCartCount();
closeModal('productModal');
openCart();
}
function cartReject(msg) {
closeModal('productModal');
openCart();
cartAlert(msg);
}
function updateCartCount() {
document.getElementById('cartCount').textContent = cartTotalQty();
}
function openCart() {
const box = document.getElementById('cartItems');
box.innerHTML = '';
if (!cart.length) {
const empty = el('div', '', 'Корзина пока пуста.');
empty.style.cssText = 'color:var(--muted);font-size:13px;padding:12px 0;';
box.appendChild(empty);
document.getElementById('cartTotal').textContent = 'Итого: 0 ₽';
} else {
let sum = 0;
cart.forEach((item, idx) => {
const q = item.qty || 1;
sum += item.price * q;
const row = el('div', 'cart-row');
const left = el('div');
const strong = el('strong', '', item.title);
const sub = el('div', '', 'Размер: ' + item.size + (q > 1 ? ' · ' + q + ' шт.' : ''));
sub.style.cssText = 'color:var(--muted);font-family:var(--mono);font-size:11px;';
left.append(strong, sub);
const right = el('div');
right.style.cssText = 'display:flex;align-items:center;gap:10px;';
const pSpan = el('span', '', item.price > 0 ? (item.price * q).toLocaleString('ru-RU') + ' ₽' : 'Под заказ');
pSpan.style.fontFamily = 'var(--mono)';
const delBtn = el('button', '', '✕');
delBtn.style.cssText = 'background:none;border:none;color:var(--accent);cursor:pointer;font-size:16px;';
delBtn.onclick = () => removeCartItem(idx);
right.append(pSpan, delBtn);
row.append(left, right);
box.appendChild(row);
});
document.getElementById('cartTotal').textContent = 'Итого: ' + sum.toLocaleString('ru-RU') + ' ₽';
}
document.getElementById('copyFeedback').textContent = '';
openModal('cartModal');
}
function removeCartItem(idx) {
if (idx < 0 || idx >= cart.length) return;
cart.splice(idx, 1);
saveCart();
updateCartCount();
openCart();
}
/* Копирование в буфер: Clipboard API, а если он недоступен (http, старый браузер) — fallback через textarea */
function fallbackCopy(text) {
try {
const ta = document.createElement('textarea');
ta.value = text;
ta.setAttribute('readonly', '');
ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
document.body.appendChild(ta);
ta.select();
let ok = false;
if (typeof document.execCommand === 'function') ok = document.execCommand('copy');
document.body.removeChild(ta);
return !!ok;
} catch (e) { return false; }
}
function copyText(text) {
if (navigator.clipboard && window.isSecureContext) {
return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
}
return Promise.resolve(fallbackCopy(text));
}
function copyAndGoTg() {
if (!cart.length) return;
const lines = cart.map((i, n) => {
const q = i.qty || 1;
const pText = i.price > 0 ? (i.price * q).toLocaleString('ru-RU') + ' ₽' : 'Под заказ';
return (n + 1) + '. ' + i.title + ' (Размер: ' + i.size + ')' + (q > 1 ? ' × ' + q : '') + ' — ' + pText;
});
const total = cart.reduce((a, b) => a + b.price * (b.qty || 1), 0);
const text = 'Салам, YOU WEAR! Хочу оформить заказ с underground11.ru:\n\n' + lines.join('\n') + '\n\nИтого: ' + total + ' ₽';
copyText(text).then(ok => {
document.getElementById('copyFeedback').textContent = ok
? 'Текст заказа скопирован! Переходим в Telegram...'
: 'Автокопирование не сработало — текст заказа уже в корзине, скопируй вручную. Открываем Telegram...';
setTimeout(() => window.open('https://t.me/youwear', '_blank', 'noopener'), 600);
});
}
function openSizeGuide() { openModal('sizeModal'); }
/* Модалки: в разметке оверлеи имеют id "...Overlay", а вызовы идут по короткому id ("productModal").
   modalEl() понимает оба варианта, чтобы открытие/закрытие не ломалось. */
function modalEl(id) {
return document.getElementById(id) || document.getElementById(id + 'Overlay');
}
function openModal(id) {
const node = modalEl(id);
if (node) node.classList.add('open');
}
function closeModal(id) {
const node = modalEl(id);
if (node) node.classList.remove('open');
}
const SIZE_ROW = ['S', 'M', 'L', 'XL', '2XL'];
function syncSizeInput(key, clamp) {
const isH = key === 'h';
const range = document.getElementById(isH ? 'heightRange' : 'weightRange');
const num = document.getElementById(isH ? 'heightNum' : 'weightNum');
if (!range || !num) return;
const min = isH ? 150 : 45;
const max = isH ? 205 : 130;
let v = Math.round(+num.value);
if (!isFinite(v) || num.value === '') {
if (!clamp) return;
v = +range.value || (isH ? 178 : 72);
num.value = v;
range.value = v;
calcSize();
return;
}
if (clamp) {
if (v < min) v = min;
if (v > max) v = max;
num.value = v;
}
if (v >= min && v <= max) range.value = v;
calcSize();
}
function toggleProParams() {
const box = document.getElementById('proParams');
const sw = document.getElementById('proToggle');
if (!box || !sw) return;
box.style.display = sw.checked ? 'grid' : 'none';
calcSize();
}
function calcSize() {
const hr = document.getElementById('heightRange');
const wr = document.getElementById('weightRange');
const h = +hr.value || 178;
const w = +wr.value || 72;
const hVal = document.getElementById('heightVal');
const wVal = document.getElementById('weightVal');
if (hVal) hVal.textContent = h + ' см';
if (wVal) wVal.textContent = w + ' кг';
const hNum = document.getElementById('heightNum');
const wNum = document.getElementById('weightNum');
if (hNum && document.activeElement !== hNum) hNum.value = h;
if (wNum && document.activeElement !== wNum) wNum.value = w;
let idx = 2;
if (h <= 170 && w <= 65) idx = 0;
else if (h <= 178 && w <= 75) idx = 1;
else if (h <= 185 && w <= 88) idx = 2;
else if (h <= 192 && w <= 102) idx = 3;
else idx = 4;
const pro = document.getElementById('proToggle');
if (pro && pro.checked) {
const chest = +document.getElementById('chestNum').value || 0;
const waist = +document.getElementById('waistNum').value || 0;
const hips = +document.getElementById('hipsNum').value || 0;
const pick = (v, t) => v <= 0 ? 0 : (v <= t[0] ? 0 : v <= t[1] ? 1 : v <= t[2] ? 2 : v <= t[3] ? 3 : 4);
idx = Math.max(idx,
pick(chest, [92, 100, 108, 116]),
pick(waist, [74, 82, 90, 98]),
pick(hips, [92, 100, 108, 116]));
}
document.getElementById('recSizeText').textContent = SIZE_ROW[Math.min(idx, 4)];
}
function renderLookbook() {
const grid = document.getElementById('lookbookGrid');
grid.innerHTML = '';
LOOKBOOK.forEach(l => {
const card = el('div', 'look-item');
card.onclick = () => openPhoto(l.img, l.tag + ' — ' + l.item, LOOKBOOK.map(x => ({ src: x.img, caption: x.tag + ' — ' + x.item })));
const img = el('img');
img.src = l.img;
img.alt = l.tag;
img.loading = 'lazy';
img.decoding = 'async';
const tagBar = el('div', 'look-tag');
const s1 = el('span', '', l.tag);
const s2 = el('span', '', l.item);
s2.style.color = 'var(--accent)';
tagBar.append(s1, s2);
card.append(img, tagBar);
grid.appendChild(card);
});
}
function renderEvents() {
const grid = document.getElementById('eventsGrid');
if (!grid) return;
grid.innerHTML = '';
EVENTS.forEach(ev => {
const card = el('div', 'event-item');
card.onclick = () => openPhoto(ev.img, ev.title + (ev.date ? ' — ' + ev.date : ''), EVENTS.map(x => ({ src: x.img, caption: x.title })));
const img = el('img');
img.src = ev.img;
img.alt = ev.title;
img.loading = 'lazy';
img.decoding = 'async';
const body = el('div', 'event-body');
body.append(el('div', 'event-title', ev.title), el('div', 'event-date', ev.date), el('p', 'event-desc', ev.desc));
card.append(img, body);
grid.appendChild(card);
});
}
let photoSet = [];
let photoIndex = -1;
function showPhotoAt(i) {
if (!photoSet.length) return;
const n = photoSet.length;
photoIndex = ((i % n) + n) % n;
const it = photoSet[photoIndex];
const src = typeof it === 'string' ? it : it.src;
const cap = (typeof it === 'string' ? '' : (it.caption || ''));
const lb = document.getElementById('lightboxImg');
if (lb) { lb.src = src; lb.alt = cap || 'Архив YOU WEAR'; }
const capEl = document.getElementById('lightboxCaption');
if (capEl) capEl.textContent = cap + (n > 1 ? '  ·  ' + (photoIndex + 1) + ' / ' + n : '');
const multi = n > 1;
const prev = document.getElementById('lightboxPrev');
const next = document.getElementById('lightboxNext');
if (prev) prev.style.display = multi ? 'flex' : 'none';
if (next) next.style.display = multi ? 'flex' : 'none';
}
function stepPhoto(delta) {
if (photoSet.length < 2) return;
showPhotoAt(photoIndex + delta);
}
function openPhoto(src, caption, list) {
if (Array.isArray(list) && list.length) {
photoSet = list.slice();
const idx = photoSet.findIndex(x => (typeof x === 'string' ? x : x.src) === src);
photoIndex = idx >= 0 ? idx : 0;
} else {
photoSet = [{ src: src, caption: caption || '' }];
photoIndex = 0;
}
showPhotoAt(photoIndex);
openModal('photoModal');
}
const BASE_TAGS = [
{ text: '♠ Здесь был Гио Пика', style: 'style-marker' },
{ text: 'КОМИКРАЙМ', style: 'style-stencil' },
{ text: 'DRZ PRODUCTION', style: 'style-chrome' },
{ text: '☮ Underground Rap Clan', style: 'style-vhs' },
{ text: 'СОВЧЕ', style: 'style-neon' },
{ text: 'KAPILANA', style: 'style-sticker' },
{ text: '11 REGION // SYKTYVKAR', style: 'style-wire' },
{ text: 'БЕЗ ЦЕНЗУРЫ', style: 'style-spray' },
{ text: 'УЛИЦА 11', style: 'style-xerox' }
];
/* ==== Стена: лимиты и защита от спама/поломки ==== */
const WALL_LIMITS = { textMax: 32, nickMax: 16, total: 36, savedMax: 24, guestMax: 12, cooldownMs: 4000 };
function cleanWallStyle(s) {
return WALL_STYLES.indexOf(s) !== -1 ? s : 'style-marker';
}
function cleanWallText(s) {
return String(s === null || s === undefined ? '' : s).replace(/\s+/g, ' ').trim().slice(0, WALL_LIMITS.textMax);
}
function loadSavedTags() {
let list = [];
try { list = JSON.parse(localStorage.getItem('yw_wall_tags') || '[]'); } catch (e) { list = []; }
if (!Array.isArray(list)) list = [];
return list
.filter(t => t && typeof t === 'object' && cleanWallText(t.text))
.map(t => ({ text: cleanWallText(t.text), style: cleanWallStyle(t.style) }))
.slice(-WALL_LIMITS.savedMax);
}
let wallUser = cleanWallText(localStorage.getItem('yw_wall_user') || '').slice(0, WALL_LIMITS.nickMax);
let savedTags = loadSavedTags();
let guestTags = [];
let wallLastAt = 0;
let wallAlertTimer = null;
function wallHintBase() {
return wallUser ? 'Режим резидента: твои теги и рисунки сохраняются на стене.' : 'Стена только для зарегистрированных: войди, чтобы рисовать и писать.';
}
function wallAlert(msg) {
const hint = document.getElementById('wallModeHint');
if (!hint) return;
hint.textContent = msg;
clearTimeout(wallAlertTimer);
wallAlertTimer = setTimeout(() => { hint.textContent = wallHintBase(); }, 3000);
}
function wallTotal() { return BASE_TAGS.length + savedTags.length + guestTags.length; }
/* Стили стены (должны совпадать с <option> в #wallStyle и CSS-классами .style-*) */
const WALL_STYLES = [
'style-marker', 'style-spray', 'style-stencil', 'style-xerox', 'style-chrome',
'style-vhs', 'style-wire', 'style-sticker', 'style-neon'
];
/* У каких стилей бывают подтёки краски — значение = максимум капель */
const DRIP_STYLES = { 'style-spray': 3 };
function randomWallStyle() {
return WALL_STYLES[Math.floor(Math.random() * WALL_STYLES.length)];
}
function addDrips(node, style) {
const max = DRIP_STYLES[style] || 0;
if (!max) return;
const count = 1 + Math.floor(Math.random() * max);
for (let i = 0; i < count; i++) {
const d = el('i', 'drip');
d.style.left = (6 + Math.random() * 84).toFixed(1) + '%';
d.style.height = (10 + Math.random() * 26).toFixed(0) + 'px';
d.style.animationDuration = (1.6 + Math.random() * 1.4).toFixed(2) + 's';
node.appendChild(d);
}
}
function renderWall() {
const canvas = document.getElementById('wallTags');
if (!canvas) return;
canvas.innerHTML = '';
const all = [...BASE_TAGS, ...savedTags, ...guestTags].slice(0, WALL_LIMITS.total);
all.forEach(t => {
const st = cleanWallStyle(t.style);
const node = el('div', 'tag-item ' + st, cleanWallText(t.text));
addDrips(node, st);
canvas.appendChild(node);
});
updateWallAuthUI();
renderStickers();
}
function addWallTag() {
if (!wallUser) { wallAlert('Стена только для зарегистрированных: нажми «Войти», чтобы писать и рисовать.'); return; }
const inp = document.getElementById('wallInput');
let style = document.getElementById('wallStyle').value;
const val = cleanWallText(inp.value);
if (!val) return;
const now = Date.now();
if (now - wallLastAt < WALL_LIMITS.cooldownMs) { wallAlert('Слишком быстро — подожди пару секунд.'); return; }
if (wallTotal() >= WALL_LIMITS.total) { wallAlert('Стена переполнена: максимум ' + WALL_LIMITS.total + ' тегов.'); return; }
if (style === 'random' || WALL_STYLES.indexOf(style) === -1) style = randomWallStyle();
if (savedTags.length >= WALL_LIMITS.savedMax) { wallAlert('Лимит твоих тегов: ' + WALL_LIMITS.savedMax + '. Дальше — только после чистки сохранённых.'); return; }
const room = Math.max(8, WALL_LIMITS.textMax - wallUser.length - 3);
savedTags.push({ text: val.slice(0, room) + ' [' + wallUser + ']', style });
try { localStorage.setItem('yw_wall_tags', JSON.stringify(savedTags)); }
catch (e) { wallAlert('Не удалось сохранить тег: память браузера переполнена.'); }
wallLastAt = now;
inp.value = '';
renderWall();
}
function toggleWallAuth() {
const box = document.getElementById('wallAuthBox');
if (wallUser) {
wallUser = '';
wallEmail = '';
wallConfirmed = false;
wallPendingCode = '';
try {
localStorage.removeItem('yw_wall_user');
localStorage.removeItem('yw_wall_email');
localStorage.removeItem('yw_wall_confirm');
} catch (e) {}
if (box) box.style.display = 'none';
} else if (box) {
box.style.display = 'grid';
const nick = document.getElementById('wallNick');
if (nick && typeof nick.focus === 'function') nick.focus();
}
renderWall();
}
function updateWallAuthUI() {
const btn = document.getElementById('wallAuthBtn');
const hint = document.getElementById('wallModeHint');
const badge = document.getElementById('wallUserBadge');
if (!btn) return;
if (wallUser) {
btn.textContent = 'Выйти';
if (hint) hint.textContent = canUploadSticker()
? 'Резидент: почта подтверждена, рассылка включена — можно загружать свои картинки и гифки.'
: 'Резидент: рисуешь и пишешь на стене. Свои картинки — после подтверждения почты и согласия на рассылку.';
if (badge) badge.textContent = 'АВТОРИЗОВАН: ' + wallUser + (wallConfirmed ? ' · ПОЧТА ПОДТВЕРЖДЕНА' : ' · ПОЧТА НЕ ПОДТВЕРЖДЕНА');
} else {
btn.textContent = 'Войти';
if (hint) hint.textContent = 'Стена только для зарегистрированных: войди, чтобы рисовать и писать.';
if (badge) badge.textContent = '';
}
}
/* ==== Стена: регистрация с подтверждением почты + загрузка своих картинок/гифок ==== */
const UPLOAD_LIMITS = { maxBytes: 300 * 1024, maxCount: 3, maxSide: 640 };
let wallEmail = '';
let wallConfirmed = false;
let wallMailing = false;
let wallPendingCode = '';
let wallStickers = [];
try { wallEmail = String(localStorage.getItem('yw_wall_email') || '').slice(0, 80); } catch (e) {}
try { wallConfirmed = localStorage.getItem('yw_wall_confirm') === '1'; } catch (e) {}
try { wallMailing = localStorage.getItem('yw_wall_mailing') === '1'; } catch (e) {}
try {
const rawSt = JSON.parse(localStorage.getItem('yw_wall_stickers') || '[]');
wallStickers = Array.isArray(rawSt)
? rawSt.filter(s => s && typeof s.src === 'string' && s.src.indexOf('data:image/') === 0).slice(-UPLOAD_LIMITS.maxCount)
: [];
} catch (e) { wallStickers = []; }
/* примеры-стикеры на стене: ч/б анимированные эмодзи Noto (Google, fonts.gstatic.com/s/e/notoemoji) */
const BASE_STICKERS = [
{ src: 'media/wall/owl.gif', x: 70, y: 10, w: 110 },
{ src: 'media/wall/spade.gif', x: 12, y: 58, w: 84 }
];
function saveWallAuth() {
try {
localStorage.setItem('yw_wall_email', wallEmail);
localStorage.setItem('yw_wall_confirm', wallConfirmed ? '1' : '0');
localStorage.setItem('yw_wall_mailing', wallMailing ? '1' : '0');
} catch (e) {}
}
function wallAuthMsg(text, kind) {
const node = document.getElementById('wallAuthMsg');
if (!node) return;
node.textContent = text || '';
node.className = 'code-msg' + (kind ? ' ' + kind : '');
}
function wallRegister() {
const nickInp = document.getElementById('wallNick');
const emailInp = document.getElementById('wallEmail');
const mailInp = document.getElementById('wallMailing');
const nick = cleanWallText(nickInp ? nickInp.value : '').slice(0, WALL_LIMITS.nickMax);
const email = String(emailInp ? emailInp.value : '').trim().toLowerCase().slice(0, 80);
if (!nick) { wallAuthMsg('Введи ник или @telegram.', 'bad'); return; }
if (!/^[^@\s]+@[^@\s]+\.[a-zа-я]{2,}$/i.test(email)) { wallAuthMsg('Нужен корректный email.', 'bad'); return; }
wallUser = nick;
wallEmail = email;
wallMailing = !!(mailInp && mailInp.checked);
wallConfirmed = false;
wallPendingCode = String(Math.floor(1000 + Math.random() * 9000));
saveWallAuth();
try { localStorage.setItem('yw_wall_user', wallUser); } catch (e) {}
const row = document.getElementById('wallCodeRow');
if (row) row.style.display = 'flex';
wallAuthMsg('Код отправлен на ' + email + '. Демо-режим (без сервера): код ' + wallPendingCode + '.', 'ok');
renderWall();
}
function wallConfirmCode() {
const inp = document.getElementById('wallCode');
const code = String(inp ? inp.value : '').trim();
if (!wallUser) { wallAuthMsg('Сначала зарегистрируйся.', 'bad'); return; }
if (!wallPendingCode) { wallAuthMsg('Код не запрашивался — нажми «Зарегистрироваться».', 'bad'); return; }
if (code !== wallPendingCode) { wallAuthMsg('Неверный код из письма.', 'bad'); return; }
wallConfirmed = true;
wallPendingCode = '';
saveWallAuth();
wallAuthMsg('Почта подтверждена.' + (wallMailing ? ' Рассылка включена — можно загружать свои картинки и гифки.' : ' Чтобы загружать картинки, отметь согласие на рассылку.'), 'ok');
renderWall();
}
function canUploadSticker() {
return !!(wallUser && wallConfirmed && wallMailing);
}
function uploadMsg(text, kind) {
const node = document.getElementById('wallUploadMsg');
if (!node) return;
node.textContent = text || '';
node.className = 'code-msg' + (kind ? ' ' + kind : '');
}
function sniffImageType(bytes) {
if (!bytes || bytes.length < 4) return '';
if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) return 'image/png';
if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38) return 'image/gif';
if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) return 'image/jpeg';
return '';
}
function renderStickers() {
const layer = document.getElementById('wallStickers');
if (!layer) return;
layer.innerHTML = '';
const all = [...BASE_STICKERS, ...wallStickers];
all.forEach(s => {
const img = el('img', 'wall-sticker');
img.src = s.src;
img.alt = 'Стикер на стене';
img.loading = 'lazy';
img.decoding = 'async';
img.style.left = s.x + '%';
img.style.top = s.y + '%';
img.style.width = (s.w || 80) + 'px';
layer.appendChild(img);
});
}
function handleWallUpload(input) {
if (!canUploadSticker()) {
uploadMsg('Загрузка картинок — только после подтверждения почты и согласия на рассылку.', 'bad');
if (input) input.value = '';
return;
}
const file = input && input.files && input.files[0];
if (!file) return;
if (file.size > UPLOAD_LIMITS.maxBytes) { uploadMsg('Файл больше 300 КБ — уменьши картинку.', 'bad'); input.value = ''; return; }
if (wallStickers.length >= UPLOAD_LIMITS.maxCount) { uploadMsg('Лимит: не больше ' + UPLOAD_LIMITS.maxCount + ' своих картинок.', 'bad'); input.value = ''; return; }
if (typeof FileReader === 'undefined') { uploadMsg('Браузер не поддерживает загрузку файлов.', 'bad'); return; }
const reader = new FileReader();
reader.onload = () => {
const dataUrl = String(reader.result || '');
const m = /^data:image\/(png|gif|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
if (!m) { uploadMsg('Только PNG, GIF или JPEG (SVG и скрипты запрещены).', 'bad'); input.value = ''; return; }
let head = '';
try { head = atob(m[2].slice(0, 12)); } catch (e) { head = ''; }
const bytes = [];
for (let i = 0; i < head.length; i++) bytes.push(head.charCodeAt(i));
if (!sniffImageType(bytes)) { uploadMsg('Файл не похож на картинку.', 'bad'); input.value = ''; return; }
const img = new Image();
img.onload = () => {
if (img.width > UPLOAD_LIMITS.maxSide || img.height > UPLOAD_LIMITS.maxSide) {
uploadMsg('Картинка слишком большая (до ' + UPLOAD_LIMITS.maxSide + ' px по стороне).', 'bad');
input.value = '';
return;
}
wallStickers.push({
src: dataUrl,
x: 12 + Math.round(Math.random() * 70),
y: 10 + Math.round(Math.random() * 60),
w: Math.min(160, Math.max(64, img.width))
});
try { localStorage.setItem('yw_wall_stickers', JSON.stringify(wallStickers.slice(-UPLOAD_LIMITS.maxCount))); }
catch (e) { uploadMsg('Не удалось сохранить: память браузера переполнена.', 'bad'); }
uploadMsg('Картинка добавлена на стену.', 'ok');
input.value = '';
renderStickers();
};
img.onerror = () => { uploadMsg('Файл повреждён или это не картинка.', 'bad'); input.value = ''; };
img.src = dataUrl;
};
reader.onerror = () => uploadMsg('Не удалось прочитать файл.', 'bad');
reader.readAsDataURL(file);
}
/* ==== Стена: рисование баллоном/маркером (только после входа) ==== */
const PAINT_LIMITS = { strokes: 60, points: 260 };
let wallStrokes = [];
let brushColor = '#f4f4f6';
let brushSize = 16;
let painting = false;
let curStroke = null;
try {
const rawPaint = JSON.parse(localStorage.getItem('yw_wall_paint') || '[]');
wallStrokes = Array.isArray(rawPaint)
? rawPaint.filter(s => s && typeof s.c === 'string' && Array.isArray(s.p)).slice(-PAINT_LIMITS.strokes)
: [];
} catch (e) { wallStrokes = []; }
function savePaint() {
try { localStorage.setItem('yw_wall_paint', JSON.stringify(wallStrokes.slice(-PAINT_LIMITS.strokes))); } catch (e) {}
}
function paintCtx() {
const cv = document.getElementById('wallPaint');
if (!cv || typeof cv.getContext !== 'function') return null;
return cv.getContext('2d');
}
function drawStroke(ctx, s, w, h) {
const pts = s.p || [];
if (!pts.length) return;
const lw = Math.max(1, (s.w || 0.014) * w);
ctx.strokeStyle = s.c;
ctx.fillStyle = s.c;
ctx.lineWidth = lw;
ctx.lineCap = 'round';
ctx.lineJoin = 'round';
ctx.beginPath();
ctx.moveTo(pts[0][0] * w, pts[0][1] * h);
for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] * w, pts[i][1] * h);
if (pts.length === 1) { ctx.arc(pts[0][0] * w, pts[0][1] * h, lw / 2, 0, Math.PI * 2); ctx.fill(); }
ctx.stroke();
}
function renderPaint() {
const cv = document.getElementById('wallPaint');
const ctx = paintCtx();
if (!cv || !ctx) return;
ctx.clearRect(0, 0, cv.width, cv.height);
wallStrokes.forEach(s => drawStroke(ctx, s, cv.width, cv.height));
if (curStroke) drawStroke(ctx, curStroke, cv.width, cv.height);
}
function sizePaintCanvas() {
const cv = document.getElementById('wallPaint');
if (!cv || typeof cv.getContext !== 'function' || typeof cv.getBoundingClientRect !== 'function') return;
const r = cv.getBoundingClientRect();
const w = Math.max(320, Math.round(r.width || 1120));
const h = Math.max(220, Math.round(r.height || 420));
if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
renderPaint();
}
function paintPos(ev, cv) {
const r = cv.getBoundingClientRect();
const x = r.width ? (ev.clientX - r.left) / r.width : 0;
const y = r.height ? (ev.clientY - r.top) / r.height : 0;
return [Math.min(1, Math.max(0, Math.round(x * 1000) / 1000)), Math.min(1, Math.max(0, Math.round(y * 1000) / 1000))];
}
function setBrushColor(btn) {
const c = btn && btn.getAttribute ? btn.getAttribute('data-color') : '';
if (!c) return;
brushColor = c;
const all = document.querySelectorAll ? document.querySelectorAll('.swatch') : [];
for (let i = 0; i < all.length; i++) all[i].classList.remove('active');
if (btn.classList) btn.classList.add('active');
}
function setBrushSize(v) {
const n = +v;
if (isFinite(n)) brushSize = Math.min(46, Math.max(4, Math.round(n)));
}
function clearWallPaint() {
if (!wallUser) { wallAlert('Рисовать и стирать можно только после входа.'); return; }
wallStrokes = [];
savePaint();
renderPaint();
wallAlert('Твои рисунки со стены убраны.');
}
function initWallPaint() {
const cv = document.getElementById('wallPaint');
if (!cv || typeof cv.getContext !== 'function' || typeof cv.addEventListener !== 'function') return;
sizePaintCanvas();
if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('resize', sizePaintCanvas);
cv.addEventListener('pointerdown', (ev) => {
if (!wallUser) { wallAlert('Стена только для зарегистрированных: войди, чтобы рисовать.'); return; }
if (typeof ev.preventDefault === 'function') ev.preventDefault();
if (cv.setPointerCapture && ev.pointerId !== undefined) { try { cv.setPointerCapture(ev.pointerId); } catch (e) {} }
painting = true;
curStroke = { c: brushColor, w: Math.round(brushSize / 1120 * 1000) / 1000, p: [paintPos(ev, cv)] };
renderPaint();
});
cv.addEventListener('pointermove', (ev) => {
if (!painting || !curStroke) return;
if (curStroke.p.length >= PAINT_LIMITS.points) return;
const p = paintPos(ev, cv);
const last = curStroke.p[curStroke.p.length - 1];
if (Math.abs(p[0] - last[0]) + Math.abs(p[1] - last[1]) < 0.004) return;
curStroke.p.push(p);
renderPaint();
});
const finishStroke = () => {
if (!painting || !curStroke) return;
painting = false;
if (curStroke.p.length) {
wallStrokes.push(curStroke);
if (wallStrokes.length > PAINT_LIMITS.strokes) wallStrokes = wallStrokes.slice(-PAINT_LIMITS.strokes);
savePaint();
}
curStroke = null;
renderPaint();
};
cv.addEventListener('pointerup', finishStroke);
cv.addEventListener('pointercancel', finishStroke);
cv.addEventListener('pointerleave', finishStroke);
}
function toggleVHS() {
document.body.classList.toggle('vhs-mode');
document.getElementById('vhsToggle').classList.toggle('active');
}
function toggleXray() {
const html = document.documentElement;
const isX = html.getAttribute('data-theme') === 'xray';
if (isX) {
const prev = html.getAttribute('data-prev-theme');
if (prev) html.setAttribute('data-theme', prev);
else html.removeAttribute('data-theme');
html.removeAttribute('data-prev-theme');
} else {
const cur = html.getAttribute('data-theme');
if (cur) html.setAttribute('data-prev-theme', cur);
else html.removeAttribute('data-prev-theme');
html.setAttribute('data-theme', 'xray');
}
document.getElementById('xrayToggle').classList.toggle('active');
}
let activeTape = VHS_TAPES[0];
const vhsVideo = document.getElementById('vhsVideo');
function renderVhsLists() {
/* Список кассет рисуем в двух местах: в видаке (#vhsTapes) и в модалке плеера (#vhsTapesModal) */
const lists = [document.getElementById('vhsTapes'), document.getElementById('vhsTapesModal')].filter(Boolean);
lists.forEach(list => {
list.innerHTML = '';
const inDeck = list.id === 'vhsTapes';
VHS_TAPES.forEach(t => {
const isLoaded = !!(vhsTape && vhsTape.id === t.id);
const cls = 'tape-btn' + (t.id === activeTape.id ? ' active' : '') + (inDeck && isLoaded ? ' loaded' : '');
const b = el('button', cls, (inDeck && isLoaded ? '⏏ ' : '') + t.title);
b.onclick = () => {
if (inDeck) { insertVhsTape(t); return; }
selectVHSTape(t.id);
};
list.appendChild(b);
});
});
}
function openVHS() {
stopTape(true);
renderVhsLists();
loadVHSTape(activeTape);
openModal('vhsModal');
}
/* ==== Видеодвойка FUNAI: экран ТВ + видак ==== */
let tvOn = false;
let tvMode = 'video';
function tvSetOsd(text) {
const osd = document.getElementById('tvOsd');
if (osd) osd.textContent = text;
}
function tvLed(on) {
const led = document.getElementById('tvLed');
if (led) led.classList.toggle('on', !!on);
}
function tvShowVideo(src, osd) {
const screen = document.getElementById('tvScreen');
const video = document.getElementById('tvVideo');
if (!screen || !video) return;
tvOn = true;
tvMode = 'video';
screen.classList.remove('photo-mode', 'noise-mode');
screen.setAttribute('data-playing', 'true');
const st = document.getElementById('tvStatic');
if (st) st.classList.remove('active');
if (src) {
if (video.src !== src) video.src = src;
video.muted = soundMuted;
video.loop = false;
if (typeof video.play === 'function') { const p = video.play(); if (p && p.catch) p.catch(() => {}); }
}
tvSetOsd(osd || 'PLAY ▶');
tvLed(true);
}
function tvOff() {
const screen = document.getElementById('tvScreen');
const video = document.getElementById('tvVideo');
if (!screen) return;
tvOn = false;
screen.removeAttribute('data-playing');
screen.classList.remove('photo-mode', 'noise-mode');
if (video && typeof video.pause === 'function') video.pause();
const st = document.getElementById('tvStatic');
if (st) st.classList.remove('active');
tvSetOsd('FUNAI');
tvLed(false);
}
let vhsTape = null;
let secretUnlocked = false;
function vhsPlayBtnUI(on) {
const b = document.getElementById('vhsPlayBtn');
if (b) b.classList.toggle('active', !!on);
}
function vhsStatus(text) {
const st = document.getElementById('vhsStatus');
if (st) st.textContent = text;
}
function vhsTimerReset() {
const t = document.getElementById('vhsTimer');
if (t) t.textContent = '00:00';
}
function vhsCassetteUI(loaded) {
const cas = document.getElementById('vhsCassette');
if (cas) cas.classList.toggle('ejected', !loaded);
const badge = document.getElementById('vhsSideBadge');
if (badge) badge.textContent = (loaded && vhsTape) ? (vhsTape.short || ('КАССЕТА 0' + (vhsTape.id + 1))) : 'NO TAPE';
const label = document.getElementById('vhsCassetteLabel');
if (label) label.textContent = (loaded && vhsTape) ? (vhsTape.short || vhsTape.title) : 'VHS';
}
/* переключение канала: следующая видеокассета вставляется в видак */
function nextVhsTape() {
const cur = vhsTape ? vhsTape.id : (activeTape ? activeTape.id : 0);
const next = VHS_TAPES.find(t => t.id === (cur + 1) % VHS_TAPES.length) || VHS_TAPES[0];
insertVhsTape(next);
}
function tvShowStatic(osd) {
const screen = document.getElementById('tvScreen');
const video = document.getElementById('tvVideo');
const st = document.getElementById('tvStatic');
if (!screen) return;
if (video && typeof video.pause === 'function') video.pause();
tvOn = true;
tvMode = 'static';
screen.removeAttribute('data-playing');
screen.classList.remove('photo-mode');
screen.classList.add('noise-mode');
if (st) st.classList.add('active');
tvSetOsd(osd || 'НЕТ СИГНАЛА');
tvLed(true);
vhsPlayBtnUI(false);
vhsTimerReset();
}
function insertVhsTape(tape) {
if (!tape) return;
if (vhsTape && vhsTape.id === tape.id) { ejectVhsTape(); return; }
stopTape(true);
vhsPlayBtnUI(false);
vhsTape = tape;
activeTape = tape;
tvShowStatic('TAPE IN — НАЖМИ ▶ PLAY');
vhsCassetteUI(true);
vhsStatus('КАССЕТА ВСТАВЛЕНА: ' + tape.title.toUpperCase() + ' — ЖМИ ▶ PLAY');
renderVhsLists();
}
function ejectVhsTape() {
if (!vhsTape) return;
vhsTape = null;
vhsPlayBtnUI(false);
tvShowStatic('NO TAPE');
vhsCassetteUI(false);
vhsStatus('КАССЕТА НЕ ВСТАВЛЕНА — ЖМИ «КАНАЛ»');
renderVhsLists();
}
function playVhs() {
if (!vhsTape) { tvSetOsd('NO TAPE'); vhsStatus('КАССЕТА НЕ ВСТАВЛЕНА — ЖМИ «КАНАЛ»'); return; }
tvShowVideo(vhsTape.src, 'PLAY ▶ ' + vhsTape.title.toUpperCase());
vhsPlayBtnUI(true);
vhsStatus('ИГРАЕТ: ' + vhsTape.title.toUpperCase());
}
function stopVhs() {
tvShowStatic('STOP ■');
vhsStatus(vhsTape ? 'СТОП — ЖМИ ▶ PLAY' : 'КАССЕТА НЕ ВСТАВЛЕНА — ЖМИ «КАНАЛ»');
}
function playVhsOnTV(tape) {
if (!tape) return;
vhsTape = tape;
activeTape = tape;
renderVhsLists();
tvShowVideo(tape.src, 'PLAY ▶ ' + tape.title.toUpperCase());
}
function markActiveTapeBtn() {
const list = document.getElementById('vhsTapes');
if (!list || !list.children) return;
for (let i = 0; i < list.children.length; i++) {
list.children[i].classList.toggle('active', i === activeTape.id);
}
}
/* ==== Архив файлов: что крутить в видеодвойке (видео + фото архива) ==== */
function tvShowPhoto(src, osd) {
const screen = document.getElementById('tvScreen');
const video = document.getElementById('tvVideo');
const photo = document.getElementById('tvPhoto');
if (!screen || !photo) return;
if (video && typeof video.pause === 'function') video.pause();
tvOn = true;
tvMode = 'photo';
photo.src = src;
screen.classList.remove('noise-mode');
screen.classList.add('photo-mode');
screen.setAttribute('data-playing', 'false');
const st = document.getElementById('tvStatic');
if (st) st.classList.remove('active');
tvSetOsd(osd || 'АРХИВ');
tvLed(true);
vhsPlayBtnUI(false);
}
function buildFileList() {
const list = [];
VHS_TAPES.forEach(t => list.push({ kind: 'vhs', label: 'КАССЕТА ' + (t.short || t.title), tape: t }));
list.push({ kind: 'efir', label: 'ЭФИР · ТИЗЕР', src: 'media/video/teaser.mp4?v=2' });
LOOKBOOK.forEach(l => list.push({ kind: 'photo', label: 'АРХИВ ' + l.tag + ' — ' + l.item, src: l.img }));
if (secretUnlocked) EVENTS.forEach(e => list.push({ kind: 'photo', label: 'ДОП. АРХИВ // ' + e.title, src: e.img }));
return list;
}
let currentFileIndex = -1;
function renderFilesList() {
const box = document.getElementById('filesList');
if (!box) return;
box.innerHTML = '';
const items = buildFileList();
const addGroup = (title) => box.appendChild(el('div', 'file-group', title));
const addRow = (it) => {
const idx = items.indexOf(it);
const b = el('button', 'file-row' + (idx === currentFileIndex ? ' active' : ''));
b.append(el('span', '', it.label), el('span', 'file-kind', it.kind === 'photo' ? 'ФОТО' : 'ВИДЕО'));
b.onclick = () => openFileIndex(idx);
box.appendChild(b);
};
addGroup('ВИДЕО ДЛЯ ВИДАКА');
items.filter(i => i.kind !== 'photo').forEach(addRow);
addGroup('АРХИВ — ФОТО');
items.filter(i => i.kind === 'photo').forEach(addRow);
}
function openFileIndex(idx) {
const items = buildFileList();
if (!items.length) return;
const n = ((idx % items.length) + items.length) % items.length;
currentFileIndex = n;
openFileInTV(items[n]);
renderFilesList();
}
function stepFile(delta) {
if (currentFileIndex < 0) { openFileIndex(0); return; }
openFileIndex(currentFileIndex + delta);
}
function openFileInTV(it) {
if (!it) return;
const items = buildFileList();
const found = items.findIndex(x => x.kind === it.kind && x.label === it.label);
if (found >= 0) currentFileIndex = found;
const box = document.getElementById('filesBox');
if (box) box.open = false;                 // список сворачивается — строки не дрожат под курсором
const tv = document.getElementById('tv');
if (tv && typeof tv.scrollIntoView === 'function') tv.scrollIntoView({ behavior: 'smooth', block: 'start' });
const n = currentFileIndex >= 0 ? (currentFileIndex + 1) + '/' + items.length + ' · ' : '';
if (it.kind === 'vhs') { insertVhsTape(it.tape); playVhs(); }
else if (it.kind === 'efir') { tvPlayEfir(); }
else { tvShowPhoto(it.src, 'АРХИВ ' + n); }
if (n) vhsStatus('ФАЙЛ ' + n + ' — ЛИСТАЙ СТРЕЛКАМИ ← →');
}
function initFileKeys() {
if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') return;
document.addEventListener('keydown', (ev) => {
const t = ev.target && ev.target.tagName ? String(ev.target.tagName).toLowerCase() : '';
if (t === 'input' || t === 'textarea' || t === 'select') return;
// 1) открыт лайтбокс — стрелки листают фото внутри категории, Esc закрывает
const lb = document.getElementById('photoModalOverlay');
if (lb && typeof lb.classList.contains === 'function' && lb.classList.contains('open')) {
if (ev.key === 'ArrowRight') { if (typeof ev.preventDefault === 'function') ev.preventDefault(); stepPhoto(1); return; }
if (ev.key === 'ArrowLeft') { if (typeof ev.preventDefault === 'function') ev.preventDefault(); stepPhoto(-1); return; }
if (ev.key === 'Escape') { closeModal('photoModal'); return; }
return;
}
// 2) иначе — листание файлов в архиве видеодвойки
if (!secretUnlocked || currentFileIndex < 0) return;
if (ev.key === 'ArrowRight') { if (typeof ev.preventDefault === 'function') ev.preventDefault(); stepFile(1); }
else if (ev.key === 'ArrowLeft') { if (typeof ev.preventDefault === 'function') ev.preventDefault(); stepFile(-1); }
});
// свайп по фото на телефоне
const lbImg = document.getElementById('lightboxImg');
if (lbImg && typeof lbImg.addEventListener === 'function') {
let sx = 0, sy = 0;
lbImg.addEventListener('touchstart', (ev) => {
const p = ev.touches && ev.touches[0];
if (p) { sx = p.clientX; sy = p.clientY; }
});
lbImg.addEventListener('touchend', (ev) => {
const p = ev.changedTouches && ev.changedTouches[0];
if (!p) return;
const dx = p.clientX - sx, dy = p.clientY - sy;
if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) stepPhoto(dx < 0 ? 1 : -1);
});
}
}
function toggleTV() {
const screen = document.getElementById('tvScreen');
if (!screen) return;
if (tvOn) { tvOff(); return; }
if (vhsTape) { playVhs(); return; }
tvShowStatic('NO TAPE');
}
/* эфир (телеканал YOU WEAR), когда кассета не вставлена */
function tvPlayEfir() {
vhsPlayBtnUI(false);
tvShowVideo('media/video/teaser.mp4?v=2', 'ЭФИР // YOU WEAR');
const v = document.getElementById('tvVideo');
if (v) v.loop = true;
vhsTimerReset();
vhsStatus('ЭФИР — КАССЕТА НЕ ВСТАВЛЕНА');
}
/* ==== Звук: кнопка-граммофон (mute) ==== */
let soundMuted = false;
function applyMute() {
const btn = document.getElementById('muteBtn');
if (btn) btn.classList.toggle('muted', soundMuted);
if (audioEl) audioEl.muted = soundMuted;
const tv = document.getElementById('tvVideo');
if (tv) tv.muted = soundMuted;
const vv = document.getElementById('vhsVideo');
if (vv) vv.muted = soundMuted;
}
function toggleMute() {
soundMuted = !soundMuted;
applyMute();
}
/* ==== Служебный вход: код доступа ==== */
/* всё «доп» (видеодвойка, бобинник, архив файлов, мероприятия) видно только после кода */
const SECRET_IDS = ['tv', 'audio', 'files', 'reelDeck', 'events'];
function applySecretState() {
SECRET_IDS.forEach(id => {
const node = document.getElementById(id);
if (node) node.hidden = !secretUnlocked;
});
const evLink = document.getElementById('navEvents');
if (evLink) evLink.setAttribute('href', secretUnlocked ? '#events' : '#secret');
const btn = document.getElementById('secretOpenBtn');
if (btn) btn.style.display = secretUnlocked ? 'inline-block' : 'none';
renderFilesList();
}
function checkSecretCode() {
const inp = document.getElementById('secretCode');
const msg = document.getElementById('secretMsg');
if (!inp || !msg) return;
const v = String(inp.value || '').trim();
if (v === '11') {
secretUnlocked = true;
try { localStorage.setItem('yw_secret', '1'); } catch (e) {}
msg.textContent = 'Пароль введён верно — доступ разрешён: открыты видеодвойка, бобинник, архив файлов и доп. архив.';
msg.className = 'code-msg ok';
} else {
secretUnlocked = false;
try { localStorage.removeItem('yw_secret'); } catch (e) {}
msg.textContent = v ? 'Неверный пароль. Попробуй ещё раз.' : 'Введи код доступа.';
msg.className = 'code-msg bad';
}
applySecretState();
}
function initSecret() {
try {
if (localStorage.getItem('yw_secret') === '1') secretUnlocked = true;
} catch (e) {}
applySecretState();
}
function selectVHSTape(id) {
activeTape = VHS_TAPES.find(t => t.id === id);
document.querySelectorAll('.tape-btn').forEach((b, i) => b.classList.toggle('active', i === id));
markActiveTapeBtn();
loadVHSTape(activeTape);
}
function loadVHSTape(tape) {
document.getElementById('vhsOsd').textContent = 'PLAY ▶ ' + tape.title.toUpperCase();
vhsVideo.muted = soundMuted;
vhsVideo.src = tape.src;
vhsVideo.play().catch(() => {});
}
vhsVideo.addEventListener('timeupdate', () => {
if (activeTape.maxTime && vhsVideo.currentTime >= activeTape.maxTime) {
vhsVideo.pause();
vhsVideo.currentTime = 0;
document.getElementById('vhsOsd').textContent = 'STOP ■ END OF TAPE';
}
});
function closeVHS() {
vhsVideo.pause();
closeModal('vhsModal');
}
const tvVideoEl = document.getElementById('tvVideo');
if (tvVideoEl && typeof tvVideoEl.addEventListener === 'function') {
tvVideoEl.addEventListener('timeupdate', () => {
const t = document.getElementById('vhsTimer');
if (!t || !vhsTape) return;
const sec = Math.floor(tvVideoEl.currentTime || 0);
t.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
});
}
renderProducts();
renderLookbook();
renderEvents();
initSecret();
initFileKeys();
renderWall();
initWallPaint();
initReelDeck();
initReelDrag();
applyMute();
updateCartCount();
updateDeckUI();
renderVhsLists();