const views = [...document.querySelectorAll('.view')];
const navButtons = [...document.querySelectorAll('[data-page]')];
const detail = document.getElementById('projectDetail');
const menu = document.getElementById('mobileMenu');
const menuToggle = document.getElementById('menuToggle');

const projects = [
  {category:'PROJECT 01 / WEB DESIGN',title:'Colorful Web',description:'色と動きで、ブランドの空気感を伝えるWebデザイン。レイアウト・ビジュアル・UIをまとめて設計しました。',meta:'WEB DESIGN · UI / 2026',symbol:'✦'},
  {category:'PROJECT 02 / GRAPHIC',title:'Pop Graphics',description:'ポップな形と鮮やかな配色を使ったグラフィック実験。小さな要素から楽しいリズムをつくります。',meta:'GRAPHIC DESIGN / 2025',symbol:'POP!'},
  {category:'PROJECT 03 / ILLUSTRATION',title:'Tiny Character',description:'サイトの世界に登場するオリジナルキャラクターと、表情・ポーズのデザイン。',meta:'CHARACTER / 2025',symbol:'☺'}
];

function closeDetail(){
  detail.classList.remove('open');
  detail.setAttribute('aria-hidden','true');
}
function showPage(page){
  closeDetail();
  menu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
  views.forEach(view => view.classList.toggle('active', view.dataset.view === page));
  document.querySelectorAll('.nav-item').forEach(button => {
    button.classList.toggle('selected', button.dataset.page === page);
  });
}
navButtons.forEach(button => button.addEventListener('click', () => {
  const page = button.dataset.page;
  if(page) showPage(page);
}));
document.querySelectorAll('.work-card').forEach(card => card.addEventListener('click', () => {
  const project = projects[Number(card.dataset.project)];
  document.getElementById('detailCategory').textContent = project.category;
  document.getElementById('detailTitle').textContent = project.title;
  document.getElementById('detailDescription').textContent = project.description;
  document.getElementById('detailMeta').textContent = project.meta;
  document.getElementById('detailVisual').textContent = project.symbol;
  detail.classList.add('open');
  detail.setAttribute('aria-hidden','false');
}));
document.getElementById('detailBack').addEventListener('click', closeDetail);
menuToggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
document.addEventListener('keydown', event => {
  if(event.key === 'Escape'){closeDetail();menu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}
});
/* =================================
   CARTOON INTERACTION
================================= */

// Loading screen
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  if (!loader) return;

  setTimeout(() => {
    loader.classList.add("is-loaded");
  }, 1900);
});

// Comic transition
const burst = document.getElementById("transitionBurst");

const originalShowPage = showPage;

showPage = function(page) {
  if (burst) {
    burst.classList.remove("play");

    // Restart the animation
    void burst.offsetWidth;
    burst.classList.add("play");

    setTimeout(() => {
      originalShowPage(page);
    }, 180);
  } else {
    originalShowPage(page);
  }
};

// Logo click returns to home
document.querySelector(".brand")
  ?.addEventListener("click", (event) => {
    event.preventDefault();
    showPage("home");
  });

const bgm = document.getElementById("portfolioBGM");
const soundToggle = document.getElementById("soundToggle");
const soundIcon = document.getElementById("soundIcon");
const soundLabel = document.getElementById("soundLabel");
const soundVolume = document.getElementById("soundVolume");

const savedVolume = localStorage.getItem("portfolioVolume");
const savedMuted = localStorage.getItem("portfolioMuted");

bgm.volume = savedVolume !== null
  ? Number(savedVolume)
  : 0.35;

soundVolume.value = bgm.volume * 100;

let isMuted = savedMuted === "true";

function updateSoundUI() {
  const playing = !bgm.paused && !isMuted;

  soundToggle.classList.toggle("is-playing", playing);
  soundToggle.setAttribute("aria-pressed", String(playing));

  soundIcon.textContent = playing ? "♫" : "♪";
  soundLabel.textContent = playing ? "SOUND ON" : "SOUND OFF";
  soundToggle.setAttribute(
    "aria-label",
    playing ? "BGMを停止" : "BGMを再生"
  );
}

soundToggle.addEventListener("click", async () => {
  try {
    if (isMuted || bgm.paused) {
      isMuted = false;
      bgm.muted = false;
      await bgm.play();
    } else {
      bgm.pause();
      isMuted = true;
    }

    localStorage.setItem("portfolioMuted", String(isMuted));
    updateSoundUI();
  } catch (error) {
    console.error("BGMの再生に失敗しました:", error);
  }
});

soundVolume.addEventListener("input", () => {
  bgm.volume = Number(soundVolume.value) / 100;

  localStorage.setItem("portfolioVolume", bgm.volume);

  if (bgm.volume > 0 && isMuted) {
    let isMuted = false;
    bgm.muted = false;
    localStorage.setItem("portfolioMuted", "false");
  }

  updateSoundUI();
});

bgm.addEventListener("pause", updateSoundUI);
bgm.addEventListener("play", updateSoundUI);

bgm.muted = isMuted;

// ページ読み込み時にBGMを自動再生
window.addEventListener("load", async () => {
  try {
    bgm.volume = Number(soundVolume.value) / 100;
    await bgm.play();
    updateSoundUI();
  } catch (error) {
    // ブラウザが自動再生を拒否した場合
    updateSoundUI();
    console.log("サウンドボタンを押すとBGMを再生できます。");
  }
});

const soundIntro = document.getElementById("soundIntro");
const startWithSound = document.getElementById("startWithSound");
const startSilent = document.getElementById("startSilent");

async function enterPortfolio(withSound) {
  if (withSound) {
    try {
      isMuted = false;
      bgm.muted = false;
      await bgm.play();
      localStorage.setItem("portfolioMuted", "false");
    } catch (error) {
      console.log("BGMを再生できませんでした。");
    }
  } else {
    bgm.pause();
    isMuted = true;
    bgm.muted = true;
    localStorage.setItem("portfolioMuted", "true");
  }

  updateSoundUI();
  soundIntro.classList.add("hide");
}

startWithSound.addEventListener("click", () => {
  enterPortfolio(true);
});

startSilent.addEventListener("click", () => {
  enterPortfolio(false);
});

const clickSound = document.getElementById("clickSound");

function playClickSound() {
  clickSound.currentTime = 0;
  clickSound.volume = 0.35;

  clickSound.play().catch(() => {});
}

// ボタン・タブなどをクリックしたときに再生
document.addEventListener("click", (event) => {
  const target = event.target.closest(
    "button, .tab, .nav-item, .intro-start, .intro-skip"
  );

  if (target) {
    playClickSound();
  }
});

/* HERO 3D MOUSE TRACKING */

const heroArt = document.querySelector(".hero-art");

if (heroArt) {
  const strength = 12;

  heroArt.classList.add("is-interactive");

  document.addEventListener("mousemove", (event) => {
    if (window.matchMedia("(hover: none)").matches) return;

    const rect = heroArt.getBoundingClientRect();

    // マウスと画像の中心との距離
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const x = (event.clientX - centerX) / (window.innerWidth / 2);
    const y = (event.clientY - centerY) / (window.innerHeight / 2);

    const rotateY = x * strength;
    const rotateX = -y * strength;

    heroArt.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateZ(20px)
      scale(1.03)
    `;
  });

  document.addEventListener("mouseleave", () => {
    heroArt.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      translateZ(0)
      scale(1)
    `;
  });
}

