/* ============================================
   DARK SOULS III — INTERACTIVE WEBSITE
   script.js — All game data & interactivity
   ============================================ */

// ── ITEM DATA ──

const armorData = {
  helmet: {
    title: "Helmets",
    subtitle: "Head Protection",
    icon: "⛑️",
    bgClass: "helmet-bg",
    items: [
      {
        name: "Knight Helm",
        icon: "⛑️",
        type: "Helmet",
        stats: { Defense: 48, Weight: 46, Resistance: 38, Durability: 75 },
        description: "Helm of a knight order known for its traditional fighting style. Provides reliable protection befitting a veteran warrior. The Knights of Astora were once revered for their unwavering resolve."
      },
      {
        name: "Elite Knight Helm",
        icon: "🪖",
        type: "Helmet",
        stats: { Defense: 55, Weight: 52, Resistance: 42, Durability: 80 },
        description: "Helm of an elite knight of Astora. Boasts superior craftsmanship compared to the standard knight helm. The elite knights were chosen champions, trusted with the kingdom's most dangerous missions."
      },
      {
        name: "Black Knight Helm",
        icon: "🖤",
        type: "Helmet",
        stats: { Defense: 62, Weight: 58, Resistance: 55, Durability: 85 },
        description: "Helm of the Black Knights who once served Gwyn, Lord of Cinder. Scorched by the flame of the First Kiln, these knights wander Lordran as hollow shells of their former glory."
      },
      {
        name: "Firelink Helm",
        icon: "🔥",
        type: "Helmet",
        stats: { Defense: 42, Weight: 35, Resistance: 65, Durability: 70 },
        description: "Helm of the Firelink set, forged in the embers of the first bonfire. Grants exceptional resistance to fire, though at the cost of physical defense. Worn by those who tend the sacred flames."
      }
    ]
  },
  chest: {
    title: "Chest Armor",
    subtitle: "Body Protection",
    icon: "🦺",
    bgClass: "chest-bg",
    items: [
      {
        name: "Knight Armor",
        icon: "🛡️",
        type: "Chest Armor",
        stats: { Defense: 72, Weight: 68, Resistance: 52, Durability: 80 },
        description: "Armor of the knights of Astora, land of the Undead. Made of solid steel, this armor has helped many an Undead survive the treacherous road to Lordran."
      },
      {
        name: "Elite Knight Armor",
        icon: "⚜️",
        type: "Chest Armor",
        stats: { Defense: 82, Weight: 75, Resistance: 58, Durability: 85 },
        description: "Armor of an elite knight of Astora. The crest on the breastplate signifies the bearer's status as chosen champion. Forged by the kingdom's finest smiths using ancient techniques."
      },
      {
        name: "Black Knight Armor",
        icon: "🖤",
        type: "Chest Armor",
        stats: { Defense: 88, Weight: 82, Resistance: 68, Durability: 90 },
        description: "Armor of the Black Knights who once served Gwyn. The scorched surface tells of their final battle against the Chaos Demons, a fight that consumed them in flame everlasting."
      },
      {
        name: "Firelink Armor",
        icon: "🔥",
        type: "Chest Armor",
        stats: { Defense: 60, Weight: 50, Resistance: 78, Durability: 75 },
        description: "Armor of the keepers of the First Flame. Woven with threads of ember and ash, it radiates a faint warmth. Those who wear it feel the distant pulse of the fading flames."
      }
    ]
  },
  gloves: {
    title: "Gloves",
    subtitle: "Hand Protection",
    icon: "🧤",
    bgClass: "gloves-bg",
    items: [
      {
        name: "Knight Gauntlets",
        icon: "🧤",
        type: "Gauntlets",
        stats: { Defense: 35, Weight: 32, Resistance: 28, Durability: 70 },
        description: "Gauntlets of the knights of Astora. Articulated finger joints allow for precise weapon handling without sacrificing protection. A knight's grip must never falter."
      },
      {
        name: "Elite Knight Gauntlets",
        icon: "⚜️",
        type: "Gauntlets",
        stats: { Defense: 42, Weight: 38, Resistance: 32, Durability: 75 },
        description: "Gauntlets of an elite knight of Astora. Reinforced knuckle plates and wrist guards designed for both offense and defense. The mark of a warrior who fights with both blade and fist."
      },
      {
        name: "Black Knight Gauntlets",
        icon: "🖤",
        type: "Gauntlets",
        stats: { Defense: 48, Weight: 44, Resistance: 42, Durability: 80 },
        description: "Gauntlets of the Black Knights. The charred metal still radiates heat from the ancient battle against chaos. Those who don them feel the echoes of a war fought against demons."
      },
      {
        name: "Firelink Gauntlets",
        icon: "🔥",
        type: "Gauntlets",
        stats: { Defense: 28, Weight: 22, Resistance: 52, Durability: 65 },
        description: "Gauntlets worn by those who kindle the bonfire. Lighter than most, they allow delicate manipulation of the sacred embers. The fingertips glow faintly in darkness."
      }
    ]
  },
  pants: {
    title: "Leggings",
    subtitle: "Leg Protection",
    icon: "👢",
    bgClass: "pants-bg",
    items: [
      {
        name: "Knight Leggings",
        icon: "👢",
        type: "Leggings",
        stats: { Defense: 42, Weight: 40, Resistance: 32, Durability: 72 },
        description: "Leggings of the knights of Astora. Solid greaves protect the shins while chain mail covers the thighs. A knight must be swift as well as strong."
      },
      {
        name: "Elite Knight Leggings",
        icon: "⚜️",
        type: "Leggings",
        stats: { Defense: 50, Weight: 48, Resistance: 38, Durability: 78 },
        description: "Leggings of an elite knight of Astora. Reinforced with additional plating at the knees and ankles, protecting against low sweeping attacks favored by hollow soldiers."
      },
      {
        name: "Black Knight Leggings",
        icon: "🖤",
        type: "Leggings",
        stats: { Defense: 56, Weight: 52, Resistance: 48, Durability: 82 },
        description: "Leggings of the Black Knights. The heavy greaves were forged to withstand the crushing weight of demon attacks. Burn marks cover the surface like scars of an ancient war."
      },
      {
        name: "Firelink Leggings",
        icon: "🔥",
        type: "Leggings",
        stats: { Defense: 32, Weight: 28, Resistance: 58, Durability: 68 },
        description: "Leggings of the Firelink set. Threaded with embers, they leave faint glowing footprints in the ash. The warmth they provide is as much spiritual as it is physical."
      }
    ]
  }
};

const weaponData = {
  sword: {
    title: "Swords",
    subtitle: "Straight Swords",
    icon: "🗡️",
    bgClass: "sword-bg",
    items: [
      {
        name: "Longsword",
        icon: "🗡️",
        type: "Straight Sword",
        stats: { Damage: 55, Scaling: 40, Weight: 30, Requirements: 35 },
        description: "A widely-used standard straight sword. Reliable, versatile, and deadly in the right hands. Its balanced design makes it suitable for both slashing and thrusting attacks."
      },
      {
        name: "Astora Straight Sword",
        icon: "✝️",
        type: "Straight Sword",
        stats: { Damage: 52, Scaling: 55, Weight: 25, Requirements: 42 },
        description: "A sacred straight sword from Astora, home of the elite knights. Blessed by the gods, it deals additional damage to the unholy. Many an Undead has been felled by this holy blade."
      },
      {
        name: "Dark Sword",
        icon: "⚫",
        type: "Straight Sword",
        stats: { Damage: 65, Scaling: 35, Weight: 42, Requirements: 45 },
        description: "Pitch-black straight sword wielded by the Darkwraiths of New Londo. Steeped in darkness, it draws strength from the Abyss. Its wielder may find their humanity slowly fading."
      },
      {
        name: "Irithyll Straight Sword",
        icon: "❄️",
        type: "Straight Sword",
        stats: { Damage: 58, Scaling: 48, Weight: 35, Requirements: 50 },
        description: "Straight sword forged in the frozen city of Irithyll. Inflicts frostbite upon foes, slowing their movements and sapping their stamina. The blade gleams with an otherworldly cold light."
      }
    ]
  },
  dagger: {
    title: "Daggers",
    subtitle: "Quick Blades",
    icon: "🔪",
    bgClass: "dagger-bg",
    items: [
      {
        name: "Dagger",
        icon: "🔪",
        type: "Dagger",
        stats: { Damage: 32, Scaling: 45, Weight: 12, Requirements: 15 },
        description: "A standard small dagger. Weak in direct combat but devastatingly effective in backstabs and ripostes. The weapon of choice for rogues and assassins across the lands."
      },
      {
        name: "Bandit's Knife",
        icon: "🗡️",
        type: "Dagger",
        stats: { Damage: 35, Scaling: 52, Weight: 15, Requirements: 18 },
        description: "Dagger favored by bandits and thieves. Its curved blade is designed to cause bleeding wounds that sap the victim's life force. A cruel weapon for cruel hands."
      },
      {
        name: "Parrying Dagger",
        icon: "⚔️",
        type: "Dagger",
        stats: { Damage: 28, Scaling: 30, Weight: 10, Requirements: 20 },
        description: "A dagger designed specifically for parrying incoming attacks. While its offensive capabilities are limited, a skilled user can turn any enemy's strength against them."
      },
      {
        name: "Handmaid's Dagger",
        icon: "✨",
        type: "Dagger",
        stats: { Damage: 30, Scaling: 38, Weight: 8, Requirements: 12 },
        description: "A small ceremonial dagger carried by the shrine handmaids. Restores a small amount of FP with each strike. Its true purpose has long been forgotten by all but the keepers."
      }
    ]
  },
  greatsword: {
    title: "Greatswords",
    subtitle: "Heavy Blades",
    icon: "⚔️",
    bgClass: "greatsword-bg",
    items: [
      {
        name: "Claymore",
        icon: "⚔️",
        type: "Greatsword",
        stats: { Damage: 75, Scaling: 55, Weight: 62, Requirements: 55 },
        description: "A large two-handed sword favored by warriors who value reach and power. Its sweeping attacks can cleave through multiple foes. The Claymore is a testament to raw martial prowess."
      },
      {
        name: "Astora Greatsword",
        icon: "✝️",
        type: "Ultra Greatsword",
        stats: { Damage: 82, Scaling: 60, Weight: 70, Requirements: 62 },
        description: "A massive sword once wielded by the holy knights of Astora. Despite its enormous size, it is surprisingly light for its class, allowing for swifter strikes than most ultra greatswords."
      },
      {
        name: "Black Knight Greatsword",
        icon: "🖤",
        type: "Ultra Greatsword",
        stats: { Damage: 90, Scaling: 45, Weight: 78, Requirements: 72 },
        description: "Greatsword of the Black Knights, tempered in the flames of the First Kiln. Deals devastating damage to demons, a remnant of the knights' eternal crusade against chaos."
      },
      {
        name: "Greatsword of Judgment",
        icon: "⚖️",
        type: "Greatsword",
        stats: { Damage: 78, Scaling: 65, Weight: 65, Requirements: 58 },
        description: "A ceremonial sword wielded by Pontiff Sulyvahn. Imbued with dark lunar magic, it fires waves of spectral energy with each swing. A weapon of both physical and magical devastation."
      }
    ]
  },
  catalyst: {
    title: "Catalysts",
    subtitle: "Sorcery Tools",
    icon: "🔮",
    bgClass: "catalyst-bg",
    items: [
      {
        name: "Sorcerer's Staff",
        icon: "🔮",
        type: "Catalyst",
        stats: { Damage: 22, Scaling: 70, Weight: 18, Requirements: 55 },
        description: "Staff used by sorcerers of the Vinheim Dragon School. Its crystal tip amplifies magical energy, making it an ideal tool for casting soul sorceries of all kinds."
      },
      {
        name: "Court Sorcerer's Staff",
        icon: "👑",
        type: "Catalyst",
        stats: { Damage: 18, Scaling: 85, Weight: 20, Requirements: 68 },
        description: "Staff of the court sorcerers of the Profaned Capital. Boasts the highest sorcery scaling of any staff, making it the ultimate tool for master sorcerers."
      },
      {
        name: "Heretic's Staff",
        icon: "🌀",
        type: "Catalyst",
        stats: { Damage: 25, Scaling: 65, Weight: 22, Requirements: 48 },
        description: "Staff once wielded by heretic sorcerers who were cast out from the Dragon School. Effective at lower intelligence levels, it serves as a bridge for those learning the forbidden arts."
      },
      {
        name: "Crystal Sage's Staff",
        icon: "💎",
        type: "Catalyst",
        stats: { Damage: 20, Scaling: 78, Weight: 16, Requirements: 62 },
        description: "Staff wielded by the Crystal Sage, one of the twin sages who studied the crystal arts. Buffs sorceries when held in the off-hand, revealing the sage's mastery of dual-casting."
      }
    ]
  }
};

// ── NAVIGATION STATE ──

const navigationHistory = [];
let currentCategory = null;
let currentItemType = null; // 'armor' or 'weapon'

// ── DOM REFERENCES ──

const screens = {
  frontPage: document.getElementById('front-page'),
  loading: document.getElementById('loading-screen'),
  mainMenu: document.getElementById('main-menu'),
  armorCategories: document.getElementById('armor-categories'),
  weaponCategories: document.getElementById('weapon-categories'),
  grid: document.getElementById('grid-screen')
};

const backBtn = document.getElementById('back-btn');
const detailModal = document.getElementById('detail-modal');
const loadingBar = document.getElementById('loading-bar');

// ── SCREEN MANAGEMENT ──

function showScreen(screenId, addToHistory = true) {
  const currentActive = document.querySelector('.screen.active');
  if (currentActive && addToHistory) {
    navigationHistory.push(currentActive.id);
  }

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
  }

  // Show/hide back button
  if (screenId === 'front-page' || screenId === 'loading-screen' || screenId === 'main-menu') {
    backBtn.classList.remove('visible');
  } else {
    backBtn.classList.add('visible');
  }
}

function goBack() {
  if (navigationHistory.length > 0) {
    const previousScreen = navigationHistory.pop();
    showScreen(previousScreen, false);
  }
}

// ── FRONT PAGE ──

screens.frontPage.addEventListener('click', () => {
  showScreen('loading-screen');
  startLoading();
});

// ── LOADING SEQUENCE ──

function startLoading() {
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      loadingBar.style.width = '100%';
      clearInterval(interval);
      setTimeout(() => {
        showScreen('main-menu');
      }, 500);
    } else {
      loadingBar.style.width = progress + '%';
    }
  }, 200);
}

// ── MAIN MENU ──

document.querySelectorAll('.menu-item').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    showScreen(target);
  });
});

// ── CATEGORY ITEMS ──

document.querySelectorAll('.category-item').forEach(btn => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.category;
    currentCategory = category;

    // Determine if it's armor or weapon
    if (armorData[category]) {
      currentItemType = 'armor';
      renderGrid(armorData[category]);
    } else if (weaponData[category]) {
      currentItemType = 'weapon';
      renderGrid(weaponData[category]);
    }

    showScreen('grid-screen');
  });
});

// ── ITEM GRID RENDERING ──

function renderGrid(categoryData) {
  const gridTitle = document.getElementById('grid-title');
  const gridSubtitle = document.getElementById('grid-subtitle');
  const itemsGrid = document.getElementById('items-grid');

  gridTitle.textContent = categoryData.title;
  gridSubtitle.textContent = categoryData.subtitle;

  itemsGrid.innerHTML = '';

  categoryData.items.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.style.animationDelay = `${index * 0.08}s`;
    card.innerHTML = `
      <div class="item-card-image ${categoryData.bgClass}">
        <span class="item-icon">${item.icon}</span>
      </div>
      <div class="item-card-info">
        <p class="item-card-name">${item.name}</p>
        <p class="item-card-type">${item.type}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      openDetail(item, categoryData.bgClass);
    });

    itemsGrid.appendChild(card);
  });
}

// ── DETAIL MODAL ──

function openDetail(item, bgClass) {
  const detailImage = document.getElementById('detail-image');
  const detailIcon = document.getElementById('detail-icon');
  const detailName = document.getElementById('detail-name');
  const detailType = document.getElementById('detail-type');
  const statsContainer = document.getElementById('stats-container');
  const detailDescription = document.getElementById('detail-description');

  // Set icon and background
  detailIcon.textContent = item.icon;
  detailImage.className = `detail-image ${bgClass}`;

  // Set name and type
  detailName.textContent = item.name;
  detailType.textContent = item.type;

  // Set description
  detailDescription.textContent = item.description;

  // Render stats
  statsContainer.innerHTML = '';
  for (const [statName, statValue] of Object.entries(item.stats)) {
    const row = document.createElement('div');
    row.className = 'stat-row';
    row.innerHTML = `
      <span class="stat-label">${statName}</span>
      <div class="stat-bar-container">
        <div class="stat-bar" data-value="${statValue}"></div>
      </div>
      <span class="stat-value">${statValue}</span>
    `;
    statsContainer.appendChild(row);
  }

  // Show modal
  detailModal.classList.add('active');

  // Animate stat bars after a short delay
  setTimeout(() => {
    document.querySelectorAll('.stat-bar').forEach(bar => {
      const value = bar.dataset.value;
      bar.style.width = value + '%';
    });
  }, 200);
}

function closeDetail() {
  detailModal.classList.remove('active');

  // Reset stat bars
  setTimeout(() => {
    document.querySelectorAll('.stat-bar').forEach(bar => {
      bar.style.width = '0%';
    });
  }, 500);
}

document.getElementById('detail-close').addEventListener('click', closeDetail);

detailModal.addEventListener('click', (e) => {
  if (e.target === detailModal) {
    closeDetail();
  }
});

// ── BACK BUTTON ──

backBtn.addEventListener('click', goBack);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (detailModal.classList.contains('active')) {
      closeDetail();
    } else {
      goBack();
    }
  }
});

// ── EMBER PARTICLE SYSTEM (Front Page) ──

const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationId;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + Math.random() * 50;
    this.size = Math.random() * 3 + 1;
    this.speedY = -(Math.random() * 1.5 + 0.3);
    this.speedX = (Math.random() - 0.5) * 0.8;
    this.opacity = Math.random() * 0.6 + 0.2;
    this.fadeRate = Math.random() * 0.003 + 0.001;
    this.life = 1;

    // Color variation — ember to gold
    const hue = Math.random() * 30 + 15; // 15-45 (orange-gold range)
    const sat = Math.random() * 30 + 70;
    const light = Math.random() * 20 + 50;
    this.color = `hsla(${hue}, ${sat}%, ${light}%, `;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= this.fadeRate;
    this.speedX += (Math.random() - 0.5) * 0.05; // drift

    if (this.life <= 0 || this.y < -20) {
      this.reset();
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color + (this.life * this.opacity) + ')';
    ctx.fill();

    // Glow effect
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
    ctx.fillStyle = this.color + (this.life * this.opacity * 0.15) + ')';
    ctx.fill();
  }
}

function initParticles() {
  resizeCanvas();
  particles = [];
  for (let i = 0; i < 80; i++) {
    const p = new Particle();
    p.y = Math.random() * canvas.height; // Spread initially
    particles.push(p);
  }
  animateParticles();
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  animationId = requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', resizeCanvas);

// ── AMBIENT FLOATING PARTICLES ──

function createAmbientParticles() {
  const container = document.getElementById('ambient-particles');
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'ambient-particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = (Math.random() * 6 + 6) + 's';
    particle.style.width = (Math.random() * 2 + 1) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

// ── INITIALIZE ──

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  createAmbientParticles();
});
