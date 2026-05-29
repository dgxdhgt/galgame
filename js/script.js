// ============================================================
// 星之梦 — 视觉小说引擎 v2.0
// ============================================================

// ---- Character Definitions ----
const CHARACTERS = {
  yuki: {
    name: '雪乃',
    color: '#b8e6ff',
    poses: {
      normal: { src: 'img/characters/yuki_normal.jpg', desc: '立绘-正常' },
      happy:  { src: 'img/characters/yuki_happy.jpg', desc: '立绘-微笑' },
      sad:    { src: 'img/characters/yuki_sad.jpg', desc: '立绘-悲伤' },
      blush:  { src: 'img/characters/yuki_blush.jpg', desc: '立绘-脸红' }
    }
  },
  kaito: {
    name: '海斗',
    color: '#ffcc80',
    poses: {
      normal:  { src: 'img/characters/kaito_normal.jpg', desc: '立绘-正常' },
      smile:   { src: 'img/characters/kaito_normal.jpg', desc: '立绘-微笑' },
      sad:     { src: 'img/characters/kaito_normal.jpg', desc: '立绘-悲伤' },
      serious: { src: 'img/characters/kaito_normal.jpg', desc: '立绘-严肃' }
    }
  },
  hoshino: {
    name: '星野',
    color: '#ff9eb5',
    poses: {
      normal: { src: 'img/characters/hoshino_normal.jpg', desc: '立绘-正常' },
      happy:  { src: 'img/characters/hoshino_happy.jpg', desc: '立绘-开心' },
      wink:   { src: 'img/characters/hoshino_wink.jpg', desc: '立绘-眨眼' }
    }
  },
  narrator: {
    name: '',
    color: '#cccccc',
    poses: { normal: { desc: '旁白' } }
  }
};

// ---- Image Assets ----
const BG_IMAGES = {
  sunset_school: 'img/backgrounds/sunset_school.jpg',
  rooftop_sunset: 'img/backgrounds/rooftop_sunset.jpg',
  library: 'img/backgrounds/library.jpg',
  street_evening: 'img/backgrounds/street_evening.jpg'
};

const imgCache = {};

function preloadImage(src) {
  if (imgCache[src]) return;
  if (!src) return;
  const img = new Image();
  img.src = src;
  imgCache[src] = img;
}

function preloadAllImages() {
  for (const key in BG_IMAGES) preloadImage(BG_IMAGES[key]);
  for (const charId in CHARACTERS) {
    const char = CHARACTERS[charId];
    for (const poseKey in char.poses) {
      preloadImage(char.poses[poseKey].src);
    }
  }
}
const STORY = [
  // ===== Chapter 1: Intro =====
  /*  0 */ { type: 'narrator', text: '——盛夏的傍晚，夕阳将天空染成了温暖的橘红色。' },
  /*  1 */ { type: 'narrator', text: '放学后的校园渐渐安静下来，只剩风吹过树叶的沙沙声。' },
  /*  2 */ { type: 'scene', bg: 'sunset_school' },
  /*  3 */ { type: 'narrator', text: '我独自走在操场上，心里还在想着今天那张不及格的试卷。' },
  /*  4 */ { type: 'dialogue', char: 'kaito', pose: 'normal', text: '唉……数学果然不行啊。' },
  /*  5 */ { type: 'narrator', text: '我叹了口气，在操场边的台阶上坐了下来。' },
  /*  6 */ { type: 'narrator', text: '就在这时——' },
  /*  7 */ { type: 'choice', text: '接下来要怎么做？',
    choices: [
      { text: '去天台吹吹风',   next: 8 },
      { text: '去图书馆自习',   next: 46 },
      { text: '直接回家',       next: 75 }
    ]
  },
  /*  8 */ { type: 'scene', bg: 'rooftop_sunset' },
  /*  9 */ { type: 'narrator', text: '我爬上了通往天台的楼梯，推开了那扇沉重的铁门。' },
  /* 10 */ { type: 'narrator', text: '视野突然开阔起来——整个城市都沐浴在金色的夕阳之中。' },
  /* 11 */ { type: 'narrator', text: '然而，我并不是一个人。' },
  /* 12 */ { type: 'dialogue', char: 'yuki', pose: 'normal', text: '啊……！' },
  /* 13 */ { type: 'narrator', text: '一个女生正站在天台边缘，被我的突然出现吓了一跳。' },
  /* 14 */ { type: 'narrator', text: '那是隔壁班的雪乃——在学校里以"冰山美人"著称的才女。' },
  /* 15 */ { type: 'dialogue', char: 'kaito', pose: 'normal', text: '抱、抱歉，我不知道有人在……' },
  /* 16 */ { type: 'dialogue', char: 'yuki', pose: 'normal', text: '……没关系。' },
  /* 17 */ { type: 'narrator', text: '她的声音比想象中要柔和得多。' },
  /* 18 */ { type: 'narrator', text: '她转过身，似乎想离开。但走了两步，又停了下来。' },
  /* 19 */ { type: 'dialogue', char: 'yuki', pose: 'normal', text: '你是……海斗同学吧？' },
  /* 20 */ { type: 'dialogue', char: 'kaito', pose: 'smile', text: '诶？你认识我？' },
  /* 21 */ { type: 'dialogue', char: 'yuki', pose: 'normal', text: '嗯……你数学考试又没及格吧，我在教师办公室看到你的卷子了。' },
  /* 22 */ { type: 'dialogue', char: 'kaito', pose: 'sad', text: '……真是一针见血啊。' },
  /* 23 */ { type: 'dialogue', char: 'yuki', pose: 'blush', text: '那个……如果不嫌弃的话，我可以教你。' },
  /* 24 */ { type: 'dialogue', char: 'kaito', pose: 'normal', text: '……！？', wait: 500 },
  /* 25 */ { type: 'dialogue', char: 'kaito', pose: 'smile', text: '真的吗？不会太麻烦你？' },
  /* 26 */ { type: 'dialogue', char: 'yuki', pose: 'blush', text: '不会……反正我放学后也没什么事。' },
  /* 27 */ { type: 'narrator', text: '她低着头，夕阳的余晖映在她的侧脸上，泛起淡淡的红晕。' },
  /* 28 */ { type: 'narrator', text: '那一刻，我突然觉得——也许不及格也不是什么坏事。' },
  /* 29 */ { type: 'choice', text: '你如何回应？',
    choices: [
      { text: '那就拜托了！',        next: 30 },
      { text: '果然还是算了……',    next: 40 }
    ]
  },
  /* 30 */ { type: 'narrator', text: '就这样，我和雪乃开始了放学后的补习时光。' },
  /* 31 */ { type: 'scene', bg: 'library' },
  /* 32 */ { type: 'narrator', text: '她讲解得比老师还要清晰，而且——' },
  /* 33 */ { type: 'narrator', text: '每当我不小心走神时，她就会用笔轻轻敲我的头。' },
  /* 34 */ { type: 'dialogue', char: 'yuki', pose: 'happy', text: '专心点。这道题可是必考题哦。' },
  /* 35 */ { type: 'dialogue', char: 'kaito', pose: 'sad', text: '是是是……' },
  /* 36 */ { type: 'narrator', text: '虽然嘴上抱怨，但我心里却觉得这样的时光很温暖。' },
  /* 37 */ { type: 'flag', key: 'route', value: 'yuki' },
  /* 38 */ { type: 'narrator', text: '————就这样，属于我们的故事，才刚刚开始。' },
  /* 39 */ { type: 'ending', id: 'yuki_good', title: '雪乃线 — 星空下的约定', text: 'To be continued...' },
  /* 40 */ { type: 'dialogue', char: 'yuki', pose: 'sad', text: '……是吗。' },
  /* 41 */ { type: 'narrator', text: '她的眼神黯淡了一下，但很快又恢复了平静。' },
  /* 42 */ { type: 'narrator', text: '她转身离开了天台，留下我一个人站在那里。' },
  /* 43 */ { type: 'narrator', text: '我……是不是做了错误的选择？' },
  /* 44 */ { type: 'flag', key: 'route', value: 'alone' },
  /* 45 */ { type: 'ending', id: 'alone', title: '孤独的路', text: '有些相遇，错过了就是一辈子……' },
  /* 46 */ { type: 'scene', bg: 'library' },
  /* 47 */ { type: 'narrator', text: '我走进图书馆，一股书卷气息扑面而来。' },
  /* 48 */ { type: 'narrator', text: '馆里人很少，只有几个埋头苦读的身影。' },
  /* 49 */ { type: 'narrator', text: '我在角落里找了个位置，摊开了课本。' },
  /* 50 */ { type: 'narrator', text: '但那些数字和公式像是天书一样，怎么也看不进去。' },
  /* 51 */ { type: 'dialogue', char: 'hoshino', pose: 'normal', text: '嗨～这不是海斗吗？' },
  /* 52 */ { type: 'narrator', text: '一个清脆的声音传来。我抬头一看——' },
  /* 53 */ { type: 'narrator', text: '是年级里出了名的元气少女，星野。' },
  /* 54 */ { type: 'dialogue', char: 'kaito', pose: 'normal', text: '星野……你怎么也在？' },
  /* 55 */ { type: 'dialogue', char: 'hoshino', pose: 'happy', text: '来还书呀！话说你居然会来图书馆，太阳打西边出来了？' },
  /* 56 */ { type: 'dialogue', char: 'kaito', pose: 'sad', text: '……我被数学打败了，来找找有没有救兵。' },
  /* 57 */ { type: 'dialogue', char: 'hoshino', pose: 'wink', text: '嘻嘻，要不要姐姐教你？' },
  /* 58 */ { type: 'dialogue', char: 'kaito', pose: 'normal', text: '你？你上次月考数学不是才65分吗……' },
  /* 59 */ { type: 'dialogue', char: 'hoshino', pose: 'normal', text: '那、那是发挥失常啦！' },
  /* 60 */ { type: 'choice', text: '要接受星野的帮助吗？',
    choices: [
      { text: '好，一起学习吧',     next: 61 },
      { text: '还是自己看吧',       next: 70 }
    ]
  },
  /* 61 */ { type: 'narrator', text: '于是，我和星野在图书馆里开始了一场"互相帮助"的学习。' },
  /* 62 */ { type: 'narrator', text: '虽然她教得不太靠谱，但有她在身边，连枯燥的数学题都变得有趣了。' },
  /* 63 */ { type: 'dialogue', char: 'hoshino', pose: 'happy', text: '看吧看吧，我其实很厉害的对不对！' },
  /* 64 */ { type: 'dialogue', char: 'kaito', pose: 'smile', text: '是是是，多亏了星野老师。' },
  /* 65 */ { type: 'narrator', text: '她笑得像朵向日葵一样灿烂。' },
  /* 66 */ { type: 'narrator', text: '外面的天色渐渐暗了，但图书馆里的灯光很温暖。' },
  /* 67 */ { type: 'narrator', text: '也许学习什么的并不重要——重要的是，有谁愿意在你身边陪着你。' },
  /* 68 */ { type: 'flag', key: 'route', value: 'hoshino' },
  /* 69 */ { type: 'ending', id: 'hoshino_good', title: '星野线 — 向日葵的约定', text: 'To be continued...' },
  /* 70 */ { type: 'narrator', text: '我婉拒了星野的好意，她撇了撇嘴，蹦蹦跳跳地走了。' },
  /* 71 */ { type: 'narrator', text: '图书馆又恢复了安静，只剩下我的翻书声。' },
  /* 72 */ { type: 'narrator', text: '不知道为什么，心里有点空落落的。' },
  /* 73 */ { type: 'flag', key: 'route', value: 'alone' },
  /* 74 */ { type: 'ending', id: 'alone2', title: '孤独的路', text: '也许应该勇敢一点的……' },
  /* 75 */ { type: 'scene', bg: 'street_evening' },
  /* 76 */ { type: 'narrator', text: '我背着书包走在回家的路上，街道两旁的店铺陆续亮起了灯。' },
  /* 77 */ { type: 'narrator', text: '路过一家宠物店时，我停下了脚步。' },
  /* 78 */ { type: 'narrator', text: '橱窗里，一只小白猫正用它琥珀色的眼睛盯着我。' },
  /* 79 */ { type: 'dialogue', char: 'narrator', text: '……好可爱。' },
  /* 80 */ { type: 'narrator', text: '我把脸贴在玻璃上，和小猫对视着。' },
  /* 81 */ { type: 'narrator', text: '就在这时，旁边传来一声轻笑。' },
  /* 82 */ { type: 'dialogue', char: 'yuki', pose: 'happy', text: '你看起来像个小孩子一样。' },
  /* 83 */ { type: 'narrator', text: '我猛地回头——雪乃正站在旁边，嘴角带着一丝笑意。' },
  /* 84 */ { type: 'dialogue', char: 'kaito', pose: 'sad', text: '雪、雪乃？！你怎么在这……' },
  /* 85 */ { type: 'dialogue', char: 'yuki', pose: 'normal', text: '我家就在附近。倒是你，盯着人家店里的猫看了五分钟了。' },
  /* 86 */ { type: 'dialogue', char: 'kaito', pose: 'blush', text: '你、你看了五分钟？！' },
  /* 87 */ { type: 'dialogue', char: 'yuki', pose: 'blush', text: '……我刚好路过而已！' },
  /* 88 */ { type: 'choice', text: '接下来……',
    choices: [
      { text: '邀请她一起看猫',     next: 89 },
      { text: '尴尬地逃走',         next: 100 }
    ]
  },
  /* 89 */ { type: 'narrator', text: '我鼓起勇气，邀请她一起看猫。' },
  /* 90 */ { type: 'narrator', text: '没想到她竟然答应了。' },
  /* 91 */ { type: 'narrator', text: '于是我们俩并排蹲在宠物店门口，看着那只小猫打哈欠、伸懒腰。' },
  /* 92 */ { type: 'dialogue', char: 'yuki', pose: 'happy', text: '它好可爱……我想养一只。' },
  /* 93 */ { type: 'dialogue', char: 'kaito', pose: 'smile', text: '我也是。不过我妈肯定不同意。' },
  /* 94 */ { type: 'dialogue', char: 'yuki', pose: 'blush', text: '……那，以后我们一起养一只吧。' },
  /* 95 */ { type: 'narrator', text: '她说得很轻，但我还是听到了。' },
  /* 96 */ { type: 'narrator', text: '晚风吹过，她的发梢轻轻飘起。' },
  /* 97 */ { type: 'narrator', text: '那一刻，我觉得这只小猫简直是月老派来的信使。' },
  /* 98 */ { type: 'flag', key: 'route', value: 'yuki' },
  /* 99 */ { type: 'ending', id: 'yuki_cat', title: '雪乃线 — 猫咪的牵线', text: 'To be continued...' },
  /* 100 */ { type: 'narrator', text: '我的脸一下子红了，找了个借口匆匆逃走。' },
  /* 101 */ { type: 'narrator', text: '跑到拐角处，我才停下来喘了口气。' },
  /* 102 */ { type: 'narrator', text: '回头看了一眼，雪乃还站在原地，似乎在看我的背影。' },
  /* 103 */ { type: 'narrator', text: '……我真是个胆小鬼。' },
  /* 104 */ { type: 'flag', key: 'route', value: 'alone' },
  /* 105 */ { type: 'ending', id: 'alone3', title: '胆小鬼', text: '如果当时能再勇敢一点……' },
  /* 106 */ { type: 'narrator', text: '— 剧本结束 —' },
  /* 107 */ { type: 'narrator', text: '感谢游玩《星之梦》！' }
];

// ---- Game State ----
const game = {
  currentLine: 0,
  flags: {},
  history: [],
  isAuto: false,
  isSkipping: false,
  isChoiceActive: false,
  bgmPlaying: false,
  currentBg: null,
  currentChar: null,
  saveSlots: JSON.parse(localStorage.getItem('galgame_saves') || '{}'),
  _save() { localStorage.setItem('galgame_saves', JSON.stringify(this.saveSlots)); }
};

// ---- Canvas ----
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
let canvasW, canvasH;

function resizeCanvas() {
  const rect = document.getElementById('game-container').getBoundingClientRect();
  canvasW = canvas.width = rect.width;
  canvasH = canvas.height = rect.height;
}
window.addEventListener('resize', resizeCanvas);

// ---- Particle System ----
let particles = [];

function spawnParticles(bg) {
  particles = [];
  const count = bg === 'street_evening' ? 12 : 8;
  for (let i = 0; i < count; i++) {
    const p = {};
    p.x = Math.random() * canvasW;
    p.y = Math.random() * canvasH;
    p.size = 1 + Math.random() * 2;
    p.speedY = 0.2 + Math.random() * 0.4;
    p.speedX = (Math.random() - 0.5) * 0.3;
    p.alpha = 0.3 + Math.random() * 0.6;
    p.type = bg === 'street_evening' ? 'star' : 'light';
    particles.push(p);
  }
}

function updateParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.y += p.speedY;
    p.x += p.speedX;
    p.alpha += (0.5 + Math.sin(Date.now() * 0.001 + i) * 0.3 - p.alpha) * 0.02;
    if (p.y > canvasH) { p.y = -5; p.x = Math.random() * canvasW; }
  }
}

function drawParticles() {
  for (const p of particles) {
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.type === 'star' ? '#fff' : 'rgba(255,240,200,0.6)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * (p.type === 'star' ? 1 : 1.5), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// ---- Vignette Overlay ----
function drawVignette() {
  const grad = ctx.createRadialGradient(canvasW * 0.5, canvasH * 0.5, canvasH * 0.3, canvasW * 0.5, canvasH * 0.5, canvasH * 0.9);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvasW, canvasH);
}

// ---- Fade Transition ----
function applyFade(callback) {
  const overlay = document.createElement('div');
  overlay.className = 'fade-overlay';
  overlay.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;background:#000;z-index:50;pointer-events:none;opacity:0;transition:opacity 0.4s;';
  document.getElementById('game-container').appendChild(overlay);
  requestAnimationFrame(() => { overlay.style.opacity = '1'; });
  setTimeout(() => {
    if (callback) callback();
    overlay.style.opacity = '0';
    setTimeout(() => overlay.remove(), 400);
  }, 400);
}

// ---- Background Image Loading ----
function drawBackground(bgId) {
  const src = BG_IMAGES[bgId];
  if (!src) return;
  if (imgCache[src] && imgCache[src].complete && imgCache[src].naturalWidth > 0) {
    ctx.drawImage(imgCache[src], 0, 0, canvasW, canvasH);
  } else {
    preloadImage(src);
    const fallbackGrad = ctx.createLinearGradient(0, 0, 0, canvasH);
    fallbackGrad.addColorStop(0, '#1a1a2e');
    fallbackGrad.addColorStop(1, '#16213e');
    ctx.fillStyle = fallbackGrad;
    ctx.fillRect(0, 0, canvasW, canvasH);
  }
}

// ---- Character Drawing ----
function drawCharacter(charId, pose) {
  const char = CHARACTERS[charId];
  if (!char || charId === 'narrator') return;
  const poseKey = pose || 'normal';
  const poseData = char.poses[poseKey];
  if (!poseData || !poseData.src) return;
  const img = imgCache[poseData.src];
  if (img && img.complete && img.naturalWidth > 0) {
    const ch = canvasH;
    const cw = canvasW;
    const ih = img.naturalHeight;
    const iw = img.naturalWidth;
    const scale = (ch * 0.85) / ih;
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = ch - dh - 20;
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.shadowColor = 'rgba(0,0,0,0.2)';
    ctx.shadowBlur = 20;
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
  } else {
    preloadImage(poseData.src);
    ctx.save();
    ctx.globalAlpha = 0.92;
    const sx = canvasW / 2;
    const sy = canvasH / 2 - 40;
    const s = Math.min(canvasW / 1280, canvasH / 720);
    const hr = 52 * s;
    ctx.fillStyle = 'rgba(60, 70, 120, 0.5)';
    ctx.beginPath();
    ctx.ellipse(sx, sy + 20 * s, hr * 0.3, hr * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(200, 200, 220, 0.3)';
    ctx.beginPath();
    ctx.ellipse(sx, sy - 10 * s, hr * 0.5, hr * 0.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  game.currentChar = charId;
}

// ---- Main Render ----
function renderScene(bg, charId, pose) {
  ctx.clearRect(0, 0, canvasW, canvasH);
  if (bg) drawBackground(bg);
  if (charId && charId !== 'narrator') drawCharacter(charId, pose);
  drawVignette();
  drawParticles();
}

// ---- Dialogue Display ----
const dialogueText = document.getElementById('dialogue-text');
const speakerName = document.getElementById('speaker-name');
const nextIndicator = document.getElementById('next-indicator');
const choiceContainer = document.getElementById('choice-container');

let isAnimating = false;
let animTimer = null;
let fullText = '';
let charIndex = 0;
let advanceCallback = null;

function typeWriter(text, callback) {
  fullText = text;
  charIndex = 0;
  dialogueText.textContent = '';
  isAnimating = true;
  nextIndicator.style.display = 'none';
  advanceCallback = callback || null;
  if (game.isSkipping) {
    dialogueText.textContent = text;
    isAnimating = false;
    nextIndicator.style.display = 'block';
    if (advanceCallback) advanceCallback();
    advanceCallback = null;
    return;
  }
  const speed = game.isAuto ? 18 : 28;
  if (animTimer) clearInterval(animTimer);
  animTimer = setInterval(() => {
    if (charIndex < fullText.length) {
      dialogueText.textContent += fullText[charIndex];
      charIndex++;
    } else {
      clearInterval(animTimer); animTimer = null;
      isAnimating = false;
      nextIndicator.style.display = 'block';
      if (advanceCallback) { const cb = advanceCallback; advanceCallback = null; cb(); }
    }
  }, speed);
}

function skipAnimation() {
  if (animTimer) { clearInterval(animTimer); animTimer = null; }
  dialogueText.textContent = fullText;
  isAnimating = false;
  nextIndicator.style.display = 'block';
  if (advanceCallback) { const cb = advanceCallback; advanceCallback = null; cb(); }
}

function showDialogue(charId, text, pose, wait) {
  const char = CHARACTERS[charId];
  speakerName.textContent = char && char.name ? char.name : '';
  speakerName.style.color = char && char.color ? char.color : '#ccc';
  choiceContainer.style.display = 'none';
  choiceContainer.innerHTML = '';
  renderScene(game.currentBg, charId, pose || 'normal');
  document.getElementById('quick-menu').style.bottom = '210px';
  typeWriter(text, () => { if (wait) setTimeout(() => advanceLine(), wait); });
}

function showNarrator(text) {
  speakerName.textContent = '';
  choiceContainer.style.display = 'none';
  choiceContainer.innerHTML = '';
  renderScene(game.currentBg, null, null);
  typeWriter(text);
}

function showChoices(choiceData) {
  isAnimating = false;
  if (animTimer) { clearInterval(animTimer); animTimer = null; }
  nextIndicator.style.display = 'none';
  choiceContainer.style.display = 'flex';
  choiceContainer.innerHTML = '';
  game.isChoiceActive = true;
  for (const c of choiceData.choices) {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = c.text;
    btn.addEventListener('click', () => {
      game.isChoiceActive = false;
      choiceContainer.style.display = 'none';
      game.currentLine = c.next;
      game.history.push({ type: 'choice', selected: c.text, index: c.next });
      advanceLine();
    });
    choiceContainer.appendChild(btn);
  }
}

function showEnding(ending) {
  isAnimating = false;
  if (animTimer) { clearInterval(animTimer); animTimer = null; }
  speakerName.textContent = '';
  dialogueText.textContent = '';
  nextIndicator.style.display = 'none';
  choiceContainer.style.display = 'none';
  document.getElementById('quick-menu').style.bottom = '30px';
  ctx.clearRect(0, 0, canvasW, canvasH);
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.fillRect(0, 0, canvasW, canvasH);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 100; i++) {
    ctx.globalAlpha = 0.2 + Math.random() * 0.8;
    ctx.beginPath();
    ctx.arc(Math.random() * canvasW, Math.random() * canvasH, Math.random() * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const glowGrad = ctx.createRadialGradient(canvasW / 2, canvasH / 2 - 30, 10, canvasW / 2, canvasH / 2 - 30, 200);
  glowGrad.addColorStop(0, 'rgba(100,150,255,0.15)');
  glowGrad.addColorStop(1, 'rgba(100,150,255,0)');
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(canvasW / 2, canvasH / 2 - 30, 200, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#7bf';
  ctx.shadowColor = 'rgba(100,150,255,0.5)';
  ctx.shadowBlur = 20;
  ctx.font = `bold ${Math.min(34, canvasW / 28)}px "GameFont", "Microsoft YaHei", sans-serif`;
  ctx.fillText(ending.title, canvasW / 2, canvasH / 2 - 50);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ddd';
  ctx.font = `${Math.min(18, canvasW / 38)}px "GameFont", "Microsoft YaHei", sans-serif`;
  ctx.fillText(ending.text, canvasW / 2, canvasH / 2 + 25);
  ctx.fillStyle = '#888';
  ctx.font = `${Math.min(14, canvasW / 45)}px "GameFont", "Microsoft YaHei", sans-serif`;
  ctx.fillText('— 感谢游玩 —', canvasW / 2, canvasH / 2 + 85);
  ctx.fillStyle = '#666';
  ctx.font = `${Math.min(12, canvasW / 50)}px "GameFont", "Microsoft YaHei", sans-serif`;
  ctx.fillText('点击返回标题画面', canvasW / 2, canvasH / 2 + 130);
  const clickHandler = () => { document.removeEventListener('click', clickHandler); goToTitle(); };
  setTimeout(() => document.addEventListener('click', clickHandler), 1000);
}

function showSceneChange(bg) {
  game.currentBg = bg;
  spawnParticles(bg);
  renderScene(bg, null, null);
}

// ---- Main Script Engine ----
let autoTimer = null;

function advanceLine() {
  if (game.isChoiceActive) return;
  const line = STORY[game.currentLine];
  if (!line) { goToTitle(); return; }
  game.history.push(line);
  game.currentLine++;
  switch (line.type) {
    case 'dialogue': showDialogue(line.char, line.text, line.pose, line.wait || 0); break;
    case 'narrator': showNarrator(line.text); break;
    case 'scene': applyFade(() => { showSceneChange(line.bg); advanceLine(); }); return;
    case 'choice': showChoices(line); return;
    case 'flag': game.flags[line.key] = line.value; advanceLine(); return;
    case 'ending': showEnding(line); return;
    default: advanceLine(); return;
  }
  if (game.isAuto && !game.isChoiceActive) {
    if (autoTimer) clearTimeout(autoTimer);
    autoTimer = setTimeout(() => { if (!isAnimating) advanceLine(); }, 2200);
  }
}

// ---- Click to Advance ----
document.getElementById('dialogue-box').addEventListener('click', () => {
  if (game.isChoiceActive) return;
  if (isAnimating) { skipAnimation(); return; }
  advanceLine();
});

// ---- Keyboard Support ----
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    if (game.isChoiceActive) return;
    if (isAnimating) { skipAnimation(); return; }
    advanceLine();
  }
  if (e.key === 'Escape') {
    if (document.getElementById('system-menu').classList.contains('active')) { resumeGame(); }
    else if (document.getElementById('save-load-menu').classList.contains('active')) { closeSaveLoad(); }
    else if (document.getElementById('game-screen').classList.contains('active')) { showSystemMenu(); }
  }
});

// ---- Title Screen ----
const titleScreen = document.getElementById('title-screen');
const gameScreen = document.getElementById('game-screen');
const systemMenuEl = document.getElementById('system-menu');
const saveLoadMenuEl = document.getElementById('save-load-menu');

function startGame() {
  titleScreen.classList.remove('active');
  gameScreen.classList.add('active');
  game.currentLine = 0;
  game.flags = {};
  game.history = [];
  game.currentBg = null;
  game.currentChar = null;
  game.isChoiceActive = false;
  particles = [];
  resizeCanvas();
  advanceLine();
}

function goToTitle() {
  if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
  game.isAuto = false;
  game.isSkipping = false;
  systemMenuEl.classList.remove('active');
  saveLoadMenuEl.classList.remove('active');
  if (gameScreen.classList.contains('active')) gameScreen.classList.remove('active');
  titleScreen.classList.add('active');
}

function showSystemMenu() { systemMenuEl.classList.add('active'); }
function resumeGame() { systemMenuEl.classList.remove('active'); saveLoadMenuEl.classList.remove('active'); }
function closeSaveLoad() { saveLoadMenuEl.classList.remove('active'); }

// ---- Save/Load System ----
function saveGame() {
  const slots = Object.keys(game.saveSlots).length;
  const slotId = `slot_${slots + 1}`;
  if (slots >= 10) {
    renderSaveSlots('overwrite');
    return;
  }
  game.saveSlots[slotId] = {
    line: game.currentLine, flags: { ...game.flags },
    bg: game.currentBg, char: game.currentChar,
    date: new Date().toLocaleString('zh-CN'),
    history: [...game.history]
  };
  game._save();
  showSaveMenu();
}

function showSaveMenu() {
  document.getElementById('save-load-title').textContent = '保存游戏';
  renderSaveSlots('save');
  systemMenuEl.classList.remove('active');
  saveLoadMenuEl.classList.add('active');
}

function showLoadMenu() {
  document.getElementById('save-load-title').textContent = '读取存档';
  renderSaveSlots('load');
  systemMenuEl.classList.remove('active');
  saveLoadMenuEl.classList.add('active');
}

function renderSaveSlots(mode) {
  const container = document.getElementById('save-slots');
  container.innerHTML = '';
  for (let i = 1; i <= 10; i++) {
    const slotId = `slot_${i}`;
    const data = game.saveSlots[slotId];
    const btn = document.createElement('button');
    btn.className = 'slot-btn';
    btn.innerHTML = data
      ? `<span class="slot-label">存档 ${i}</span><span class="slot-date">${data.date}</span>`
      : `<span class="slot-label">存档 ${i}</span><span class="slot-date">— 空 —</span>`;
    btn.addEventListener('click', () => {
      if (mode === 'save' || mode === 'overwrite') {
        game.saveSlots[slotId] = {
          line: game.currentLine, flags: { ...game.flags },
          bg: game.currentBg, char: game.currentChar,
          date: new Date().toLocaleString('zh-CN'),
          history: [...game.history]
        };
        game._save();
        renderSaveSlots(mode);
      } else if (data) {
        game.currentLine = data.line;
        game.flags = { ...data.flags };
        game.currentBg = data.bg;
        game.currentChar = data.char;
        game.history = [...data.history];
        game.isChoiceActive = false;
        titleScreen.classList.remove('active');
        gameScreen.classList.add('active');
        saveLoadMenuEl.classList.remove('active');
        systemMenuEl.classList.remove('active');
        particles = [];
        resizeCanvas();
        advanceLine();
      }
    });
    container.appendChild(btn);
  }
}

function toggleAutoPlay() {
  game.isAuto = !game.isAuto;
  if (game.isAuto) game.isSkipping = false;
  else { if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; } }
}

function toggleSkip() {
  game.isSkipping = !game.isSkipping;
  if (game.isSkipping) { game.isAuto = false; if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; } }
}

function toggleMusic() { game.bgmPlaying = !game.bgmPlaying; }

// ---- Animation Loop ----
function animationLoop() {
  if (game.currentBg && gameScreen.classList.contains('active')) {
    updateParticles();
    if (particles.length > 0) {
      ctx.clearRect(0, 0, canvasW, canvasH);
      if (game.currentBg) drawBackground(game.currentBg);
      drawVignette();
      drawParticles();
      if (game.currentChar && game.currentChar !== 'narrator') {
        for (let i = game.history.length - 1; i >= 0; i--) {
          const h = game.history[i];
          if (h.type === 'dialogue' && h.char === game.currentChar) {
            drawCharacter(h.char, h.pose || 'normal');
            break;
          }
        }
      }
    }
  }
  requestAnimationFrame(animationLoop);
}
animationLoop();

// ---- Init ----
resizeCanvas();
preloadAllImages();