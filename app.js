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
{ img: 'media/look/look-8.jpg?v=5', tag: '07 // ДВОРЫ 11 ЗА УГЛОМ', item: 'Пакет 01' },
{ img: 'media/look/look-9.jpg?v=5', tag: '08 // LAB / FIT', item: 'Бини-шапка-балаклава «САМОРЕЗ» + нательное бельё «ЧЕРНЯГА» Сыктывкар Underground + С.И.З. (очки, перчатки)' },
{ img: 'media/look/banner-1.jpg?v=2', ratio: '4 / 3', tag: '09 // БАННЕР', item: '26.12.2026 · 1280×960' },
{ img: 'media/look/cherdak-1.jpg?v=2', ratio: '4 / 3', tag: '10 // ЧЕРДАК', item: '08.11.2025 · iPhone 15' }
];
/* 09 / КОЛЛАБОРАЦИЯ DRZ + TREND — фото из папки «дрзжж»; подписи — реальные метаданные EXIF */
const COLLAB = [
{ img: 'media/look/collab-1.jpg?v=2', tag: 'DRZ × TREND // 01', item: '15.07.2026 · iPhone 16' },
{ img: 'media/look/collab-2.jpg?v=2', tag: 'DRZ × TREND // 02', item: '15.07.2026 · iPhone 16 Pro' }
];
/* 10 / ДВОРЫ 78 — фото из папки «дворы78»; подписи — реальные метаданные EXIF */
const DVORY78 = [
{ img: 'media/look/dvory78-1.jpg?v=2', tag: 'ДВОРЫ 78 // 01', item: '06.11.2025 · iPhone 15' },
{ img: 'media/look/dvory78-2.jpg?v=2', tag: 'ДВОРЫ 78 // 02', item: '06.11.2025 · iPhone 15' },
{ img: 'media/look/dvory78-3.jpg?v=2', tag: 'ДВОРЫ 78 // 03', item: '19.11.2025 · Picsart' },
{ img: 'media/look/look-7.jpg?v=5', tag: 'ДВОРЫ 78 // 04', item: 'DRZ PRODUCTION' }   // перенесено из лукбука (было «07 // ДВОРЫ 78»)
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
'nav.tv': 'Видеодвойка', 'nav.reel': 'Бобинник', 'nav.drop': 'Пакет 01', 'nav.archive': 'Архив', 'nav.events': 'События',
'nav.cart': 'Корзина', 'nav.order': 'Заказ',
'hero.slogan': 'Мы создаём — Ты носишь.', 'hero.btnDrop': 'Смотреть пакет ↓', 'hero.btnTape': 'Включить кассету ▶',
'sec.catalog': '01 / КАТАЛОГ // ДОСТАВКА ПО ВСЕМУ МИРУ — ВЕСЬ ПАКЕТ',
'sec.about': '02 / О НАС // СЫКТЫВКАР UNDERGROUND', 'sec.order': '03 / ОФОРМИТЬ ЗАКАЗ',
'sec.archive': '04 / УЛИЧНЫЙ АРХИВ — LOOKBOOK', 'sec.wall': '07 / СТЕНА ГОРОДА — WALL 11',
'tab.lookbook': 'LOOKBOOK', 'tab.dvory': 'ДВОРЫ 78', 'tab.collab': 'DRZ + TREND',
'sec.tv': '05 / ВИДЕОДВОЙКА FUNAI — VHS',
'sec.events': 'МЕРОПРИЯТИЯ — ГДЕ МЫ БЫЛИ (ДОП. АРХИВ)',
'filter.all': 'Все', 'filter.in': 'В наличии', 'filter.pre': 'Под заказ',
'size.title': 'ИНТЕРАКТИВНЫЙ ПОДБОР — Узнай свой размер за 5 секунд',
'size.height': 'Твой рост:', 'size.weight': 'Твой вес:',
'size.pro': 'Профессиональные параметры — обхват груди, талии, бёдер',
'size.rec': 'РЕКОМЕНДУЕМЫЙ РАЗМЕР ПАКЕТА:', 'size.note': 'Свободный крой оверсайз. Размерный ряд от S до 2XL.',
'cart.copy': 'Скопировать заказ и открыть @youwear ↗'
};
I18N.en = {
'nav.tv': 'TV + VHS', 'nav.reel': 'Reel deck', 'nav.drop': 'Pack 01', 'nav.archive': 'Archive', 'nav.events': 'Events',
'nav.cart': 'Cart', 'nav.order': 'Order',
'hero.slogan': 'We create — You wear.', 'hero.btnDrop': 'See the pack ↓', 'hero.btnTape': 'Play the tape ▶',
'sec.catalog': '01 / CATALOG // WORLDWIDE SHIPPING — FULL PACK',
'sec.about': '02 / ABOUT US // SYKTYVKAR UNDERGROUND', 'sec.order': '03 / PLACE AN ORDER',
'sec.archive': '04 / STREET ARCHIVE — LOOKBOOK', 'sec.wall': '07 / CITY WALL — WALL 11',
'tab.lookbook': 'LOOKBOOK', 'tab.dvory': 'YARDS 78', 'tab.collab': 'DRZ + TREND',
'sec.tv': '05 / FUNAI TV-VCR COMBO — VHS',
'sec.events': 'EVENTS — WHERE WE HAVE BEEN (EXTRA ARCHIVE)',
'filter.all': 'All', 'filter.in': 'In stock', 'filter.pre': 'Pre-order',
'size.title': 'INTERACTIVE FIT — FIND YOUR SIZE IN 5 SECONDS',
'size.height': 'Your height:', 'size.weight': 'Your weight:',
'size.pro': 'Pro measurements — chest, waist, hips',
'size.rec': 'RECOMMENDED PACK SIZE:', 'size.note': 'Loose oversize fit. Sizes from S to 2XL.',
'cart.copy': 'Copy the order and open @youwear ↗'
};
I18N.be = {
'nav.tv': 'Відэапара', 'nav.reel': 'Бабіна', 'nav.drop': 'Пакет 01', 'nav.archive': 'Архіў', 'nav.events': 'Падзеі',
'nav.cart': 'Кошык', 'nav.order': 'Заказ',
'hero.slogan': 'Мы ствараем — Ты носіш.', 'hero.btnDrop': 'Глядзець пакет ↓', 'hero.btnTape': 'Уключыць касету ▶',
'sec.catalog': '01 / КАТАЛОГ // ДАСТАЎКА ПА ЎСІМ СВЕЦЕ — УВЕСЬ ПАКЕТ',
'sec.about': '02 / ПРА НАС // СЫКТЫЎКАР UNDERGROUND', 'sec.order': '03 / АФОРМІЦЬ ЗАКАЗ',
'sec.archive': '04 / ВУЛІЧНЫ АРХІЎ — LOOKBOOK', 'sec.wall': '07 / СЦЯНА ГОРАДА — WALL 11',
'tab.lookbook': 'LOOKBOOK', 'tab.dvory': 'ДВАРЫ 78', 'tab.collab': 'DRZ + TREND',
'sec.tv': '05 / ВІДЭАПАРА FUNAI — VHS',
'sec.events': 'МЕРАПРЫЕМСТВЫ — ДЗЕ МЫ БЫЛІ (ДАД. АРХІЎ)',
'filter.all': 'Усе', 'filter.in': 'У наяўнасці', 'filter.pre': 'Пад заказ',
'size.title': 'ІНТЭРАКТЫЎНЫ ПАДБОР — ДАВЕДАЙСЯ СВОЙ ПАМЕР ЗА 5 СЕКУНД',
'size.height': 'Твой рост:', 'size.weight': 'Твая вага:',
'size.pro': 'Прафесійныя параметры — абхапленне грудзей, таліі, сцёгнаў',
'size.rec': 'РЭКАМЕНДАВАНЫ ПАМЕР ПАКЕТА:', 'size.note': 'Свабодны крой оверсайз. Памерны шэраг ад S да 2XL.',
'cart.copy': 'Скапіяваць заказ і адкрыць @youwear ↗'
};
I18N.uk = {
'nav.tv': 'Відеопара', 'nav.reel': 'Бобіна', 'nav.drop': 'Пакет 01', 'nav.archive': 'Архів', 'nav.events': 'Події',
'nav.cart': 'Кошик', 'nav.order': 'Замовлення',
'hero.slogan': 'Ми створюємо — Ти носиш.', 'hero.btnDrop': 'Дивитися пакет ↓', 'hero.btnTape': 'Увімкнути касету ▶',
'sec.catalog': '01 / КАТАЛОГ // ДОСТАВКА ПО ВСЬОМУ СВІТУ — УВЕСЬ ПАКЕТ',
'sec.about': '02 / ПРО НАС // СИКТИВКАР UNDERGROUND', 'sec.order': '03 / ОФОРМИТИ ЗАМОВЛЕННЯ',
'sec.archive': '04 / ВУЛИЧНИЙ АРХІВ — LOOKBOOK', 'sec.wall': '07 / СТІНА МІСТА — WALL 11',
'tab.lookbook': 'LOOKBOOK', 'tab.dvory': 'ДВОРИ 78', 'tab.collab': 'DRZ + TREND',
'sec.tv': '05 / ВІДЕОПАРА FUNAI — VHS',
'sec.events': 'ЗАХОДИ — ДЕ МИ БУЛИ (ДОД. АРХІВ)',
'filter.all': 'Усі', 'filter.in': 'В наявності', 'filter.pre': 'Під замовлення',
'size.title': 'ІНТЕРАКТИВНИЙ ПІДБІР — ДІЗНАЙСЯ СВІЙ РОЗМІР ЗА 5 СЕКУНД',
'size.height': 'Твій зріст:', 'size.weight': 'Твоя вага:',
'size.pro': 'Професійні параметри — обхват грудей, талії, стегон',
'size.rec': 'РЕКОМЕНДОВАНИЙ РОЗМІР ПАКЕТУ:', 'size.note': 'Вільний крій оверсайз. Розмірний ряд від S до 2XL.',
'cart.copy': 'Скопіювати замовлення і відкрити @youwear ↗'
};
I18N.ka = {
'nav.tv': 'ტელე + VHS', 'nav.reel': 'კოჭა', 'nav.drop': 'პაკეტი 01', 'nav.archive': 'არქივი', 'nav.events': 'ღონისძიებები',
'nav.cart': 'კალათა', 'nav.order': 'შეკვეთა',
'hero.slogan': 'ჩვენ ვქმნით — შენ ატარებ.', 'hero.btnDrop': 'პაკეტის ნახვა ↓', 'hero.btnTape': 'კასეტის ჩართვა ▶',
'sec.catalog': '01 / კატალოგი // მიწოდება მთელ მსოფლიოში — მთელი პაკეტი',
'sec.about': '02 / ჩვენ შესახებ // SYKTYVKAR UNDERGROUND', 'sec.order': '03 / შეკვეთის გაფორმება',
'sec.archive': '04 / ქუჩის არქივი — LOOKBOOK', 'sec.wall': '07 / ქალაქის კედელი — WALL 11',
'tab.lookbook': 'LOOKBOOK', 'tab.dvory': 'ეზოები 78', 'tab.collab': 'DRZ + TREND',
'sec.tv': '05 / FUNAI TV-VCR — VHS',
'sec.events': 'ღონისძიებები — სადაც ვიყავით (დამატ. არქივი)',
'filter.all': 'ყველა', 'filter.in': 'მარაგშია', 'filter.pre': 'შეკვეთით',
'size.title': 'ინტერაქტიული შერჩევა — გაიგე შენი ზომა 5 წამში',
'size.height': 'შენი სიმაღლე:', 'size.weight': 'შენი წონა:',
'size.pro': 'პროფესიონალური პარამეტრები — გულმკერდი, წელი, თეძოები',
'size.rec': 'პაკეტის რეკომენდებული ზომა:', 'size.note': 'თავისუფალი ოვერსაიზ პოშივი. ზომები S-დან 2XL-მდე.',
'cart.copy': 'შეკვეთის კოპირება და @youwear-ის გახსნა ↗'
};
I18N.zh = {
'nav.tv': '电视录像机', 'nav.reel': '开盘机', 'nav.drop': '套装 01', 'nav.archive': '档案', 'nav.events': '活动',
'nav.cart': '购物车', 'nav.order': '下单',
'hero.slogan': '我们创造 — 你来穿。', 'hero.btnDrop': '查看套装 ↓', 'hero.btnTape': '播放磁带 ▶',
'sec.catalog': '01 / 目录 // 全球配送 — 全部套装',
'sec.about': '02 / 关于我们 // 瑟克特夫卡尔 UNDERGROUND', 'sec.order': '03 / 提交订单',
'sec.archive': '04 / 街头档案 — LOOKBOOK', 'sec.wall': '07 / 城市墙 — WALL 11',
'tab.lookbook': 'LOOKBOOK', 'tab.dvory': '78 号院', 'tab.collab': 'DRZ + TREND',
'sec.tv': '05 / FUNAI 电视录像一体机 — VHS',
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
'tab.lookbook': 'LOOKBOOK', 'tab.dvory': '𒂍 78', 'tab.collab': 'DRZ + TREND',
'sec.tv': '05 / 𒂷 — FUNAI',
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
/* плёнка и видео в экране бумбокса не звучат одновременно */
const boomVid = document.getElementById('boomVideo');
if (boomVid && boomVid.paused === false && typeof boomVid.pause === 'function') {
boomVid.pause();
boomPlayBtnUI(false);
}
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
// зум к точке под курсором: наводишь на принт — приближает именно туда
imgWrap.onmousemove = (ev) => {
const r = typeof imgWrap.getBoundingClientRect === 'function' ? imgWrap.getBoundingClientRect() : null;
if (!r || !r.width || !r.height) return;
const ox = Math.max(0, Math.min(100, Math.round((ev.clientX - r.left) / r.width * 100)));
const oy = Math.max(0, Math.min(100, Math.round((ev.clientY - r.top) / r.height * 100)));
img.style.transformOrigin = ox + '% ' + oy + '%';
};
imgWrap.onmouseleave = () => { img.style.transformOrigin = '50% 50%'; };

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
function fillCartBox(box) {
if (!box) return 0;
box.innerHTML = '';
if (!cart.length) {
const empty = el('div', '', 'Корзина пока пуста.');
empty.style.cssText = 'color:var(--muted);font-size:13px;padding:12px 0;';
box.appendChild(empty);
return 0;
}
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
return sum;
}
/* корзина рисуется в двух местах: в секции #cart и в модалке корзины (раньше модалка оставалась пустой) */
function openCart() {
const sum = fillCartBox(document.getElementById('cartItems'));
fillCartBox(document.getElementById('cartItemsModal'));
const money = sum.toLocaleString('ru-RU') + ' ₽';
const totalSection = document.getElementById('cartTotal');       // в разметке перед ним уже стоит «Итого:»
if (totalSection) totalSection.textContent = money;
const totalModal = document.getElementById('cartTotalModal');    // тут «Итого:» внутри самого элемента
if (totalModal) totalModal.textContent = 'Итого: ' + money;
const fb = document.getElementById('copyFeedback');
if (fb) fb.textContent = '';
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
/* одна сетка-галерея: клик по фото открывает лайтбокс и листает все фото этой подборки */
function renderPhotoSet(gridId, list) {
const grid = document.getElementById(gridId);
if (!grid || !Array.isArray(list)) return;
grid.innerHTML = '';
const photoList = list.map(x => ({ src: x.img, caption: x.tag + ' — ' + x.item }));
list.forEach(l => {
const card = el('div', 'look-item');
if (l.ratio) card.style.aspectRatio = l.ratio;   // горизонтальный кадр (баннер) не режем под 3:4
card.onclick = () => openPhoto(l.img, l.tag + ' — ' + l.item, photoList);
const img = el('img');
img.src = l.img;
img.alt = l.tag;
img.loading = 'lazy';
img.decoding = 'async';
if (l.pos) img.style.objectPosition = l.pos;      // горизонтальный кадр — показываем ту часть, где герой
const tagBar = el('div', 'look-tag');
const s1 = el('span', '', l.tag);
const s2 = el('span', '', l.item);
s2.style.color = 'var(--accent)';
tagBar.append(s1, s2);
card.append(img, tagBar);
grid.appendChild(card);
});
}
function renderLookbook() { renderPhotoSet('lookbookGrid', LOOKBOOK); }
function renderCollab() { renderPhotoSet('collabGrid', COLLAB); }
function renderDvory78() { renderPhotoSet('dvoryGrid', DVORY78); }
/* вкладки внутри 04 «Уличный архив»: LOOKBOOK / ДВОРЫ 78 / DRZ + TREND */
const ARCHIVE_TABS = { lookbook: 'lookbookGrid', dvory: 'dvoryGrid', collab: 'collabGrid' };
let archiveTab = 'lookbook';
function showArchiveTab(name) {
const key = ARCHIVE_TABS[name] ? name : 'lookbook';
archiveTab = key;
Object.keys(ARCHIVE_TABS).forEach(k => {
const grid = document.getElementById(ARCHIVE_TABS[k]);
if (grid) grid.hidden = k !== key;
});
const bar = document.getElementById('archiveTabs');
const tabs = bar && bar.children ? bar.children : [];
for (let i = 0; i < tabs.length; i++) {
const b = tabs[i];
if (!b || !b.classList) continue;
const set = b.getAttribute ? b.getAttribute('data-set') : '';
b.classList.toggle('active', set === key);
}
return key;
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
if (ev.ratio) img.style.aspectRatio = ev.ratio;   // горизонтальные кадры не режем под 3:4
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
/* ==== Стена: только кирпич + рисование баллоном/маркером (без регистрации, тегов и гифок) ==== */
const PAINT_LIMITS = { strokes: 60, points: 260 };
let wallStrokes = [];
let brushColor = '#1d4ed8';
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
wallStrokes = [];
savePaint();
renderPaint();
}
function initWallPaint() {
const cv = document.getElementById('wallPaint');
if (!cv || typeof cv.getContext !== 'function' || typeof cv.addEventListener !== 'function') return;
sizePaintCanvas();
if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('resize', sizePaintCanvas);
cv.addEventListener('pointerdown', (ev) => {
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
const btn = document.getElementById('vhsToggle');                // кнопки VHS в меню больше нет — не падаем
if (btn && btn.classList) btn.classList.toggle('active');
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
/* Список кассет — в модалке плеера (#vhsTapesModal); в видаке списка нет, там кнопка «⏭ КАНАЛ» */
const list = document.getElementById('vhsTapesModal');
if (!list) return;
list.innerHTML = '';
VHS_TAPES.forEach(t => {
const cls = 'tape-btn' + (t.id === activeTape.id ? ' active' : '');
const b = el('button', cls, t.title);
b.onclick = () => selectVHSTape(t.id);
list.appendChild(b);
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
let secretUnlocked = false;   // код 11 — открыто всё «доп» (VHS, бумбокс-плеер, стена, архив файлов, мероприятия)
let archiveUnlocked = false;  // любой другой код — открыт только уличный архив (lookbook)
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
/* ==== Архив файлов: что крутить в строке бумбокса (видео + фото архива) ==== */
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
COLLAB.forEach(l => list.push({ kind: 'photo', label: l.tag + ' — ' + l.item, src: l.img }));
DVORY78.forEach(l => list.push({ kind: 'photo', label: l.tag + ' — ' + l.item, src: l.img }));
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
if (it.kind === 'vhs') insertVhsTape(it.tape);   // кассета вставляется в видак, а крутится в строке бумбокса
boomOpen(it);                                     // файл включается в бумбоксе в конце страницы (видео и фото идут непрерывно)
const n = currentFileIndex >= 0 ? (currentFileIndex + 1) + '/' + items.length + ' · ' : '';
if (n) vhsStatus('ФАЙЛ ' + n + ' — ЛИСТАЙ СТРЕЛКАМИ ← →');
}
/* ==== БУМБОКС-ПЛЕЕР: блок во всю ширину в конце страницы (сразу после 08, над Telegram) ====
   Экран — кинескоп телевизора: крутит видео и фото НЕПРЕРЫВНО (файл кончился — включается следующий).
   Кнопки — бумбокс: катушки SIDE A/B, ▶ ■ ⇄ (плёнка), плюс ‹ ▶ ■ › для файлов, ⛶ на весь экран,
   ⤓ отцепить/вернуть на место, ▾ свернуть, ✕ закрыть. Отцепленный бумбокс (fixed) можно утащить куда угодно. */
let boomCurrent = null;
let boomTimer = null;
const BOOM_PHOTO_MS = 5000;                 // фото в эфире держится 5 секунд, потом идёт следующее
function boomEl() { return document.getElementById('boomboxBar'); }
function boomPlayBtnUI(on) {
const b = document.getElementById('boomPlayBtn');
if (b) b.textContent = on ? '❚❚' : '▶';
}
function boomClearTimer() {
if (boomTimer) { try { clearTimeout(boomTimer); } catch (e) {} boomTimer = null; }
}
function boomSetTitle(text) {
const t = document.getElementById('boomTitle');
if (t) t.textContent = text || '';
}
function boomOpen(it) {
const box = boomEl();
if (!box || !it) return;
boomCurrent = it;
box.hidden = false;
const screen = document.getElementById('boomScreen');
const video = document.getElementById('boomVideo');
const photo = document.getElementById('boomPhoto');
const osd = document.getElementById('boomOsd');
const st = document.getElementById('boomStatic');
const total = buildFileList().length;
const n = currentFileIndex >= 0 ? (currentFileIndex + 1) + '/' + total : '';
boomSetTitle((it.label || '') + (n ? '  ·  ' + n : ''));
if (!screen) return;
boomClearTimer();
if (it.kind === 'photo') {
if (video && typeof video.pause === 'function') video.pause();
screen.classList.remove('noise-mode');
screen.classList.add('photo-mode');
screen.removeAttribute('data-playing');
if (photo) photo.src = it.src;
if (st) st.classList.remove('active');
if (osd) osd.textContent = 'АРХИВ ' + n;
boomPlayBtnUI(false);
// фото — не видео: держим его на экране и само идём к следующему файлу
boomTimer = setTimeout(() => { boomTimer = null; if (boomCurrent === it) boomStep(1); }, BOOM_PHOTO_MS);
return;
}
screen.classList.remove('photo-mode', 'noise-mode');
screen.setAttribute('data-playing', 'true');
if (st) st.classList.remove('active');
if (isPlaying) stopTape(true);          // видео в экране — плёнка молчит
if (video) {
const src = it.kind === 'vhs' ? (it.tape && it.tape.src) : it.src;
if (src && video.src !== src) video.src = src;
video.muted = soundMuted;
video.loop = false;
if (typeof video.play === 'function') { const p = video.play(); if (p && p.catch) p.catch(() => {}); }
}
if (osd) osd.textContent = it.kind === 'vhs'
? 'PLAY ▶ ' + String((it.tape && it.tape.title) || '').toUpperCase()
: 'ЭФИР // YOU WEAR';
boomPlayBtnUI(true);
}
function boomTogglePlay() {
const video = document.getElementById('boomVideo');
if (!video) return;
if (video.paused === false) { if (typeof video.pause === 'function') video.pause(); boomPlayBtnUI(false); return; }
if (boomCurrent && boomCurrent.kind === 'photo') return;
const p = typeof video.play === 'function' ? video.play() : null;
if (p && p.catch) p.catch(() => {});
boomPlayBtnUI(true);
}
function boomStop() {
boomClearTimer();
const video = document.getElementById('boomVideo');
if (video && typeof video.pause === 'function') video.pause();
const screen = document.getElementById('boomScreen');
if (screen) {
screen.removeAttribute('data-playing');
screen.classList.remove('photo-mode');
screen.classList.add('noise-mode');
}
const st = document.getElementById('boomStatic');
if (st) st.classList.add('active');
const osd = document.getElementById('boomOsd');
if (osd) osd.textContent = 'STOP ■';
boomPlayBtnUI(false);
}
function boomStep(delta) { stepFile(delta); }
function closeBoom() {
boomClearTimer();
const video = document.getElementById('boomVideo');
if (video && typeof video.pause === 'function') video.pause();
const box = boomEl();
if (box) box.hidden = true;
}
function toggleBoom() {
const box = boomEl();
if (!box) return;
const collapsed = box.classList.toggle('collapsed');
const btn = document.getElementById('boomMinBtn');
if (btn) btn.textContent = collapsed ? '▴' : '▾';
try { localStorage.setItem('yw_boom_min', collapsed ? '1' : '0'); } catch (e) {}
}
/* экран на весь экран: настоящий fullscreen, а если браузер не даёт — тот же экран поверх страницы */
function boomFullscreen() {
const screen = document.getElementById('boomScreen');
if (!screen) return;
const doc = typeof document !== 'undefined' ? document : null;
if (doc && doc.fullscreenElement) { if (doc.exitFullscreen) doc.exitFullscreen(); return; }
if (doc && doc.webkitFullscreenElement) { if (doc.webkitExitFullscreen) doc.webkitExitFullscreen(); return; }
if (screen.requestFullscreen) {
const p = screen.requestFullscreen();
if (p && p.catch) p.catch(() => screen.classList.toggle('boom-fs'));
return;
}
if (screen.webkitRequestFullscreen) { screen.webkitRequestFullscreen(); return; }
screen.classList.toggle('boom-fs');
}
/* ---- отцепление бумбокса: по умолчанию стоит на месте в конце страницы; можно отцепить и утащить куда угодно ---- */
let boomDrag = null;
function boomSavedPos() {
try {
const raw = JSON.parse(localStorage.getItem('yw_boom_pos') || 'null');
if (raw && typeof raw.x === 'number' && typeof raw.y === 'number') return raw;
} catch (e) {}
return null;
}
function boomViewport() {
const vw = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1024;
const vh = typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : 768;
return { vw, vh, w: Math.min(600, vw - 16) };
}
function applyBoomPos() {
const box = boomEl();
if (!box) return;
const pos = boomSavedPos();
if (pos) {
// отцеплен: fixed — остаётся на экране там, куда его утащили
const v = boomViewport();
box.classList.add('floating', 'pinned');
box.style.position = 'fixed';
box.style.left = Math.max(0, Math.min(v.vw - v.w, Math.round(pos.x))) + 'px';
box.style.top = Math.max(0, Math.min(v.vh - 60, Math.round(pos.y))) + 'px';
box.style.right = 'auto';
box.style.bottom = 'auto';
box.style.width = '';
box.title = 'Нажми, чтобы вернуть бумбокс на место в конце страницы';
} else {
// по умолчанию — на месте в конце страницы (в потоке)
box.classList.remove('floating', 'pinned', 'dragging');
box.style.position = '';
box.style.left = '';
box.style.top = '';
box.style.right = '';
box.style.bottom = '';
box.style.width = '';
box.title = 'Потяни бумбокс — отцепится и останется где оставишь';
}
const dockBtn = document.getElementById('boomDockBtn');
if (dockBtn) dockBtn.textContent = pos ? '⤒' : '⤓';
}
function dockBoom() {
try { localStorage.removeItem('yw_boom_pos'); } catch (e) {}
applyBoomPos();
}
function toggleBoomDock() {
const box = boomEl();
if (!box) return;
if (box.classList.contains('pinned')) { dockBoom(); return; }      // уже отцеплен — вернуть на место
const v = boomViewport();
const x = Math.max(8, Math.round((v.vw - v.w) / 2));
const y = Math.max(8, Math.round(v.vh * 0.28));
try { localStorage.setItem('yw_boom_pos', JSON.stringify({ x, y })); } catch (e) {}
applyBoomPos();
}
function initBoom() {
const box = boomEl();
if (!box) return;
try {
if (localStorage.getItem('yw_boom_min') === '1') {
box.classList.add('collapsed');
const btn = document.getElementById('boomMinBtn');
if (btn) btn.textContent = '▴';
}
} catch (e) {}
applyBoomPos();
const video = document.getElementById('boomVideo');
if (video && typeof video.addEventListener === 'function') {
// видео кончилось — сразу включается следующий файл (плёнка/фото идут непрерывно)
video.addEventListener('ended', () => { if (boomCurrent && boomCurrent.kind !== 'photo') boomStep(1); });
}
if (typeof box.addEventListener !== 'function') return;
box.addEventListener('pointerdown', (ev) => {
// кнопки, экран и катушки — обычные клики, не перетаскивание
let node = ev.target;
while (node && node !== box) {
const tg = node.tagName ? String(node.tagName).toLowerCase() : '';
if (tg === 'button' || tg === 'video' || tg === 'img') return;
if (node.classList && (node.classList.contains('reel') || node.classList.contains('boom-screen'))) return;
node = node.parentNode;
}
if (typeof ev.button === 'number' && ev.button !== 0) return;
const r = box.getBoundingClientRect ? box.getBoundingClientRect() : { left: 0, top: 0, width: 470 };
boomDrag = { dx: ev.clientX - r.left, dy: ev.clientY - r.top, startX: ev.clientX, startY: ev.clientY, moved: false };
if (box.setPointerCapture && ev.pointerId !== undefined) { try { box.setPointerCapture(ev.pointerId); } catch (e) {} }
});
box.addEventListener('pointermove', (ev) => {
if (!boomDrag) return;
const dist = Math.abs(ev.clientX - boomDrag.startX) + Math.abs(ev.clientY - boomDrag.startY);
if (!boomDrag.moved && dist < 6) return;
boomDrag.moved = true;
box.classList.add('dragging', 'floating');
box.classList.remove('pinned');
box.style.position = 'fixed';
box.style.right = 'auto';
box.style.bottom = 'auto';
const vw = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1024;
const vh = typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : 768;
const w = Math.min(600, vw - 16);
box.style.width = w + 'px';
box.style.left = Math.max(0, Math.min(vw - w, ev.clientX - Math.min(boomDrag.dx, w - 40))) + 'px';
box.style.top = Math.max(0, Math.min(vh - 60, ev.clientY - boomDrag.dy)) + 'px';
});
const endBoomDrag = () => {
if (!boomDrag) return;
const moved = boomDrag.moved;
boomDrag = null;
box.classList.remove('dragging');
if (moved) {
const r = box.getBoundingClientRect ? box.getBoundingClientRect() : { left: 0, top: 0 };
const x = Math.round(r.left), y = Math.round(r.top);      // бумбокс fixed: координаты окна
try { localStorage.setItem('yw_boom_pos', JSON.stringify({ x, y })); } catch (e) {}
applyBoomPos();
} else if (box.classList.contains('pinned')) {
dockBoom();                                  // клик по отцепленному бумбоксу — вернуть его на место
}
};
box.addEventListener('pointerup', endBoomDrag);
box.addEventListener('pointercancel', endBoomDrag);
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
// свайпы в лайтбоксе (как в нативной галерее): ←/→ — листать, ↑ — закрыть (↓ — тоже закрыть)
const lbStage = document.getElementById('lightboxStage');
const lbImg = document.getElementById('lightboxImg');
if (lbStage && typeof lbStage.addEventListener === 'function') {
let sx = 0, sy = 0;
const lbReset = () => {
if (lbImg && lbImg.style) { lbImg.style.transform = ''; lbImg.style.opacity = ''; }
};
lbStage.addEventListener('touchstart', (ev) => {
const p = ev.touches && ev.touches[0];
if (!p) return;
sx = p.clientX; sy = p.clientY;
lbReset();
}, { passive: true });
lbStage.addEventListener('touchmove', (ev) => {
const p = ev.touches && ev.touches[0];
if (!p || !lbImg || !lbImg.style) return;
const dx = p.clientX - sx, dy = p.clientY - sy;
if (Math.abs(dx) > Math.abs(dy)) {
lbImg.style.transform = 'translateX(' + Math.round(dx * 0.35) + 'px)';
lbImg.style.opacity = '0.85';
} else {
const d = dy < 0 ? dy : dy * 0.5;                       // вниз — с сопротивлением
const sc = (1 - Math.min(0.16, Math.abs(d) / 900)).toFixed(3);
lbImg.style.transform = 'translateY(' + Math.round(d) + 'px) scale(' + sc + ')';
lbImg.style.opacity = String(Math.max(0.25, 1 - Math.abs(d) / 320));
}
}, { passive: true });
lbStage.addEventListener('touchend', (ev) => {
const p = ev.changedTouches && ev.changedTouches[0];
lbReset();
if (!p) return;
const tx = p.clientX - sx, ty = p.clientY - sy;
if (Math.abs(ty) > Math.abs(tx)) {
if (ty < -60 || ty > 90) { closeModal('photoModal'); return; }   // свайп вверх/вниз — закрыть
} else if (Math.abs(tx) > 40) {
stepPhoto(tx < 0 ? 1 : -1);                                       // свайп влево/вправо — листать
}
}, { passive: true });
lbStage.addEventListener('touchcancel', lbReset, { passive: true });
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
const boom = document.getElementById('boomVideo');
if (boom) boom.muted = soundMuted;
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
/* любой введённый код открывает уличный архив (lookbook); код 11 открывает ещё и остальное:
   видеодвойка, бобинник, стена города, архив файлов, мероприятия */
const SECRET_CODE = '11';
const SECRET_IDS = ['tv', 'files', 'boomboxBar', 'events', 'wall'];
function applySecretState() {
const arc = document.getElementById('archive');   // 04 / уличный архив (лукбук + Дворы 78 + DRZ + TREND)
if (arc) arc.hidden = !(archiveUnlocked || secretUnlocked);
SECRET_IDS.forEach(id => {
const node = document.getElementById(id);
if (node) node.hidden = !secretUnlocked;
});
const evLink = document.getElementById('navEvents');
if (evLink) evLink.setAttribute('href', secretUnlocked ? '#events' : '#secret');
const btn = document.getElementById('secretOpenBtn');
if (btn) btn.style.display = secretUnlocked ? 'inline-block' : 'none';
renderFilesList();
if (secretUnlocked) sizePaintCanvas();
}
/* ==== Регистрация: код доступа можно ввести только после неё ==== */
const REG_LIMITS = { name: 40, contact: 60 };
let regUser = null;
function loadReg() {
try {
const raw = JSON.parse(localStorage.getItem('yw_reg') || 'null');
if (raw && typeof raw.name === 'string' && raw.name.trim()) {
return {
name: raw.name.trim().slice(0, REG_LIMITS.name),
contact: String(raw.contact || '').trim().slice(0, REG_LIMITS.contact)
};
}
} catch (e) {}
return null;
}
function regUI() {
const regBox = document.getElementById('secretReg');
const codeBox = document.getElementById('secretCodeBox');
const inp = document.getElementById('secretCode');
if (regBox) regBox.hidden = !!regUser;
if (codeBox) codeBox.hidden = !regUser;
if (inp) inp.disabled = !regUser;
}
function registerSecret() {
const nameEl = document.getElementById('regName');
const contactEl = document.getElementById('regContact');
const msg = document.getElementById('regMsg');
const smsg = document.getElementById('secretMsg');
const name = String((nameEl && nameEl.value) || '').trim().slice(0, REG_LIMITS.name);
const contact = String((contactEl && contactEl.value) || '').trim().slice(0, REG_LIMITS.contact);
const fail = (t) => { if (msg) { msg.textContent = t; msg.className = 'reg-msg bad'; } };
if (name.length < 2) { fail('Напиши имя или ник — хотя бы 2 символа.'); return; }
if (contact.length < 3) { fail('Оставь Telegram или телефон для связи.'); return; }
regUser = { name: name, contact: contact };
try { localStorage.setItem('yw_reg', JSON.stringify(regUser)); } catch (e) {}
if (msg) { msg.textContent = ''; msg.className = 'reg-msg'; }
regUI();
if (smsg) {
smsg.textContent = 'Регистрация пройдена: ' + name + '. Теперь введи код доступа.';
smsg.className = 'code-msg ok';
}
const inp = document.getElementById('secretCode');
if (inp && typeof inp.focus === 'function') inp.focus();
}
function checkSecretCode() {
const inp = document.getElementById('secretCode');
const msg = document.getElementById('secretMsg');
if (!inp || !msg) return;
if (!regUser) {
msg.textContent = 'Код можно ввести только после регистрации — заполни имя и Telegram/телефон выше.';
msg.className = 'code-msg bad';
return;
}
const v = String(inp.value || '').trim();
if (!v) {
msg.textContent = 'Введи код доступа. Любой код открывает уличный архив, 11 — ещё и остальное.';
msg.className = 'code-msg bad';
return;
}
if (v === SECRET_CODE) {
secretUnlocked = true;
archiveUnlocked = true;
try { localStorage.setItem('yw_secret', '1'); localStorage.setItem('yw_archive', '1'); } catch (e) {}
msg.textContent = 'Пароль введён верно — открыто всё: уличный архив, видеодвойка, бумбокс-плеер, стена города, архив файлов и доп. архив.';
msg.className = 'code-msg ok';
} else {
secretUnlocked = false;
archiveUnlocked = true;
try { localStorage.removeItem('yw_secret'); localStorage.setItem('yw_archive', '1'); } catch (e) {}
msg.textContent = 'Неверный код — но уличный архив открыт. Код 11 открывает остальное.';
msg.className = 'code-msg bad';
}
applySecretState();
}
function initSecret() {
regUser = loadReg();
try {
if (localStorage.getItem('yw_secret') === '1') { secretUnlocked = true; archiveUnlocked = true; }
else if (localStorage.getItem('yw_archive') === '1') archiveUnlocked = true;
} catch (e) {}
regUI();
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
renderCollab();
renderDvory78();
showArchiveTab('lookbook');
renderEvents();
initSecret();
initFileKeys();
initWallPaint();
initBoom();
applyMute();
updateCartCount();
updateDeckUI();
renderVhsLists();