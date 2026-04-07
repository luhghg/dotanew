/* ================================================================
   DOTA HERO ROULETTE — script.js v2
   120+ heroes · canvas particles · premium animations
   ================================================================ */

'use strict';

// ── CDN ──────────────────────────────────────────────────────
const CDN = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/';

// ── HERO DATA ─────────────────────────────────────────────────
// id = internal CDN name  |  complexity 1-3  |  positions 1-5
// attribute: strength | agility | intelligence | universal
// attack:    melee | ranged
const HEROES = [
  // ── STRENGTH ──────────────────────────────────────────────
  { name: 'Alchemist',         id: 'alchemist',          attribute: 'strength',      complexity: 2, positions: [1,4,5],     attack: 'melee'  },
  { name: 'Axe',               id: 'axe',                attribute: 'strength',      complexity: 1, positions: [3],         attack: 'melee'  },
  { name: 'Bristleback',       id: 'bristleback',        attribute: 'strength',      complexity: 1, positions: [1,2,3],     attack: 'melee'  },
  { name: 'Centaur Warrunner', id: 'centaur',            attribute: 'strength',      complexity: 1, positions: [3],         attack: 'melee'  },
  { name: 'Chaos Knight',      id: 'chaos_knight',       attribute: 'strength',      complexity: 2, positions: [1,3],       attack: 'melee'  },
  { name: 'Clockwerk',         id: 'rattletrap',         attribute: 'strength',      complexity: 2, positions: [3,4,5],     attack: 'melee'  },
  { name: 'Dawnbreaker',       id: 'dawnbreaker',        attribute: 'strength',      complexity: 2, positions: [1,4],       attack: 'melee'  },
  { name: 'Doom',              id: 'doom_bringer',       attribute: 'strength',      complexity: 2, positions: [1,3],       attack: 'melee'  },
  { name: 'Dragon Knight',     id: 'dragon_knight',      attribute: 'strength',      complexity: 1, positions: [1,2,3],     attack: 'melee'  },
  { name: 'Earth Spirit',      id: 'earth_spirit',       attribute: 'strength',      complexity: 3, positions: [2,3,4,5],   attack: 'melee'  },
  { name: 'Earthshaker',       id: 'earthshaker',        attribute: 'strength',      complexity: 2, positions: [2,3,4],     attack: 'melee'  },
  { name: 'Elder Titan',       id: 'elder_titan',        attribute: 'strength',      complexity: 3, positions: [3,4],       attack: 'melee'  },
  { name: 'Huskar',            id: 'huskar',             attribute: 'strength',      complexity: 2, positions: [1,2,3],     attack: 'ranged' },
  { name: 'Kunkka',            id: 'kunkka',             attribute: 'strength',      complexity: 2, positions: [1,2,3,4],   attack: 'melee'  },
  { name: 'Largo',             id: 'largo',              attribute: 'strength',      complexity: 3, positions: [3,4,5],     attack: 'melee'  },
  { name: 'Legion Commander',  id: 'legion_commander',   attribute: 'strength',      complexity: 2, positions: [1,3],       attack: 'melee'  },
  { name: 'Lifestealer',       id: 'life_stealer',       attribute: 'strength',      complexity: 2, positions: [1,3],       attack: 'melee'  },
  { name: 'Lone Druid',        id: 'lone_druid',         attribute: 'strength',      complexity: 3, positions: [1,2,3],     attack: 'ranged' },
  { name: 'Lycan',             id: 'lycan',              attribute: 'strength',      complexity: 2, positions: [1,2,3],     attack: 'melee'  },
  { name: 'Mars',              id: 'mars',               attribute: 'strength',      complexity: 2, positions: [3],         attack: 'melee'  },
  { name: 'Night Stalker',     id: 'night_stalker',      attribute: 'strength',      complexity: 2, positions: [1,3],       attack: 'melee'  },
  { name: 'Ogre Magi',         id: 'ogre_magi',          attribute: 'strength',      complexity: 1, positions: [2,3,4,5],   attack: 'melee'  },
  { name: 'Omniknight',        id: 'omniknight',         attribute: 'strength',      complexity: 1, positions: [3,4,5],     attack: 'melee'  },
  { name: 'Phoenix',           id: 'phoenix',            attribute: 'strength',      complexity: 3, positions: [3,4,5],     attack: 'ranged' },
  { name: 'Primal Beast',      id: 'primal_beast',       attribute: 'strength',      complexity: 2, positions: [1,3],       attack: 'melee'  },
  { name: 'Pudge',             id: 'pudge',              attribute: 'strength',      complexity: 2, positions: [2,3,4,5],   attack: 'melee'  },
  { name: 'Slardar',           id: 'slardar',            attribute: 'strength',      complexity: 1, positions: [1,2,3],     attack: 'melee'  },
  { name: 'Spirit Breaker',    id: 'spirit_breaker',     attribute: 'strength',      complexity: 1, positions: [2,3,4,5],   attack: 'melee'  },
  { name: 'Sven',              id: 'sven',               attribute: 'strength',      complexity: 1, positions: [1],         attack: 'melee'  },
  { name: 'Tidehunter',        id: 'tidehunter',         attribute: 'strength',      complexity: 1, positions: [2,3],       attack: 'melee'  },
  { name: 'Timbersaw',         id: 'shredder',           attribute: 'strength',      complexity: 3, positions: [2,3],       attack: 'melee'  },
  { name: 'Tiny',              id: 'tiny',               attribute: 'strength',      complexity: 2, positions: [1,2,3,4],   attack: 'melee'  },
  { name: 'Treant Protector',  id: 'treant',             attribute: 'strength',      complexity: 2, positions: [3,4,5],     attack: 'melee'  },
  { name: 'Tusk',              id: 'tusk',               attribute: 'strength',      complexity: 1, positions: [3,4,5],     attack: 'melee'  },
  { name: 'Underlord',         id: 'abyssal_underlord',  attribute: 'strength',      complexity: 2, positions: [3],         attack: 'melee'  },
  { name: 'Undying',           id: 'undying',            attribute: 'strength',      complexity: 2, positions: [3,4,5],     attack: 'melee'  },
  { name: 'Wraith King',       id: 'skeleton_king',      attribute: 'strength',      complexity: 1, positions: [1,3],       attack: 'melee'  },

  // ── AGILITY ───────────────────────────────────────────────
  { name: 'Anti-Mage',         id: 'antimage',           attribute: 'agility',       complexity: 2, positions: [1],         attack: 'melee'  },
  { name: 'Bloodseeker',       id: 'bloodseeker',        attribute: 'agility',       complexity: 1, positions: [1],         attack: 'melee'  },
  { name: 'Bounty Hunter',     id: 'bounty_hunter',      attribute: 'agility',       complexity: 2, positions: [2,4,5],     attack: 'melee'  },
  { name: 'Broodmother',       id: 'broodmother',        attribute: 'agility',       complexity: 3, positions: [1,2,3],     attack: 'melee'  },
  { name: 'Clinkz',            id: 'clinkz',             attribute: 'agility',       complexity: 2, positions: [1,2],       attack: 'ranged' },
  { name: 'Drow Ranger',       id: 'drow_ranger',        attribute: 'agility',       complexity: 1, positions: [1,2],       attack: 'ranged' },
  { name: 'Ember Spirit',      id: 'ember_spirit',       attribute: 'agility',       complexity: 3, positions: [2,3],       attack: 'melee'  },
  { name: 'Faceless Void',     id: 'faceless_void',      attribute: 'agility',       complexity: 2, positions: [1],         attack: 'melee'  },
  { name: 'Gyrocopter',        id: 'gyrocopter',         attribute: 'agility',       complexity: 2, positions: [1,2,4],     attack: 'ranged' },
  { name: 'Hoodwink',          id: 'hoodwink',           attribute: 'agility',       complexity: 2, positions: [2,4,5],     attack: 'ranged' },
  { name: 'Juggernaut',        id: 'juggernaut',         attribute: 'agility',       complexity: 2, positions: [1],         attack: 'melee'  },
  { name: 'Kez',               id: 'kez',                attribute: 'agility',       complexity: 3, positions: [1,2],       attack: 'melee'  },
  { name: 'Luna',              id: 'luna',               attribute: 'agility',       complexity: 2, positions: [1],         attack: 'ranged' },
  { name: 'Medusa',            id: 'medusa',             attribute: 'agility',       complexity: 2, positions: [1,2,3],     attack: 'ranged' },
  { name: 'Meepo',             id: 'meepo',              attribute: 'agility',       complexity: 3, positions: [1,2],       attack: 'melee'  },
  { name: 'Mirana',            id: 'mirana',             attribute: 'agility',       complexity: 2, positions: [1,2,5],     attack: 'ranged' },
  { name: 'Monkey King',       id: 'monkey_king',        attribute: 'agility',       complexity: 3, positions: [1,2,3,4],   attack: 'melee'  },
  { name: 'Morphling',         id: 'morphling',          attribute: 'agility',       complexity: 3, positions: [1,2,5],     attack: 'ranged' },
  { name: 'Naga Siren',        id: 'naga_siren',         attribute: 'agility',       complexity: 3, positions: [1,5],       attack: 'melee'  },
  { name: 'Phantom Assassin',  id: 'phantom_assassin',   attribute: 'agility',       complexity: 1, positions: [1,2],       attack: 'melee'  },
  { name: 'Phantom Lancer',    id: 'phantom_lancer',     attribute: 'agility',       complexity: 2, positions: [1],         attack: 'melee'  },
  { name: 'Razor',             id: 'razor',              attribute: 'agility',       complexity: 1, positions: [1,2,3],     attack: 'ranged' },
  { name: 'Riki',              id: 'riki',               attribute: 'agility',       complexity: 2, positions: [1,4],       attack: 'melee'  },
  { name: 'Shadow Fiend',      id: 'nevermore',          attribute: 'agility',       complexity: 2, positions: [1,2],       attack: 'ranged' },
  { name: 'Slark',             id: 'slark',              attribute: 'agility',       complexity: 2, positions: [1,2,4],     attack: 'melee'  },
  { name: 'Sniper',            id: 'sniper',             attribute: 'agility',       complexity: 1, positions: [1,2,4],     attack: 'ranged' },
  { name: 'Spectre',           id: 'spectre',            attribute: 'agility',       complexity: 3, positions: [1],         attack: 'melee'  },
  { name: 'Templar Assassin',  id: 'templar_assassin',   attribute: 'agility',       complexity: 2, positions: [1,2],       attack: 'ranged' },
  { name: 'Terrorblade',       id: 'terrorblade',        attribute: 'agility',       complexity: 3, positions: [1],         attack: 'ranged' },
  { name: 'Troll Warlord',     id: 'troll_warlord',      attribute: 'agility',       complexity: 2, positions: [1],         attack: 'ranged' },
  { name: 'Ursa',              id: 'ursa',               attribute: 'agility',       complexity: 1, positions: [1,3],       attack: 'melee'  },
  { name: 'Vengeful Spirit',   id: 'vengefulspirit',     attribute: 'agility',       complexity: 1, positions: [2,4,5],     attack: 'ranged' },
  { name: 'Viper',             id: 'viper',              attribute: 'agility',       complexity: 1, positions: [1,2],       attack: 'ranged' },
  { name: 'Weaver',            id: 'weaver',             attribute: 'agility',       complexity: 2, positions: [1,2,3,4,5], attack: 'ranged' },

  // ── INTELLIGENCE ──────────────────────────────────────────
  { name: 'Ancient Apparition',  id: 'ancient_apparition',  attribute: 'intelligence', complexity: 2, positions: [5],       attack: 'ranged' },
  { name: 'Chen',                id: 'chen',                attribute: 'intelligence', complexity: 3, positions: [5],       attack: 'ranged' },
  { name: 'Crystal Maiden',      id: 'crystal_maiden',      attribute: 'intelligence', complexity: 1, positions: [5],       attack: 'ranged' },
  { name: 'Dark Seer',           id: 'dark_seer',           attribute: 'intelligence', complexity: 3, positions: [3,4],     attack: 'ranged' },
  { name: 'Dark Willow',         id: 'dark_willow',         attribute: 'intelligence', complexity: 2, positions: [2,4,5],   attack: 'ranged' },
  { name: 'Disruptor',           id: 'disruptor',           attribute: 'intelligence', complexity: 1, positions: [5],       attack: 'ranged' },
  { name: 'Enchantress',         id: 'enchantress',         attribute: 'intelligence', complexity: 2, positions: [3,4],     attack: 'ranged' },
  { name: 'Grimstroke',          id: 'grimstroke',          attribute: 'intelligence', complexity: 2, positions: [4,5],     attack: 'ranged' },
  { name: 'Invoker',             id: 'invoker',             attribute: 'intelligence', complexity: 3, positions: [1,2,4,5], attack: 'ranged' },
  { name: 'Keeper of the Light', id: 'keeper_of_the_light', attribute: 'intelligence', complexity: 2, positions: [2,4,5],   attack: 'ranged' },
  { name: 'Leshrac',             id: 'leshrac',             attribute: 'intelligence', complexity: 2, positions: [3,4],     attack: 'ranged' },
  { name: 'Lich',                id: 'lich',                attribute: 'intelligence', complexity: 1, positions: [5],       attack: 'ranged' },
  { name: 'Lina',                id: 'lina',                attribute: 'intelligence', complexity: 2, positions: [1,2,4],   attack: 'ranged' },
  { name: 'Lion',                id: 'lion',                attribute: 'intelligence', complexity: 1, positions: [4,5],     attack: 'ranged' },
  { name: 'Muerta',              id: 'muerta',              attribute: 'intelligence', complexity: 2, positions: [1,2,4],   attack: 'ranged' },
  { name: 'Necrophos',           id: 'necrolyte',           attribute: 'intelligence', complexity: 1, positions: [2,3],     attack: 'ranged' },
  { name: 'Oracle',              id: 'oracle',              attribute: 'intelligence', complexity: 3, positions: [2,5],     attack: 'ranged' },
  { name: 'Outworld Destroyer',  id: 'obsidian_destroyer',  attribute: 'intelligence', complexity: 2, positions: [2],       attack: 'ranged' },
  { name: 'Puck',                id: 'puck',                attribute: 'intelligence', complexity: 3, positions: [2],       attack: 'ranged' },
  { name: 'Pugna',               id: 'pugna',               attribute: 'intelligence', complexity: 2, positions: [2,4,5],   attack: 'ranged' },
  { name: 'Queen of Pain',       id: 'queenofpain',         attribute: 'intelligence', complexity: 2, positions: [1,2],     attack: 'ranged' },
  { name: 'Ringmaster',          id: 'ringmaster',          attribute: 'intelligence', complexity: 3, positions: [4,5],     attack: 'ranged' },
  { name: 'Rubick',              id: 'rubick',              attribute: 'intelligence', complexity: 3, positions: [2,4,5],   attack: 'ranged' },
  { name: 'Shadow Demon',        id: 'shadow_demon',        attribute: 'intelligence', complexity: 3, positions: [5],       attack: 'ranged' },
  { name: 'Shadow Shaman',       id: 'shadow_shaman',       attribute: 'intelligence', complexity: 1, positions: [5],       attack: 'ranged' },
  { name: 'Silencer',            id: 'silencer',            attribute: 'intelligence', complexity: 1, positions: [2,4,5],   attack: 'ranged' },
  { name: 'Skywrath Mage',       id: 'skywrath_mage',       attribute: 'intelligence', complexity: 2, positions: [2,4,5],   attack: 'ranged' },
  { name: 'Storm Spirit',        id: 'storm_spirit',        attribute: 'intelligence', complexity: 3, positions: [2],       attack: 'ranged' },
  { name: 'Tinker',              id: 'tinker',              attribute: 'intelligence', complexity: 3, positions: [2,5],     attack: 'ranged' },
  { name: 'Warlock',             id: 'warlock',             attribute: 'intelligence', complexity: 2, positions: [4,5],     attack: 'ranged' },
  { name: 'Winter Wyvern',       id: 'winter_wyvern',       attribute: 'intelligence', complexity: 2, positions: [2,4,5],   attack: 'ranged' },
  { name: 'Witch Doctor',        id: 'witch_doctor',        attribute: 'intelligence', complexity: 1, positions: [4,5],     attack: 'ranged' },
  { name: 'Zeus',                id: 'zuus',                attribute: 'intelligence', complexity: 1, positions: [2,4,5],   attack: 'ranged' },

  // ── UNIVERSAL ─────────────────────────────────────────────
  { name: 'Abaddon',           id: 'abaddon',            attribute: 'universal',     complexity: 1, positions: [4,5],       attack: 'melee'  },
  { name: 'Arc Warden',        id: 'arc_warden',         attribute: 'universal',     complexity: 3, positions: [2],         attack: 'ranged' },
  { name: 'Bane',              id: 'bane',               attribute: 'universal',     complexity: 2, positions: [4,5],       attack: 'ranged' },
  { name: 'Batrider',          id: 'batrider',           attribute: 'universal',     complexity: 3, positions: [1,2,3,4,5], attack: 'ranged' },
  { name: 'Beastmaster',       id: 'beastmaster',        attribute: 'universal',     complexity: 2, positions: [1,2,3],     attack: 'melee'  },
  { name: 'Brewmaster',        id: 'brewmaster',         attribute: 'universal',     complexity: 3, positions: [3],         attack: 'melee'  },
  { name: 'Dazzle',            id: 'dazzle',             attribute: 'universal',     complexity: 2, positions: [4,5],       attack: 'ranged' },
  { name: 'Death Prophet',     id: 'death_prophet',      attribute: 'universal',     complexity: 2, positions: [2,3],       attack: 'ranged' },
  { name: 'Enigma',            id: 'enigma',             attribute: 'universal',     complexity: 3, positions: [3,4],       attack: 'ranged' },
  { name: 'Io',                id: 'wisp',               attribute: 'universal',     complexity: 3, positions: [2,4,5],     attack: 'ranged' },
  { name: 'Magnus',            id: 'magnataur',          attribute: 'universal',     complexity: 2, positions: [1,2,3,4],   attack: 'melee'  },
  { name: 'Marci',             id: 'marci',              attribute: 'universal',     complexity: 2, positions: [2,4],       attack: 'melee'  },
  { name: "Nature's Prophet",  id: 'furion',             attribute: 'universal',     complexity: 2, positions: [1,2,4,5],   attack: 'ranged' },
  { name: 'Nyx Assassin',      id: 'nyx_assassin',       attribute: 'universal',     complexity: 2, positions: [2,4],       attack: 'melee'  },
  { name: 'Pangolier',         id: 'pangolier',          attribute: 'universal',     complexity: 3, positions: [2,3],       attack: 'melee'  },
  { name: 'Sand King',         id: 'sand_king',          attribute: 'universal',     complexity: 2, positions: [2,3,4],     attack: 'melee'  },
  { name: 'Snapfire',          id: 'snapfire',           attribute: 'universal',     complexity: 2, positions: [2,3,4,5],   attack: 'ranged' },
  { name: 'Techies',           id: 'techies',            attribute: 'universal',     complexity: 3, positions: [2,4,5],     attack: 'ranged' },
  { name: 'Venomancer',        id: 'venomancer',         attribute: 'universal',     complexity: 1, positions: [2,3,4],     attack: 'ranged' },
  { name: 'Visage',            id: 'visage',             attribute: 'universal',     complexity: 3, positions: [2,3,4],     attack: 'ranged' },
  { name: 'Void Spirit',       id: 'void_spirit',        attribute: 'universal',     complexity: 3, positions: [1,2],       attack: 'melee'  },
  { name: 'Windranger',        id: 'windrunner',         attribute: 'universal',     complexity: 2, positions: [1,2,4],     attack: 'ranged' },
];

// ── STATE ─────────────────────────────────────────────────────
const bannedHeroes = new Set();
const activeFilters = {
  attribute:  new Set(),
  complexity: new Set(),
  position:   new Set(),
  attack:     new Set(),
};
let isSpinning = false;

// ── LABEL MAPS ────────────────────────────────────────────────
const ATTR_LABEL  = { strength: 'Сила', agility: 'Ловкость', intelligence: 'Интеллект', universal: 'Универс.' };
const ATCK_LABEL  = { melee: 'Ближний', ranged: 'Дальний' };

// ── UTILITIES ─────────────────────────────────────────────────
const heroList = () => HEROES;
const imgUrl   = id  => `${CDN}${id}.png`;
const randItem = arr => arr[Math.floor(Math.random() * arr.length)];
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── FILTER LOGIC ──────────────────────────────────────────────
function getPool() {
  return heroList().filter(h => {
    if (bannedHeroes.has(h.id)) return false;
    if (activeFilters.attribute.size  > 0 && !activeFilters.attribute.has(h.attribute))  return false;
    if (activeFilters.complexity.size > 0 && !activeFilters.complexity.has(String(h.complexity))) return false;
    if (activeFilters.attack.size     > 0 && !activeFilters.attack.has(h.attack))    return false;
    if (activeFilters.position.size   > 0) {
      if (!h.positions.some(p => activeFilters.position.has(String(p)))) return false;
    }
    return true;
  });
}

// ── HERO COUNT BADGE ──────────────────────────────────────────
function updateCount() {
  const badge = document.getElementById('heroCount');
  if (!badge) return;
  const avail = getPool().length;
  const total = heroList().length;
  const bans  = bannedHeroes.size;
  badge.textContent = `${avail} / ${total} доступно · ${bans} забанено`;
}

// ── HERO GRID ─────────────────────────────────────────────────
function renderGrid() {
  const grid = document.getElementById('heroGrid');
  grid.innerHTML = '';

  // Sort alphabetically by display name regardless of attribute group
  const sorted = [...heroList()].sort((a, b) => a.name.localeCompare(b.name, 'en'));

  sorted.forEach(hero => {
    const card = document.createElement('div');
    card.className = 'hero-card' + (bannedHeroes.has(hero.id) ? ' banned' : '');
    card.dataset.heroId = hero.id;

    const img = document.createElement('img');
    img.src     = imgUrl(hero.id);
    img.alt     = hero.name;
    img.loading = 'lazy';
    img.onerror = () => { img.style.opacity = '0.2'; };

    const overlay = document.createElement('div');
    overlay.className = 'ban-overlay';

    const nameTag = document.createElement('div');
    nameTag.className = 'card-name';
    nameTag.textContent = hero.name;

    card.appendChild(img);
    card.appendChild(overlay);
    card.appendChild(nameTag);

    card.addEventListener('click',      ()  => toggleBan(hero.id));
    card.addEventListener('mouseenter', e   => showTooltip(e, hero));
    card.addEventListener('mousemove',  e   => moveTooltip(e));
    card.addEventListener('mouseleave', ()  => hideTooltip());

    grid.appendChild(card);
  });

  updateCount();
}

function refreshCard(heroId) {
  const card = document.querySelector(`.hero-card[data-hero-id="${heroId}"]`);
  if (!card) return;
  card.classList.toggle('banned', bannedHeroes.has(heroId));
}

// ── TOOLTIP ───────────────────────────────────────────────────
const tooltipEl   = document.getElementById('heroTooltip');
const ttName      = tooltipEl.querySelector('.tooltip-name');
const ttMeta      = tooltipEl.querySelector('.tooltip-meta');

function showTooltip(e, hero) {
  const banned = bannedHeroes.has(hero.id);
  ttName.textContent = hero.name;
  ttMeta.innerHTML =
    `${ATTR_LABEL[hero.attribute]}<br>` +
    `Сложность: ${'◈'.repeat(hero.complexity)}${'<span style="opacity:.3">◈</span>'.repeat(3 - hero.complexity)}<br>` +
    `Позиции: ${hero.positions.join(', ')}<br>` +
    `Атака: ${ATCK_LABEL[hero.attack]}` +
    (banned ? '<br><span style="color:#ef9a9a;font-weight:700">ЗАБАНЕН</span>' : '');
  tooltipEl.classList.remove('hidden');
  moveTooltip(e);
}
function moveTooltip(e) {
  const tw = tooltipEl.offsetWidth, th = tooltipEl.offsetHeight;
  let x = e.clientX + 14, y = e.clientY + 14;
  if (x + tw > window.innerWidth)  x = e.clientX - tw - 8;
  if (y + th > window.innerHeight) y = e.clientY - th - 8;
  tooltipEl.style.left = x + 'px';
  tooltipEl.style.top  = y + 'px';
}
function hideTooltip() { tooltipEl.classList.add('hidden'); }

// ── HERO DISPLAY ──────────────────────────────────────────────
function displayHero(hero) {
  const imgEl   = document.getElementById('heroImage');
  const phEl    = document.getElementById('heroPlaceholder');
  const nameEl  = document.getElementById('heroName');
  const metaEl  = document.getElementById('heroMeta');
  const cardEl  = document.getElementById('heroDisplay');
  const bgEl    = document.getElementById('heroBg');

  // Set attribute colour class
  cardEl.dataset.attr = hero.attribute;
  cardEl.classList.add('has-hero');

  // Blurred background
  bgEl.style.backgroundImage = `url(${imgUrl(hero.id)})`;

  // Portrait
  imgEl.style.animation = 'none';
  void imgEl.offsetWidth;
  imgEl.src = imgUrl(hero.id);
  imgEl.alt = hero.name;
  imgEl.style.display = 'block';
  imgEl.style.animation = '';

  phEl.style.display = 'none';

  // Hero name
  nameEl.textContent = hero.name;
  nameEl.style.animation = 'none';
  void nameEl.offsetWidth;
  nameEl.style.animation = '';

  // Meta badges
  const attrClass = { strength: 'meta-str', agility: 'meta-agi', intelligence: 'meta-int', universal: 'meta-uni' }[hero.attribute] || 'meta-badge-neutral';
  const diasOn  = '◈'.repeat(hero.complexity);
  const diasOff = `<span style="opacity:.3">${'◈'.repeat(3 - hero.complexity)}</span>`;
  const attackIcon = hero.attack === 'melee' ? '⚔' : '🏹';

  metaEl.innerHTML =
    `<span class="meta-badge ${attrClass}">${ATTR_LABEL[hero.attribute]}</span>` +
    `<span class="meta-badge meta-badge-neutral" style="letter-spacing:1px">${diasOn}${diasOff}</span>` +
    `<span class="meta-badge meta-badge-neutral">Поз: ${hero.positions.join(', ')}</span>` +
    `<span class="meta-badge meta-badge-neutral">${attackIcon} ${ATCK_LABEL[hero.attack]}</span>`;
  metaEl.classList.remove('hidden');
  metaEl.style.animation = 'none';
  void metaEl.offsetWidth;
  metaEl.style.animation = '';
}

function showNoHeroes() {
  const el = document.getElementById('noHeroesMessage');
  el.classList.remove('hidden');
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
  setTimeout(() => el.classList.add('hidden'), 3500);
}

// ── BAN FUNCTIONS ─────────────────────────────────────────────
function toggleBan(heroId) {
  bannedHeroes.has(heroId) ? bannedHeroes.delete(heroId) : bannedHeroes.add(heroId);
  refreshCard(heroId);
  updateCount();
}

function autoBan() {
  const unbanned = heroList().filter(h => !bannedHeroes.has(h.id));
  if (!unbanned.length) return;
  shuffle(unbanned).slice(0, Math.min(10, unbanned.length)).forEach(h => {
    bannedHeroes.add(h.id);
    refreshCard(h.id);
  });
  updateCount();
}

function banAll() {
  heroList().forEach(h => { bannedHeroes.add(h.id); refreshCard(h.id); });
  updateCount();
}

function resetBans() {
  bannedHeroes.clear();
  heroList().forEach(h => refreshCard(h.id));
  updateCount();
}

// ── FILTER FUNCTIONS ──────────────────────────────────────────

/** Check whether a single hero passes all active filter categories (ignores ban state). */
function passesFilters(hero) {
  if (activeFilters.attribute.size  > 0 && !activeFilters.attribute.has(hero.attribute))          return false;
  if (activeFilters.complexity.size > 0 && !activeFilters.complexity.has(String(hero.complexity))) return false;
  if (activeFilters.attack.size     > 0 && !activeFilters.attack.has(hero.attack))                 return false;
  if (activeFilters.position.size   > 0 && !hero.positions.some(p => activeFilters.position.has(String(p)))) return false;
  return true;
}

/**
 * Sync the .filtered-out class on every hero card.
 * Cards that don't match active filters get blurred/dimmed.
 * Banned cards keep their own visual; filtered-out is still applied
 * so both states can coexist (CSS handles the combo).
 */
function refreshGridFilters() {
  const filtersActive = Object.values(activeFilters).some(s => s.size > 0);

  heroList().forEach(hero => {
    const card = document.querySelector(`.hero-card[data-hero-id="${hero.id}"]`);
    if (!card) return;
    if (filtersActive && !passesFilters(hero)) {
      card.classList.add('filtered-out');
    } else {
      card.classList.remove('filtered-out');
    }
  });
}

function toggleFilter(btn) {
  const type  = btn.dataset.filter;
  const value = btn.dataset.value;
  if (activeFilters[type].has(value)) {
    activeFilters[type].delete(value);
    btn.classList.remove('active');
  } else {
    activeFilters[type].add(value);
    btn.classList.add('active');
  }
  updateCount();
  refreshGridFilters();
}

function resetFilters() {
  Object.values(activeFilters).forEach(s => s.clear());
  document.querySelectorAll('.filter-btn.active').forEach(b => b.classList.remove('active'));
  updateCount();
  refreshGridFilters();
}

// ── START ─────────────────────────────────────────────────────
function start() {
  if (isSpinning) return;
  const pool = getPool();
  if (!pool.length) { showNoHeroes(); return; }
  const winner = randItem(pool);
  if (document.getElementById('rouletteModeToggle').checked) {
    runRoulette(pool, winner);
  } else {
    displayHero(winner);
  }
}

// ── ROULETTE ANIMATION ────────────────────────────────────────
const ITEM_W   = 91;   // card width (86) + gap (5)
const FILL     = 65;   // total items in strip
const WIN_I    = 50;   // winning hero index in strip

function runRoulette(pool, winner) {
  isSpinning = true;

  const modal    = document.getElementById('rouletteModal');
  const strip    = document.getElementById('rouletteStrip');
  const resultEl = document.getElementById('rouletteResult');
  const lineEl   = document.getElementById('rouletteLine');
  const startBtn = document.getElementById('startBtn');

  startBtn.disabled = true;
  resultEl.textContent = '';
  strip.innerHTML = '';
  modal.classList.remove('hidden');

  // Build strip: random heroes with winner at WIN_I
  for (let i = 0; i < FILL; i++) {
    const hero = (i === WIN_I) ? winner : randItem(pool);

    const item = document.createElement('div');
    item.className = 'roulette-item';
    item.dataset.idx = i;

    const img = document.createElement('img');
    img.src = imgUrl(hero.id);
    img.alt = hero.name;

    item.appendChild(img);
    strip.appendChild(item);
  }

  // Calculate final translateX so WIN_I is centred under indicator
  const wrapW   = strip.parentElement.offsetWidth;
  const centre  = wrapW / 2;
  const jitter  = (Math.random() - 0.5) * 50;        // ±25px so it doesn't always stop dead-centre
  const finalX  = centre - (WIN_I * ITEM_W + 43) + jitter;

  // Reset to start (no transition)
  strip.style.transition = 'none';
  strip.style.transform  = 'translateX(0px)';
  void strip.offsetWidth;

  // Pulse the centre line while spinning
  lineEl.classList.add('spinning');

  // Kick off animation
  const dur = 5400;
  strip.style.transition = `transform ${dur}ms cubic-bezier(0.06, 0.85, 0.15, 1)`;
  strip.style.transform  = `translateX(${finalX}px)`;

  // After spin ends
  setTimeout(() => {
    lineEl.classList.remove('spinning');

    // Highlight winner card
    const winCard = strip.querySelector(`.roulette-item[data-idx="${WIN_I}"]`);
    if (winCard) winCard.classList.add('winner');

    // Show winner name
    resultEl.textContent = winner.name;
    resultEl.style.animation = 'none';
    void resultEl.offsetWidth;
    resultEl.style.animation = '';

    // Transfer hero to main display after a beat
    setTimeout(() => {
      displayHero(winner);

      // Close modal
      setTimeout(() => {
        modal.classList.add('hidden');
        isSpinning = false;
        startBtn.disabled = false;
      }, 900);
    }, 700);
  }, dur);
}

// ── PARTICLE SYSTEM ───────────────────────────────────────────
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Space theme: white stars with rare cold-blue and warm hints
  const COLORS = [
    [255, 255, 255], // white (dominant)
    [255, 255, 255], // white
    [255, 255, 255], // white
    [210, 225, 255], // cold blue-white
    [255, 245, 220], // warm white
  ];
  const COUNT = 70;
  let W, H;
  const pts = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function mkParticle(preplace) {
    const [r, g, b] = COLORS[Math.floor(Math.random() * COLORS.length)];
    return {
      x:     Math.random() * W,
      y:     preplace ? Math.random() * H : Math.random() * H,
      vx:    (Math.random() - 0.5) * 0.04,
      vy:    (Math.random() - 0.5) * 0.04,
      size:  Math.random() * 1.2 + 0.2,
      maxA:  Math.random() * 0.6 + 0.15,
      alpha: 0,
      life:  0,
      span:  Math.random() * 400 + 250,
      r, g, b,
      phase: Math.random() * Math.PI * 2,
    };
  }

  for (let i = 0; i < COUNT; i++) pts.push(mkParticle(true));

  function frame() {
    ctx.clearRect(0, 0, W, H);

    for (let i = pts.length - 1; i >= 0; i--) {
      const p = pts[i];
      p.life++;
      p.x += p.vx;
      p.y += p.vy;

      // Twinkle: oscillating alpha
      const t = p.life / p.span;
      const twinkle = 0.6 + 0.4 * Math.sin(p.life * 0.045 + p.phase);
      p.alpha = (t < 0.15 ? p.maxA * (t / 0.15)
               : t > 0.85 ? p.maxA * ((1 - t) / 0.15)
               : p.maxA) * twinkle;

      if (p.life >= p.span) {
        pts[i] = mkParticle(false);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.shadowBlur  = p.size * 4;
      ctx.shadowColor = `rgba(${p.r},${p.g},${p.b},0.8)`;
      ctx.fillStyle   = `rgba(${p.r},${p.g},${p.b},1)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(frame);
  }
  frame();
}

// ── INIT ──────────────────────────────────────────────────────
function init() {
  renderGrid();
  initParticles();

  // Filter toggles
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => toggleFilter(btn));
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', resetFilters);
  document.getElementById('startBtn').addEventListener('click', start);
  document.getElementById('autoBanBtn').addEventListener('click', autoBan);
  document.getElementById('banAllBtn').addEventListener('click', banAll);
  document.getElementById('resetBansBtn').addEventListener('click', resetBans);

  // Close roulette modal by clicking backdrop (only when not spinning)
  document.getElementById('rouletteModal').addEventListener('click', e => {
    if (e.target === e.currentTarget && !isSpinning) {
      e.currentTarget.classList.add('hidden');
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !isSpinning) start();
    if (e.key === 'Escape' && !isSpinning) {
      document.getElementById('rouletteModal').classList.add('hidden');
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
