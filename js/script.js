// ============================================================
// 星之梦 — 视觉小说引擎 v2.0
// ============================================================

// ---- Character Definitions ----
const CHARACTERS = {
  yuki: {
    name: '雪乃',
    color: '#b8e6ff',
    poses: {
      normal:  { src: 'img/characters/yuki_normal.jpg', desc: '立绘-正常' },
      happy:   { src: 'img/characters/yuki_happy.jpg',  desc: '立绘-微笑' },
      sad:     { src: 'img/characters/yuki_sad.jpg',    desc: '立绘-悲伤' },
      blush:   { src: 'img/characters/yuki_blush.jpg',  desc: '立绘-脸红' },
      casual:       { src: 'img/characters/yuki_normal.jpg',       desc: '便装-立绘' },
      casual_happy: { src: 'img/characters/yuki_happy.jpg', desc: '便装-开心' },
      casual_blush: { src: 'img/characters/yuki_blush.jpg', desc: '便装-脸红' },
      yukata:       { src: 'img/characters/yuki_yukata.jpg',       desc: '浴衣-立绘' },
      yukata_blush: { src: 'img/characters/yuki_yukata_blush.jpg', desc: '浴衣-脸红' },
      yukata_happy: { src: 'img/characters/yuki_yukata.jpg', desc: '浴衣-开心' }
    }
  },
  kaito: {
    name: '海斗',
    color: '#ffcc80',
    poses: {
      normal:  { src: 'img/characters/kaito_normal.jpg',  desc: '立绘-正常' },
      smile:   { src: 'img/characters/kaito_smile.jpg',   desc: '立绘-微笑' },
      sad:     { src: 'img/characters/kaito_sad.jpg',     desc: '立绘-悲伤' },
      serious: { src: 'img/characters/kaito_serious.jpg', desc: '立绘-严肃' },
      blush:   { src: 'img/characters/kaito_blush.jpg',   desc: '立绘-脸红' },
      casual:       { src: 'img/characters/kaito_casual.jpg',       desc: '便装-立绘' },
      casual_smile: { src: 'img/characters/kaito_casual_smile.jpg', desc: '便装-微笑' },
      casual_sad:   { src: 'img/characters/kaito_casual_sad.jpg',   desc: '便装-悲伤' }
    }
  },
  hoshino: {
    name: '星野',
    color: '#ff9eb5',
    poses: {
      normal: { src: 'img/characters/hoshino_normal.jpg', desc: '立绘-正常' },
      happy:  { src: 'img/characters/hoshino_happy.jpg', desc: '立绘-开心' },
      blush:  { src: 'img/characters/hoshino_happy.jpg', desc: '立绘-脸红' },
      wink:   { src: 'img/characters/hoshino_wink.jpg',   desc: '立绘-眨眼' },
      casual:       { src: 'img/characters/hoshino_casual.jpg',       desc: '便装-立绘' },
      casual_happy: { src: 'img/characters/hoshino_casual_happy.jpg', desc: '便装-开心' },
      casual_blush: { src: 'img/characters/hoshino_casual_blush.jpg', desc: '便装-脸红' }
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
  street_evening: 'img/backgrounds/street_evening.jpg',
  classroom_day: 'img/backgrounds/classroom_day.jpg',
  night_festival: 'img/backgrounds/night_festival.jpg',
  cherry_street: 'img/backgrounds/cherry_street.jpg'
};

const imgCache = {};

// ---- Chroma-key processing for character JPEGs (remove white backgrounds) ----
const processedCharCache = {};

function getProcessedCharacterImage(img, threshold) {
  const key = img.src || '';
  if (processedCharCache[key]) return processedCharCache[key];
  const oc = document.createElement('canvas');
  oc.width = img.naturalWidth;
  oc.height = img.naturalHeight;
  const octx = oc.getContext('2d');
  octx.drawImage(img, 0, 0);
  const imageData = octx.getImageData(0, 0, oc.width, oc.height);
  const data = imageData.data;
  const t = threshold || 235;
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const minChannel = Math.min(r, g, b);
    const whiteness = Math.max(r, g, b);
    if (whiteness < 200) continue;
    if (minChannel > t) {
      data[i + 3] = 0;
    } else if (minChannel > t - 20) {
      data[i + 3] = Math.round(255 * (t - minChannel) / 20);
    }
  }
  octx.putImageData(imageData, 0, 0);
  processedCharCache[key] = oc;
  return oc;
}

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
  /* 39 */ { type: 'redirect', target: 108 }, // → 第二章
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
  /* 69 */ { type: 'redirect', target: 141 }, // → 第二章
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
  /* 99 */ { type: 'redirect', target: 179 }, // → 第二章
  /* 100 */ { type: 'narrator', text: '我的脸一下子红了，找了个借口匆匆逃走。' },
  /* 101 */ { type: 'narrator', text: '跑到拐角处，我才停下来喘了口气。' },
  /* 102 */ { type: 'narrator', text: '回头看了一眼，雪乃还站在原地，似乎在看我的背影。' },
  /* 103 */ { type: 'narrator', text: '……我真是个胆小鬼。' },
  /* 104 */ { type: 'flag', key: 'route', value: 'alone' },
  /* 105 */ { type: 'ending', id: 'alone3', title: '胆小鬼', text: '如果当时能再勇敢一点……' },
  /* 106 */ { type: 'narrator', text: '— 剧本结束 —' },
  /* 107 */ { type: 'narrator', text: '感谢游玩《星之梦》！' },
  // ===== Chapter 2: Yuki Route — 星空下的约定 =====
  /* 108 */ { type: 'chapter', title: '第二章', subtitle: '星空下的约定' },
  /* 109 */ { type: 'scene', bg: 'classroom_day' },
  /* 110 */ { type: 'narrator', text: '每天放学后，我都会在空教室里等她。' },
  /* 111 */ { type: 'dialogue', char: 'yuki', pose: 'casual_happy', text: '你最近的成绩进步了不少呢。' },
  /* 112 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '那当然，因为老师教得好呀。' },
  /* 113 */ { type: 'narrator', text: '她听了，脸上露出了开心的笑容。' },
  /* 114 */ { type: 'narrator', text: '那一瞬间，我的心跳漏了一拍。' },
  /* 115 */ { type: 'dialogue', char: 'yuki', pose: 'casual_blush', text: '那、那个……这个周末，有夏日祭典……' },
  /* 116 */ { type: 'dialogue', char: 'yuki', pose: 'casual_blush', text: '你……愿意一起去吗？' },
  /* 117 */ { type: 'dialogue', char: 'kaito', pose: 'casual', text: '……！', wait: 500 },
  /* 118 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '当然，我很乐意。' },
  /* 119 */ { type: 'narrator', text: '她低着头，嘴角却藏不住笑意。' },
  /* 120 */ { type: 'scene', bg: 'night_festival' },
  /* 121 */ { type: 'narrator', text: '祭典的那天夜晚，街道上挂满了灯笼，人群熙熙攘攘。' },
  /* 122 */ { type: 'narrator', text: '雪乃穿着一件淡蓝色的浴衣，美得让人移不开眼。' },
  /* 123 */ { type: 'dialogue', char: 'yuki', pose: 'yukata_blush', text: '……别一直盯着看啦，好害羞的。' },
  /* 124 */ { type: 'dialogue', char: 'kaito', pose: 'blush', text: '抱、抱歉……因为你太漂亮了。' },
  /* 125 */ { type: 'narrator', text: '我们一起捞金鱼、吃苹果糖、看烟花。' },
  /* 126 */ { type: 'flash', color: 'rgba(255,255,255,0.8)', duration: 300 },
  /* 127 */ { type: 'narrator', text: '砰——！巨大的烟花在夜空中绽放，照亮了她的侧脸。' },
  /* 128 */ { type: 'shake', intensity: 4, duration: 400 },
  /* 129 */ { type: 'narrator', text: '在烟花的轰鸣声中，我鼓起了一生的勇气。' },
  /* 130 */ { type: 'dialogue', char: 'kaito', pose: 'casual', text: '雪乃……我有话想对你说。' },
  /* 131 */ { type: 'dialogue', char: 'yuki', pose: 'yukata', text: '……嗯？' },
  /* 132 */ { type: 'dialogue', char: 'kaito', pose: 'casual', text: '我喜欢你。不是因为补习，不是因为感激……' },
  /* 133 */ { type: 'dialogue', char: 'kaito', pose: 'casual', text: '而是因为我跟你在一起的时候，心里总是暖暖的。' },
  /* 134 */ { type: 'narrator', text: '烟花在空中绽放，她的眼中闪着泪光。' },
  /* 135 */ { type: 'dialogue', char: 'yuki', pose: 'yukata_happy', text: '……笨蛋。我也喜欢你啊。' },
  /* 136 */ { type: 'flash', color: 'rgba(255,200,100,0.3)', duration: 500 },
  /* 137 */ { type: 'narrator', text: '——在漫天的星光与烟花下，我们紧紧相拥。' },
  /* 138 */ { type: 'narrator', text: '这一刻，所有的犹豫和不安都烟消云散。' },
  /* 139 */ { type: 'flag', key: 'route', value: 'yuki_end' },
  /* 140 */ { type: 'ending', id: 'yuki_true', title: '星空下的约定', text: '两颗心在烟花中紧紧相连，永不分离。' },
  // ===== Chapter 2: Hoshino Route — 向日葵的约定 =====
  /* 141 */ { type: 'chapter', title: '第二章', subtitle: '向日葵的约定' },
  /* 142 */ { type: 'scene', bg: 'library' },
  /* 143 */ { type: 'narrator', text: '自从那天之后，我和星野经常在图书馆一起学习。' },
  /* 144 */ { type: 'dialogue', char: 'hoshino', pose: 'casual_happy', text: '看吧看吧！我教你的那道题做对了没有！' },
  /* 145 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '是是是，星野老师最厉害了。' },
  /* 146 */ { type: 'narrator', text: '她得意洋洋地翘起了嘴角，像一只骄傲的小猫。' },
  /* 147 */ { type: 'narrator', text: '和她在一起的时光总是那么轻松愉快。' },
  /* 148 */ { type: 'dialogue', char: 'hoshino', pose: 'casual', text: '对了对了，这周末有空吗？' },
  /* 149 */ { type: 'dialogue', char: 'kaito', pose: 'normal', text: '有空倒是……怎么了？' },
  /* 150 */ { type: 'dialogue', char: 'hoshino', pose: 'casual_happy', text: '我知道一个超棒的向日葵花田！一起去看吧！' },
  /* 151 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '好啊，反正周末也没事。' },
  /* 152 */ { type: 'scene', bg: 'cherry_street' },
  /* 153 */ { type: 'narrator', text: '周末，阳光明媚。星野带我来到了一片金色的花田。' },
  /* 154 */ { type: 'narrator', text: '数不清的向日葵在阳光下熠熠生辉，像是大地的太阳。' },
  /* 155 */ { type: 'dialogue', char: 'hoshino', pose: 'casual_happy', text: '怎么样！很漂亮吧！' },
  /* 156 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '嗯……不过你笑得比向日葵还灿烂哦。' },
  /* 157 */ { type: 'dialogue', char: 'hoshino', pose: 'casual', text: '……！', wait: 600 },
  /* 158 */ { type: 'dialogue', char: 'hoshino', pose: 'casual_happy', text: '哎呀，你今天怎么这么会说话～♪' },
  /* 159 */ { type: 'narrator', text: '她在花田间奔跑，笑声如银铃般清脆。' },
  /* 160 */ { type: 'narrator', text: '我看着她，心里涌起一股说不清的情感。' },
  /* 161 */ { type: 'dialogue', char: 'hoshino', pose: 'casual', text: '海斗……你知道吗？' },
  /* 162 */ { type: 'dialogue', char: 'hoshino', pose: 'casual_blush', text: '向日葵的花语是——"沉默的爱"。' },
  /* 163 */ { type: 'dialogue', char: 'kaito', pose: 'casual', text: '……诶？' },
  /* 164 */ { type: 'narrator', text: '她转过身，背对着金色的花海，脸微微泛红。' },
  /* 165 */ { type: 'dialogue', char: 'hoshino', pose: 'casual_blush', text: '我啊……一直都喜欢你。从很久以前就开始了。' },
  /* 166 */ { type: 'dialogue', char: 'hoshino', pose: 'casual_blush', text: '虽然我平时总是嘻嘻哈哈的，但这种话……说出来还是好紧张。' },
  /* 167 */ { type: 'dialogue', char: 'kaito', pose: 'casual', text: '星野……', wait: 500 },
  /* 168 */ { type: 'narrator', text: '风吹过花田，金色的波浪在我们之间起伏。' },
  /* 169 */ { type: 'narrator', text: '我走上前一步，握住了她的手。' },
  /* 170 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '我也喜欢你。从在图书馆那天起，我就知道了。' },
  /* 171 */ { type: 'narrator', text: '她抬起头，眼中闪着惊喜的光芒。' },
  /* 172 */ { type: 'dialogue', char: 'hoshino', pose: 'casual_happy', text: '真的吗？！太好了——！' },
  /* 173 */ { type: 'narrator', text: '她开心地跳了起来，然后紧紧抱住了我。' },
  /* 174 */ { type: 'flash', color: 'rgba(255,220,100,0.3)', duration: 400 },
  /* 175 */ { type: 'narrator', text: '——在金色的向日葵花田中，两颗年轻的心终于彼此靠近。' },
  /* 176 */ { type: 'narrator', text: '她的笑容，比那天的阳光还要耀眼。' },
  /* 177 */ { type: 'flag', key: 'route', value: 'hoshino_end' },
  /* 178 */ { type: 'ending', id: 'hoshino_true', title: '向日葵的约定', text: '你的笑容，是这世上最灿烂的阳光。' },
  // ===== Chapter 2: Yuki Cat Route — 猫咪的牵线 =====
  /* 179 */ { type: 'chapter', title: '第二章', subtitle: '猫咪的牵线' },
  /* 180 */ { type: 'scene', bg: 'street_evening' },
  /* 181 */ { type: 'narrator', text: '自从那天在宠物店遇到雪乃之后，我们经常在那里"偶遇"。' },
  /* 182 */ { type: 'narrator', text: '那只小白猫还在橱窗里，每次看到我们就喵喵叫。' },
  /* 183 */ { type: 'dialogue', char: 'yuki', pose: 'casual_happy', text: '它好像认识我们了呢。' },
  /* 184 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '因为它知道我们是它的忠实粉丝呀。' },
  /* 185 */ { type: 'narrator', text: '有一天，宠物店的老板走了出来。' },
  /* 186 */ { type: 'narrator', text: '他说：还没有人要领养这只小猫呢。' },
  /* 187 */ { type: 'dialogue', char: 'yuki', pose: 'casual', text: '！真的可以吗？' },
  /* 188 */ { type: 'dialogue', char: 'yuki', pose: 'casual', text: '但是……我家不太方便养宠物……' },
  /* 189 */ { type: 'narrator', text: '她低下头，眼神黯淡了一下。' },
  /* 190 */ { type: 'dialogue', char: 'kaito', pose: 'casual', text: '那、那个……如果……' },
  /* 191 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '如果你愿意的话，我们可以一起养。我租的公寓允许养宠物。' },
  /* 192 */ { type: 'dialogue', char: 'yuki', pose: 'casual', text: '……！真的吗？' },
  /* 193 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '嗯。这样你也可以随时来看它。' },
  /* 194 */ { type: 'dialogue', char: 'yuki', pose: 'casual_happy', text: '那……那太好了！' },
  /* 195 */ { type: 'narrator', text: '她的笑容比夕阳还要温暖。' },
  /* 196 */ { type: 'flash', color: 'rgba(255,200,150,0.3)', duration: 300 },
  /* 197 */ { type: 'narrator', text: '于是，我们成了那只小白猫的共同监护人。' },
  /* 198 */ { type: 'scene', bg: 'classroom_day' },
  /* 199 */ { type: 'narrator', text: '我们给它取名叫"小星"，因为它琥珀色的眼睛像星星一样闪亮。' },
  /* 200 */ { type: 'narrator', text: '每天放学后，雪乃都会来我家一起照顾小星。' },
  /* 201 */ { type: 'narrator', text: '看着小星在我们脚边打滚、撒娇，我们相视而笑。' },
  /* 202 */ { type: 'dialogue', char: 'yuki', pose: 'casual_blush', text: '海斗……谢谢你愿意和我一起养小星。' },
  /* 203 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '我才要谢谢你。因为有你在，我的生活变得不一样了。' },
  /* 204 */ { type: 'dialogue', char: 'yuki', pose: 'casual', text: '……诶？' },
  /* 205 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '我啊……以前从来没想过，会和一个人这样分享日常。' },
  /* 206 */ { type: 'dialogue', char: 'kaito', pose: 'casual_smile', text: '但是和你在一起的时候，我觉得这就是我想要的未来。' },
  /* 207 */ { type: 'narrator', text: '小星在旁边喵了一声，仿佛在为我们加油。' },
  /* 208 */ { type: 'dialogue', char: 'yuki', pose: 'casual_blush', text: '我……我也一样。' },
  /* 209 */ { type: 'dialogue', char: 'yuki', pose: 'casual_happy', text: '我喜欢你，海斗。' },
  /* 210 */ { type: 'narrator', text: '她轻声说出了那句话，眼神温柔得像月光。' },
  /* 211 */ { type: 'narrator', text: '我轻轻握住了她的手，小星在我们的脚边蹭来蹭去。' },
  /* 212 */ { type: 'flash', color: 'rgba(255,200,150,0.3)', duration: 400 },
  /* 213 */ { type: 'narrator', text: '——这只小猫，真的是月老派来的信使呢。' },
  /* 214 */ { type: 'narrator', text: '从那天起，我们三个成了一家人。' },
  /* 215 */ { type: 'flag', key: 'route', value: 'yuki_cat_end' },
  /* 216 */ { type: 'ending', id: 'yuki_cat_true', title: '猫咪的牵线', text: '你、我和小星，三个一起的未来。' },
  /* 217 */ { type: 'narrator', text: '— 剧本结束 —' },
  /* 218 */ { type: 'narrator', text: '感谢游玩《星之梦》！' }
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
  let count = 8;
  if (bg === 'street_evening') count = 12;
  else if (bg === 'night_festival') count = 18;
  else if (bg === 'cherry_street') count = 22;
  for (let i = 0; i < count; i++) {
    const p = {};
    p.x = Math.random() * canvasW;
    p.y = Math.random() * canvasH;
    p.alpha = 0.3 + Math.random() * 0.6;
    if (bg === 'cherry_street') {
      p.size = 2 + Math.random() * 3;
      p.speedY = 0.4 + Math.random() * 0.6;
      p.speedX = -0.2 + Math.random() * 0.4;
      p.rotation = Math.random() * Math.PI * 2;
      p.rotSpeed = (Math.random() - 0.5) * 0.03;
      p.type = 'cherry';
    } else if (bg === 'night_festival') {
      p.size = 1 + Math.random() * 1.5;
      p.speedY = 0.3 + Math.random() * 0.5;
      p.speedX = (Math.random() - 0.5) * 0.2;
      p.type = 'lantern';
    } else {
      p.size = 1 + Math.random() * 2;
      p.speedY = 0.2 + Math.random() * 0.4;
      p.speedX = (Math.random() - 0.5) * 0.3;
      p.type = bg === 'street_evening' ? 'star' : 'light';
    }
    particles.push(p);
  }
}

function updateParticles() {
  const now = Date.now();
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.y += p.speedY;
    p.x += p.speedX;
    if (p.type === 'cherry') {
      p.rotation += p.rotSpeed;
      p.speedX += (Math.random() - 0.5) * 0.03;
      p.speedX = Math.max(-0.5, Math.min(0.5, p.speedX));
    }
    p.alpha += (0.5 + Math.sin(now * 0.001 + i) * 0.3 - p.alpha) * 0.02;
    if (p.y > canvasH) { p.y = -5; p.x = Math.random() * canvasW; }
  }
}

function drawParticles() {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = p.alpha;
    if (p.type === 'cherry') {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = 'rgba(255, 182, 193, 0.7)';
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (p.type === 'lantern') {
      ctx.shadowColor = 'rgba(255, 200, 100, 0.3)';
      ctx.shadowBlur = 8;
      ctx.fillStyle = 'rgba(255, 200, 100, 0.5)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();
    } else {
      ctx.fillStyle = p.type === 'star' ? '#fff' : 'rgba(255,240,200,0.6)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (p.type === 'star' ? 1 : 1.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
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

// ---- Screen Effects ----
function screenShake(intensity, duration) {
  const el = document.getElementById('game-container');
  const start = Date.now();
  function shake() {
    const elapsed = Date.now() - start;
    if (elapsed >= duration) { el.style.transform = ''; return; }
    const x = (Math.random() - 0.5) * intensity * 2;
    const y = (Math.random() - 0.5) * intensity * 2;
    el.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(shake);
  }
  shake();
}

function screenFlash(color, duration) {
  const el = document.createElement('div');
  el.style.cssText = `position:fixed;top:0;left:0;width:100%;height:100%;background:${color};pointer-events:none;z-index:999;transition:opacity ${duration}ms;opacity:1`;
  document.body.appendChild(el);
  requestAnimationFrame(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), duration);
  });
}

// ---- Chapter Title ----
function showChapterTitle(title, subtitle) {
  const overlay = document.createElement('div');
  overlay.className = 'chapter-overlay';
  overlay.innerHTML = `<div class="chapter-title">${title}</div>${subtitle ? `<div class="chapter-subtitle">${subtitle}</div>` : ''}`;
  document.getElementById('game-container').appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('active'));
  setTimeout(() => {
    overlay.classList.remove('active');
    setTimeout(() => overlay.remove(), 1000);
  }, 2800);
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
    const scale = (ch * 0.85) / img.naturalHeight;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = (cw - dw) / 2;
    const dy = ch - dh - 20;

    const processed = getProcessedCharacterImage(img, 230);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.25)';
    ctx.shadowBlur = 25;
    ctx.shadowOffsetY = 5;
    ctx.drawImage(processed, dx, dy, dw, dh);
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
    case 'redirect': game.currentLine = line.target; advanceLine(); return;
    case 'chapter': showChapterTitle(line.title, line.subtitle); setTimeout(() => advanceLine(), 1000); return;
    case 'shake': screenShake(line.intensity || 10, line.duration || 300); advanceLine(); return;
    case 'flash': screenFlash(line.color || '#fff', line.duration || 200); advanceLine(); return;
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