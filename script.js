const $ = id => document.getElementById(id);

const colors = ['#e9c98a', '#f6f0e4', '#d9637f', '#9fd8c6'];

// Ялинка з вогників
function light(x, y, r) {
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', r);
  c.style.animationDelay = -Math.random() * 4 + 's';
  $('tree').append(c);
}
for (let i = 0; i < 260; i++) {
  const p = i / 260, a = i * 0.47, w = p * 130;
  light(150 + Math.cos(a) * w, 40 + p * 310 + Math.sin(a) * w * 0.18, 1.3 + (Math.sin(a) + 1) * 1.1);
}
[9, 5].forEach(r => light(150, 26, r));

// Сніг і салют
const canvas = $('sky'), ctx = canvas.getContext('2d');
const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
resize();
addEventListener('resize', resize);
const flakes = Array.from({ length: 90 }, () => ({
  x: Math.random() * innerWidth, y: Math.random() * innerHeight,
  r: Math.random() * 2.5 + 1, v: Math.random() + 0.4
}));
let sparks = [];
function firework(x, y) {
  const color = colors[Math.floor(Math.random() * 4)];
  for (let i = 0; i < 60; i++) {
    const a = Math.random() * Math.PI * 2, s = Math.random() * 5 + 1;
    sparks.push({ x, y, dx: Math.cos(a) * s, dy: Math.sin(a) * s, life: 70, color });
  }
}
function dot(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
(function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const f of flakes) {
    f.y += f.v; f.x += Math.sin(f.y / 40) * 0.4;
    if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
    dot(f.x, f.y, f.r, 'rgba(255,255,255,.75)');
  }
  for (const s of sparks) {
    s.x += s.dx; s.y += s.dy; s.dy += 0.05; s.life--;
    dot(s.x, s.y, 2.5, s.color);
  }
  sparks = sparks.filter(s => s.life > 0);
  requestAnimationFrame(draw);
})();
const salute = () => [0, 1, 2, 3, 4].forEach(i => setTimeout(() =>
  firework(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.15 + Math.random() * 0.4)), i * 350));

// Відлік до 2027
const target = new Date(2027, 0, 1);
let counting = Date.now() < target;
function tick() {
  const left = target - Date.now();
  if (left <= 0) {
    $('timer').textContent = '2027-й уже тут!';
    if (counting) { counting = false; salute(); }
    return;
  }
  const t = Math.floor(left / 1000);
  const d = Math.floor(t / 86400), h = Math.floor(t / 3600) % 24;
  const m = Math.floor(t / 60) % 60, s = t % 60;
  $('timer').textContent = `До дива: ${d ? d + ' дн ' : ''}${h} год ${m} хв ${s} с`;
}
tick();
setInterval(tick, 1000);

// Подарунок: відкривається з третього дотику
const wishes = [
  'Хай у тебе буде більше вихідних, коли нікуди не треба бігти.',
  'Бажаю, щоб те, про що ти давно мрієш, нарешті вийшло.',
  'Хай гарні новини приходять частіше, ніж ти їх чекаєш.',
  'Смійся цього року багато. Тобі це дуже личить.',
  'Нехай поруч будуть ті, з ким можна бути собою.'
];
let taps = 0, last = -1;
function newWish() {
  let i;
  do { i = Math.floor(Math.random() * wishes.length); } while (i === last);
  last = i;
  $('wish').textContent = wishes[i];
  salute();
}
$('gift').addEventListener('click', () => {
  const gift = $('gift');
  if (taps >= 3) return;
  taps++;
  gift.classList.remove('shake');
  void gift.offsetWidth;
  if (taps < 3) {
    gift.classList.add('shake');
    $('hint').textContent = taps === 1 ? 'Щось там шарудить… ще разочок' : 'Майже! Останній дотик';
  } else {
    gift.classList.add('open');
    $('hint').textContent = 'З Новим роком!';
    $('note').hidden = false;
    newWish();
  }
});
$('again').addEventListener('click', newWish);
$('tree').addEventListener('click', salute);
