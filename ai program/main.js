const foodDatabase = [
  // ===== 💸 月底救星（4種，完全對應 budget.html） =====
  {
    category: "budget",
    emoji: "🍱",
    tag: "💸 月底吃土救星",
    title: "元智後門超人氣滷肉飯",
    desc: "月底必點：滷肉飯（大）＋半熟蛋 ＝ $80，步行 3 分鐘、湯免費。",
    link: "budget.html"
  },
  {
    category: "budget",
    emoji: "🍚",
    tag: "💸 月底吃土救星",
    title: "興仁路高 CP 值自助便當",
    desc: "月底必點：三樣配菜＋主菜雞腿排＋白飯免費續碗 ＝ $85，湯＆飲料無限。",
    link: "budget.html"
  },
  {
    category: "budget",
    emoji: "🥟",
    tag: "💸 月底吃土救星",
    title: "銅板價手工水餃館",
    desc: "月底必點：高麗菜水餃 10 顆＋免費蒜蓉醬油 ＝ $50，騎車 4 分鐘。",
    link: "budget.html"
  },
  {
    category: "budget",
    emoji: "🍜",
    tag: "💸 月底吃土救星",
    title: "大份量校園乾拌麵",
    desc: "月底必點：招牌麻醬乾麵（免費加麵）＋滷蛋 ＝ $65，步行 6 分鐘。",
    link: "budget.html"
  },

  // ===== 🌙 深夜宵夜（4種，完全對應 night.html） =====
  {
    category: "night",
    emoji: "🍜",
    tag: "🌙 半夜深夜食堂",
    title: "中壢隱藏版深夜拉麵",
    desc: "半夜必點：濃厚豚骨拉麵＋溏心蛋＋炙燒叉燒飯，營業到 02:00 前。",
    link: "night.html"
  },
  {
    category: "night",
    emoji: "🍗",
    tag: "🌙 半夜深夜食堂",
    title: "蒜香爆汁鹽酥雞攤",
    desc: "半夜必點：無骨鹽酥雞＋魷魚圈＋四季豆（九層塔加爆），步行 6 分鐘。",
    link: "night.html"
  },
  {
    category: "night",
    emoji: "🥟",
    tag: "🌙 半夜深夜食堂",
    title: "元智周邊 24H 豆漿宵夜",
    desc: "半夜必點：起司蛋餅＋鍋貼 8 顆＋冰豆漿，24 小時不打烊。",
    link: "night.html"
  },
  {
    category: "night",
    emoji: "🍲",
    tag: "🌙 半夜深夜食堂",
    title: "後門飄香深夜滷味",
    desc: "半夜必點：王子麵＋鴨血＋高麗菜＋豆皮（小辣加蒜），開到 00:30。",
    link: "night.html"
  },

  // ===== ☕ 趕報告咖啡廳（4種，完全對應 cafe.html） =====
  {
    category: "cafe",
    emoji: "☕",
    tag: "☕ 趕報告續命咖啡廳",
    title: "星巴克 中壢元智門市",
    desc: "提供 Wi-Fi 與方便筆電充電，適合帶筆電讀書、整理報告。",
    link: "cafe.html"
  },
  {
    category: "cafe",
    emoji: "📚",
    tag: "☕ 趕報告續命咖啡廳",
    title: "拾事咖啡",
    desc: "咖啡香與舒適空間、提供 Wi-Fi，適合安排讀書時間與製作報告。",
    link: "cafe.html"
  },
  {
    category: "cafe",
    emoji: "🍰",
    tag: "☕ 趕報告續命咖啡廳",
    title: "珀舍 Perse",
    desc: "咖啡飲品與甜點選擇，適合課後休息時光（$50 – $75）。",
    link: "cafe.html"
  },
  {
    category: "cafe",
    emoji: "💻",
    tag: "☕ 趕報告續命咖啡廳",
    title: "路易莎咖啡 元智大學門市",
    desc: "提供 Wi-Fi 與方便充電，咖啡與輕食適合課後休息或短時間整理筆記。",
    link: "cafe.html"
  },

  // ===== 💪 健身高蛋白（4種，完全對應 protein.html） =====
  {
    category: "protein",
    emoji: "🍗",
    tag: "💪 健身高蛋白",
    title: "雞肉餐盒",
    desc: "平價選擇、日常蛋白質補給，雞肉搭配蔬菜與米飯方便補充營養。",
    link: "protein.html"
  },
  {
    category: "protein",
    emoji: "🥚",
    tag: "💪 健身高蛋白",
    title: "雞蛋料理",
    desc: "日常餐點簡單營養搭配，選擇多也能搭配蔬菜與主食。",
    link: "protein.html"
  },
  {
    category: "protein",
    emoji: "🥗",
    tag: "💪 健身高蛋白",
    title: "豆腐料理",
    desc: "清爽選擇與植物性蛋白質來源，適合日常營養補給。",
    link: "protein.html"
  },
  {
    category: "protein",
    emoji: "🐟",
    tag: "💪 健身高蛋白",
    title: "魚肉料理",
    desc: "多元食材與優質蛋白質來源，適合日常用餐與營養補給。",
    link: "protein.html"
  }
];

// ===== 🔊 復古街機音效引擎（免 MP3 檔案） =====
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration, type = "sine", volume = 0.12, delay = 0) {
  const ctx = getAudioCtx();
  const startTime = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration);
}

function playCoinSound() {
  playTone(988, 0.08, "square", 0.08, 0);
  playTone(1319, 0.22, "square", 0.08, 0.08);
}

function playMoveSound() {
  const ctx = getAudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(160, ctx.currentTime);
  osc.frequency.linearRampToValueAtTime(220, ctx.currentTime + 0.55);

  gain.gain.setValueAtTime(0.09, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.55);
}

function playDropSound() {
  const ctx = getAudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(320, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.5);

  gain.gain.setValueAtTime(0.06, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.5);
}

function playGrabSound() {
  playTone(420, 0.07, "square", 0.09, 0);
  playTone(260, 0.1, "square", 0.09, 0.06);
}

function playWinSound() {
  playTone(523, 0.14, "triangle", 0.14, 0);
  playTone(659, 0.14, "triangle", 0.14, 0.12);
  playTone(784, 0.14, "triangle", 0.14, 0.24);
  playTone(1047, 0.42, "triangle", 0.16, 0.36);
}

// ===== 取得 DOM 元素 =====
const coinBtns = document.querySelectorAll(".coin-btn");
const grabBtn = document.getElementById("grabBtn");
const clawAssembly = document.getElementById("clawAssembly");
const clawCable = document.querySelector(".claw-cable");
const clawHead = document.querySelector(".claw-head");
const caughtCapsule = document.getElementById("caughtCapsule");

const resultModal = document.getElementById("resultModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const retryBtn = document.getElementById("retryBtn");
const modalEmoji = document.getElementById("modalEmoji");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalLink = document.getElementById("modalLink");

let selectedCategory = "all";
let isGrabbing = false;

// 用來記錄每個分類「抽過的項目」，確保連按 4 次會把 4 種全部抽出來
const drawnHistory = {
  all: [],
  budget: [],
  night: [],
  cafe: [],
  protein: []
};

function pickNextItem(category) {
  const pool =
    category === "all"
      ? foodDatabase
      : foodDatabase.filter((item) => item.category === category);

  // 如果全部都抽過一輪了，就清空紀錄重新洗牌
  if (drawnHistory[category].length >= pool.length) {
    drawnHistory[category] = [];
  }

  // 篩出還沒抽過的選項
  const remaining = pool.filter(
    (item) => !drawnHistory[category].includes(item.title)
  );

  const picked = remaining[Math.floor(Math.random() * remaining.length)];
  drawnHistory[category].push(picked.title);
  return picked;
}

// 1. 情境代幣按鈕切換
coinBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (isGrabbing) return;
    playCoinSound();
    coinBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedCategory = btn.dataset.category;
  });
});

// 2. 夾娃娃機抽獎動畫流程
function startGrab() {
  if (isGrabbing) return;
  isGrabbing = true;
  grabBtn.disabled = true;

  const picked = pickNextItem(selectedCategory);

  playMoveSound();
  const randomLeft = Math.floor(Math.random() * 60) + 20;
  clawAssembly.style.left = `${randomLeft}%`;

  setTimeout(() => {
    playDropSound();
    clawCable.style.height = "155px";
  }, 600);

  setTimeout(() => {
    playGrabSound();
    clawHead.classList.add("grabbing");
    caughtCapsule.textContent = picked.emoji;
    caughtCapsule.classList.add("show");
  }, 1250);

  setTimeout(() => {
    playMoveSound();
    clawCable.style.height = "28px";
  }, 1600);

  setTimeout(() => {
    clawAssembly.style.left = "50%";
  }, 2250);

  setTimeout(() => {
    playWinSound();
    modalEmoji.textContent = picked.emoji;
    modalTag.textContent = picked.tag;
    modalTitle.textContent = picked.title;
    modalDesc.textContent = picked.desc;
    modalLink.href = picked.link;

    resultModal.classList.remove("hidden");

    clawHead.classList.remove("grabbing");
    caughtCapsule.classList.remove("show");
    grabBtn.disabled = false;
    isGrabbing = false;
  }, 2900);
}

grabBtn.addEventListener("click", startGrab);

// 3. 關閉彈出視窗
function closeModal() {
  resultModal.classList.add("hidden");
}

closeModalBtn.addEventListener("click", closeModal);

resultModal.addEventListener("click", (event) => {
  if (event.target === resultModal) {
    closeModal();
  }
});

// 4. 再夾一次按鈕
retryBtn.addEventListener("click", () => {
  closeModal();
  startGrab();
});