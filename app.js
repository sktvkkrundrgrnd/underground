const PRODUCTS = [
{ id: 1, title: 'Футболка «СЫКТЫВКАР UNDERGROUND» (Премиум)', meta: 'Оверсайз · Хлопок 350 г/м² · S–2XL', price: 3500, oldPrice: 4000, status: 'in', statusText: 'В наличии', img: 'media/look-2.jpg', desc: 'Премиальная плотность 350 г/м², 100% хлопок, свободный крой оверсайз. Размерный ряд S – 2XL.' },
{ id: 2, title: 'Футболка «СЫКТЫВКАР UNDERGROUND» (База)', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 2500, oldPrice: 3000, status: 'in', statusText: 'В наличии', img: 'media/look-6.jpg', desc: 'Базовая модель из плотного хлопка 240 г/м², свободный крой оверсайз. Размерный ряд S – 2XL.' },
{ id: 3, title: 'Футболка «DRZ»', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 2500, oldPrice: 3000, status: 'in', statusText: 'В наличии', img: 'media/look-10.jpg', desc: 'Фирменный принт «DRZ». Крой оверсайз, 100% хлопок плотностью 240 г/м². Размерный ряд S – 2XL.' },
{ id: 4, title: 'Футболка «Варка»', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 2500, oldPrice: 3500, status: 'in', statusText: 'В наличии', img: 'media/look-7.jpg', desc: 'Модель «Варка». Крой оверсайз, 100% хлопок плотностью 240 г/м². Размерный ряд S – 2XL.' },
{ id: 5, title: 'Футболка «Малой»', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 2500, oldPrice: 3000, status: 'in', statusText: 'В наличии', img: 'media/look-8.jpg', desc: 'Модель «Малой». Крой оверсайз, 100% хлопок плотностью 240 г/м². Размерный ряд S – 2XL.' },
{ id: 6, title: 'Футболка «Комун»', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 2500, oldPrice: 3000, status: 'in', statusText: 'В наличии', img: 'media/look-1.jpg', desc: 'Модель «Комун». Крой оверсайз, 100% хлопок плотностью 240 г/м². Размерный ряд S – 2XL.' },
{ id: 7, title: 'Футболка «Kiga»', meta: 'Оверсайз · Хлопок 240 г/м² · S–2XL', price: 0, oldPrice: null, status: 'pre', statusText: 'Под заказ', img: 'media/look-9.jpg', desc: 'Модель «Kiga» изготавливается под заказ. Крой оверсайз, 100% хлопок 240 г/м². Размерный ряд S – 2XL.' }
];
const LOOKBOOK = [
{ img: 'media/look-1.jpg', tag: '01 // АВАРИЙНЫЙ ОБЪЕКТ', item: 'Панама + Плащ' },
{ img: 'media/look-2.jpg', tag: '02 // LIVE STAGE', item: 'Tee Underground' },
{ img: 'media/look-3.jpg', tag: '03 // ДЕТАЛИ', item: 'Шеврон 11' },
{ img: 'media/look-4.jpg', tag: '04 // ZIPPO CUSTOM', item: 'Гравировка' },
{ img: 'media/look-5.jpg', tag: '05 // STUDIO AKG', item: 'Кепка Patch' },
{ img: 'media/look-6.jpg', tag: '06 // НОЧНОЙ ГОРОД', item: 'Tee Red Print' },
{ img: 'media/look-7.jpg', tag: '07 // ДВОРЫ 11', item: 'DRZ Back' },
{ img: 'media/look-8.jpg', tag: '08 // NIGHT CREW', item: 'Drop 01' },
{ img: 'media/look-9.jpg', tag: '09 // LAB / FIT', item: 'Свитшот Patch' },
{ img: 'media/look-10.jpg', tag: '10 // DRZ WALLET', item: 'Коллаб DRZ' }
];
const VHS_TAPES = [
{ id: 0, title: 'КАССЕТА 01: «Ночъ»', src: 'media/vhs-1.mp4', maxTime: 32 },
{ id: 1, title: 'КАССЕТА 02: «PROD BY DRZ — Улица и производство»', src: 'media/vhs-2.mp4', maxTime: null },
{ id: 2, title: 'КАССЕТА 03: «Около»', src: 'media/vhs-3.mp4', maxTime: null },
{ id: 3, title: 'КАССЕТА 04: «STUDIO BACKSTAGE — Чердак»', src: 'media/vhs-4.mp4', maxTime: null }
];
const TAPES = {
A: { side: 'SIDE A', title: 'Буйно голова', src: 'media/side-a.mp3' },
B: { side: 'SIDE B', title: 'Сыктывче!?', src: 'media/side-b.mp3' }
};
let currentSide = 'A';
let tapeInserted = false;
let isPlaying = false;
const audioEl = document.getElementById('boomboxAudio');
function el(tag, className, text) {
const node = document.createElement(tag);
if (className) node.className = className;
if (text !== undefined) node.textContent = text;
return node;
}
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
const cas = document.getElementById('cassette');
const slot = document.getElementById('cassetteSlot');
const status = document.getElementById('bbStatus');
const playBtn = document.getElementById('playBtn');
const spkL = document.getElementById('spkLeft');
const spkR = document.getElementById('spkRight');
document.getElementById('tapeTrackName').textContent = TAPES[currentSide].title;
document.getElementById('tapeSideBadge').textContent = TAPES[currentSide].side;
if (tapeInserted) {
cas.classList.remove('ejected');
slot.classList.add('loaded');
} else {
cas.classList.add('ejected');
slot.classList.remove('loaded');
}
if (isPlaying) {
cas.classList.add('spinning');
playBtn.classList.add('active');
spkL.classList.add('playing');
spkR.classList.add('playing');
status.textContent = 'ИГРАЕТ ' + TAPES[currentSide].side + ': ' + TAPES[currentSide].title.toUpperCase();
status.classList.remove('warn');
} else {
cas.classList.remove('spinning');
playBtn.classList.remove('active');
spkL.classList.remove('playing');
spkR.classList.remove('playing');
if (!tapeInserted) {
status.textContent = 'КАССЕТА СНАРУЖИ — НАЖМИ НА НЕЁ, ЧТОБЫ ВСТАВИТЬ';
status.classList.remove('warn');
} else {
status.textContent = 'КАССЕТА ВНУТРИ (' + TAPES[currentSide].side + ') — ЖМИ PLAY';
status.classList.remove('warn');
}
}
}
function toggleInsertTape() {
clickSFX();
if (isPlaying) stopTape(true);
tapeInserted = !tapeInserted;
if (tapeInserted) audioEl.src = TAPES[currentSide].src;
updateDeckUI();
}
function playTape() {
clickSFX();
if (!tapeInserted) {
tapeInserted = true;
audioEl.src = TAPES[currentSide].src;
}
if (!audioEl.src || !audioEl.src.includes(TAPES[currentSide].src)) {
audioEl.src = TAPES[currentSide].src;
}
audioEl.play().then(() => {
isPlaying = true;
updateDeckUI();
}).catch(() => {
document.getElementById('bbStatus').textContent = 'ОШИБКА: ПРОВЕРЬ ФАЙЛ ' + TAPES[currentSide].src;
document.getElementById('bbStatus').classList.add('warn');
});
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
const cas = document.getElementById('cassette');
cas.classList.add('flipping');
setTimeout(() => {
currentSide = currentSide === 'A' ? 'B' : 'A';
audioEl.src = TAPES[currentSide].src;
document.getElementById('tapeTimer').textContent = '00:00';
cas.classList.remove('flipping');
if (wasPlaying && tapeInserted) playTape();
else updateDeckUI();
}, 260);
}
audioEl.addEventListener('timeupdate', () => {
const m = String(Math.floor(audioEl.currentTime / 60)).padStart(2, '0');
const s = String(Math.floor(audioEl.currentTime % 60)).padStart(2, '0');
document.getElementById('tapeTimer').textContent = m + ':' + s;
});
audioEl.addEventListener('ended', () => {
isPlaying = false;
updateDeckUI();
const status = document.getElementById('bbStatus');
status.textContent = 'КОНЕЦ ' + TAPES[currentSide].side + ' — НАЖМИ «ПЕРЕВЕРНУТЬ (A/B)»';
status.classList.add('warn');
});
let cart = JSON.parse(localStorage.getItem('yw_cart') || '[]');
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
imgWrap.append(badge, img);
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
document.querySelectorAll('.size-pill').forEach((node, i) => node.classList.toggle('active', i === 0));
document.getElementById('productModal').classList.add('open');
}
function selectSizePill(btn, size) {
selectedSize = size;
document.querySelectorAll('.size-pill').forEach(b => b.classList.remove('active'));
btn.classList.add('active');
}
function confirmAddToCart() {
if (!selectedProduct) return;
cart.push({ title: selectedProduct.title, price: selectedProduct.price, size: selectedSize });
localStorage.setItem('yw_cart', JSON.stringify(cart));
updateCartCount();
closeModal('productModal');
openCart();
}
function updateCartCount() {
document.getElementById('cartCount').textContent = cart.length;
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
sum += item.price;
const row = el('div', 'cart-row');
const left = el('div');
const strong = el('strong', '', item.title);
const sub = el('div', '', 'Размер: ' + item.size);
sub.style.cssText = 'color:var(--muted);font-family:var(--mono);font-size:11px;';
left.append(strong, sub);
const right = el('div');
right.style.cssText = 'display:flex;align-items:center;gap:10px;';
const pSpan = el('span', '', item.price > 0 ? item.price + ' ₽' : 'Под заказ');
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
document.getElementById('cartModal').classList.add('open');
}
function removeCartItem(idx) {
cart.splice(idx, 1);
localStorage.setItem('yw_cart', JSON.stringify(cart));
updateCartCount();
openCart();
}
function copyAndGoTg() {
if (!cart.length) return;
const lines = cart.map((i, n) => {
const pText = i.price > 0 ? i.price + ' ₽' : 'Под заказ';
return (n + 1) + '. ' + i.title + ' (Размер: ' + i.size + ') — ' + pText;
});
const total = cart.reduce((a, b) => a + b.price, 0);
const text = 'Салам, YOU WEAR! Хочу оформить заказ с underground11.ru:\n\n' + lines.join('\n') + '\n\nИтого: ' + total + ' ₽';
navigator.clipboard.writeText(text).catch(() => {});
document.getElementById('copyFeedback').textContent = 'Текст заказа скопирован! Переходим в Telegram...';
setTimeout(() => window.open('t.me', '_blank'), 600);
}
function openSizeGuide() { document.getElementById('sizeModal').classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function calcSize() {
const h = +document.getElementById('heightRange').value;
const w = +document.getElementById('weightRange').value;
document.getElementById('heightVal').textContent = h + ' см';
document.getElementById('weightVal').textContent = w + ' кг';
let res = 'L';
if (h <= 170 && w <= 65) res = 'S';
else if (h <= 178 && w <= 75) res = 'M';
else if (h <= 185 && w <= 88) res = 'L';
else if (h <= 192 && w <= 102) res = 'XL';
else res = '2XL';
document.getElementById('recSizeText').textContent = res;
}
function renderLookbook() {
const grid = document.getElementById('lookbookGrid');
grid.innerHTML = '';
LOOKBOOK.forEach(l => {
const card = el('div', 'look-item');
card.onclick = () => openPhoto(l.img, l.tag + ' — ' + l.item);
const img = el('img');
img.src = l.img;
img.alt = l.tag;
img.loading = 'lazy';
const tagBar = el('div', 'look-tag');
const s1 = el('span', '', l.tag);
const s2 = el('span', '', l.item);
s2.style.color = 'var(--accent)';
tagBar.append(s1, s2);
card.append(img, tagBar);
grid.appendChild(card);
});
}
function openPhoto(src, caption) {
document.getElementById('lightboxImg').src = src;
document.getElementById('lightboxCaption').textContent = caption;
document.getElementById('photoModal').classList.add('open');
}
const BASE_TAGS = [
{ text: '♠ Здесь был Гио Пика', style: 'style-hand' },
{ text: 'КОМИКРАЙМ', style: 'style-stencil' },
{ text: 'DRZ PRODUCTION', style: 'style-stamp' },
{ text: '☮ Underground Rap Clan', style: 'style-glitch' },
{ text: 'СОВЧЕ', style: 'style-neon' },
{ text: 'KAPILANA', style: 'style-gothic' },
{ text: '11 REGION // SYKTYVKAR', style: 'style-stamp' }
];
let wallUser = localStorage.getItem('yw_wall_user') || '';
let savedTags = JSON.parse(localStorage.getItem('yw_wall_tags') || '[]');
let guestTags = [];
function renderWall() {
const canvas = document.getElementById('wallCanvas');
canvas.innerHTML = '';
canvas.appendChild(el('div', 'wall-bg-11', '11'));
const all = [...BASE_TAGS, ...savedTags, ...guestTags];
all.forEach(t => {
canvas.appendChild(el('div', 'tag-item ' + t.style, t.text));
});
updateWallAuthUI();
}
function addWallTag() {
const inp = document.getElementById('wallInput');
const style = document.getElementById('wallStyle').value;
const val = inp.value.trim();
if (!val) return;
if (wallUser) {
savedTags.push({ text: val + ' [' + wallUser + ']', style });
localStorage.setItem('yw_wall_tags', JSON.stringify(savedTags));
} else {
guestTags.push({ text: val, style });
}
inp.value = '';
renderWall();
}
function toggleWallAuth() {
if (wallUser) {
wallUser = '';
localStorage.removeItem('yw_wall_user');
} else {
const nick = prompt('Введи свой ник или @telegram, чтобы закреплять теги на стене:');
if (nick && nick.trim()) {
wallUser = nick.trim();
localStorage.setItem('yw_wall_user', wallUser);
}
}
renderWall();
}
function updateWallAuthUI() {
const btn = document.getElementById('wallAuthBtn');
const hint = document.getElementById('wallModeHint');
const badge = document.getElementById('wallUserBadge');
if (wallUser) {
btn.textContent = 'Выйти';
hint.textContent = 'Режим резидента: твои теги сохраняются на стене.';
badge.textContent = 'АВТОРИЗОВАН: ' + wallUser;
} else {
btn.textContent = 'Войти для сохранения';
hint.textContent = 'Режим гостя: примерь свой тег на стене без регистрации.';
badge.textContent = '';
}
}
function toggleVHS() {
document.body.classList.toggle('vhs-mode');
document.getElementById('vhsToggle').classList.toggle('active');
}
function toggleXray() {
const html = document.documentElement;
const isX = html.getAttribute('data-theme') === 'xray';
html.setAttribute('data-theme', isX ? 'dark' : 'xray');
document.getElementById('xrayToggle').classList.toggle('active');
}
let secretClicks = 0;
let secretTimer = null;
document.getElementById('secretTrigger').addEventListener('click', () => {
secretClicks++;
clearTimeout(secretTimer);
secretTimer = setTimeout(() => { secretClicks = 0; }, 2500);
if (secretClicks >= 5) {
secretClicks = 0;
openVHS();
}
});
let activeTape = VHS_TAPES;
const vhsVideo = document.getElementById('vhsVideo');
function openVHS() {
stopTape(true);
const list = document.getElementById('vhsTapes');
list.innerHTML = '';
VHS_TAPES.forEach(t => {
const b = el('button', 'tape-btn' + (t.id === activeTape.id ? ' active' : ''), t.title);
b.onclick = () => selectVHSTape(t.id);
list.appendChild(b);
});
loadVHSTape(activeTape);
document.getElementById('vhsModal').classList.add('open');
}
function selectVHSTape(id) {
activeTape = VHS_TAPES.find(t => t.id === id);
document.querySelectorAll('.tape-btn').forEach((b, i) => b.classList.toggle('active', i === id));
loadVHSTape(activeTape);
}
function loadVHSTape(tape) {
document.getElementById('vhsOsd').textContent = 'PLAY ▶ ' + tape.title.toUpperCase();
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
renderProducts();
renderLookbook();
renderWall();
updateCartCount();
updateDeckUI();