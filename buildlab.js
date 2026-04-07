'use strict';
/* ================================================================
   BUILD LAB — buildlab.js
   Hero selection, weighted item generation, drop animation, AI desc
   ================================================================ */

// ── CDN ──────────────────────────────────────────────────────────
const HERO_CDN = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/';
const ITEM_CDN = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/';

// ── HERO DATA ─────────────────────────────────────────────────────
// attribute: strength | agility | intelligence | universal
const LAB_HEROES = [
  // STRENGTH
  { name:'Alchemist',          id:'alchemist',           attribute:'strength',      complexity:2, positions:[1,4,5],     attack:'melee'  },
  { name:'Axe',                id:'axe',                 attribute:'strength',      complexity:1, positions:[3],         attack:'melee'  },
  { name:'Bristleback',        id:'bristleback',         attribute:'strength',      complexity:1, positions:[1,2,3],     attack:'melee'  },
  { name:'Centaur Warrunner',  id:'centaur',             attribute:'strength',      complexity:1, positions:[3],         attack:'melee'  },
  { name:'Chaos Knight',       id:'chaos_knight',        attribute:'strength',      complexity:2, positions:[1,3],       attack:'melee'  },
  { name:'Clockwerk',          id:'rattletrap',          attribute:'strength',      complexity:2, positions:[3,4,5],     attack:'melee'  },
  { name:'Dawnbreaker',        id:'dawnbreaker',         attribute:'strength',      complexity:2, positions:[1,4],       attack:'melee'  },
  { name:'Doom',               id:'doom_bringer',        attribute:'strength',      complexity:2, positions:[1,3],       attack:'melee'  },
  { name:'Dragon Knight',      id:'dragon_knight',       attribute:'strength',      complexity:1, positions:[1,2,3],     attack:'melee'  },
  { name:'Earth Spirit',       id:'earth_spirit',        attribute:'strength',      complexity:3, positions:[2,3,4,5],   attack:'melee'  },
  { name:'Earthshaker',        id:'earthshaker',         attribute:'strength',      complexity:2, positions:[2,3,4],     attack:'melee'  },
  { name:'Elder Titan',        id:'elder_titan',         attribute:'strength',      complexity:3, positions:[3,4],       attack:'melee'  },
  { name:'Huskar',             id:'huskar',              attribute:'strength',      complexity:2, positions:[1,2,3],     attack:'ranged' },
  { name:'Kunkka',             id:'kunkka',              attribute:'strength',      complexity:2, positions:[1,2,3,4],   attack:'melee'  },
  { name:'Largo',              id:'largo',               attribute:'strength',      complexity:3, positions:[3,4,5],     attack:'melee'  },
  { name:'Legion Commander',   id:'legion_commander',    attribute:'strength',      complexity:2, positions:[1,3],       attack:'melee'  },
  { name:'Lifestealer',        id:'life_stealer',        attribute:'strength',      complexity:2, positions:[1,3],       attack:'melee'  },
  { name:'Lone Druid',         id:'lone_druid',          attribute:'strength',      complexity:3, positions:[1,2,3],     attack:'ranged' },
  { name:'Lycan',              id:'lycan',               attribute:'strength',      complexity:2, positions:[1,2,3],     attack:'melee'  },
  { name:'Mars',               id:'mars',                attribute:'strength',      complexity:2, positions:[3],         attack:'melee'  },
  { name:'Night Stalker',      id:'night_stalker',       attribute:'strength',      complexity:2, positions:[1,3],       attack:'melee'  },
  { name:'Ogre Magi',          id:'ogre_magi',           attribute:'strength',      complexity:1, positions:[2,3,4,5],   attack:'melee'  },
  { name:'Omniknight',         id:'omniknight',          attribute:'strength',      complexity:1, positions:[3,4,5],     attack:'melee'  },
  { name:'Phoenix',            id:'phoenix',             attribute:'strength',      complexity:3, positions:[3,4,5],     attack:'ranged' },
  { name:'Primal Beast',       id:'primal_beast',        attribute:'strength',      complexity:2, positions:[1,3],       attack:'melee'  },
  { name:'Pudge',              id:'pudge',               attribute:'strength',      complexity:2, positions:[2,3,4,5],   attack:'melee'  },
  { name:'Slardar',            id:'slardar',             attribute:'strength',      complexity:1, positions:[1,2,3],     attack:'melee'  },
  { name:'Spirit Breaker',     id:'spirit_breaker',      attribute:'strength',      complexity:1, positions:[2,3,4,5],   attack:'melee'  },
  { name:'Sven',               id:'sven',                attribute:'strength',      complexity:1, positions:[1],         attack:'melee'  },
  { name:'Tidehunter',         id:'tidehunter',          attribute:'strength',      complexity:1, positions:[2,3],       attack:'melee'  },
  { name:'Timbersaw',          id:'shredder',            attribute:'strength',      complexity:3, positions:[2,3],       attack:'melee'  },
  { name:'Tiny',               id:'tiny',                attribute:'strength',      complexity:2, positions:[1,2,3,4],   attack:'melee'  },
  { name:'Treant Protector',   id:'treant',              attribute:'strength',      complexity:2, positions:[3,4,5],     attack:'melee'  },
  { name:'Tusk',               id:'tusk',                attribute:'strength',      complexity:1, positions:[3,4,5],     attack:'melee'  },
  { name:'Underlord',          id:'abyssal_underlord',   attribute:'strength',      complexity:2, positions:[3],         attack:'melee'  },
  { name:'Undying',            id:'undying',             attribute:'strength',      complexity:2, positions:[3,4,5],     attack:'melee'  },
  { name:'Wraith King',        id:'skeleton_king',       attribute:'strength',      complexity:1, positions:[1,3],       attack:'melee'  },
  // AGILITY
  { name:'Anti-Mage',          id:'antimage',            attribute:'agility',       complexity:2, positions:[1],         attack:'melee'  },
  { name:'Bloodseeker',        id:'bloodseeker',         attribute:'agility',       complexity:1, positions:[1],         attack:'melee'  },
  { name:'Bounty Hunter',      id:'bounty_hunter',       attribute:'agility',       complexity:2, positions:[2,4,5],     attack:'melee'  },
  { name:'Broodmother',        id:'broodmother',         attribute:'agility',       complexity:3, positions:[1,2,3],     attack:'melee'  },
  { name:'Clinkz',             id:'clinkz',              attribute:'agility',       complexity:2, positions:[1,2],       attack:'ranged' },
  { name:'Drow Ranger',        id:'drow_ranger',         attribute:'agility',       complexity:1, positions:[1,2],       attack:'ranged' },
  { name:'Ember Spirit',       id:'ember_spirit',        attribute:'agility',       complexity:3, positions:[2,3],       attack:'melee'  },
  { name:'Faceless Void',      id:'faceless_void',       attribute:'agility',       complexity:2, positions:[1],         attack:'melee'  },
  { name:'Gyrocopter',         id:'gyrocopter',          attribute:'agility',       complexity:2, positions:[1,2,4],     attack:'ranged' },
  { name:'Hoodwink',           id:'hoodwink',            attribute:'agility',       complexity:2, positions:[2,4,5],     attack:'ranged' },
  { name:'Juggernaut',         id:'juggernaut',          attribute:'agility',       complexity:2, positions:[1],         attack:'melee'  },
  { name:'Kez',                id:'kez',                 attribute:'agility',       complexity:3, positions:[1,2],       attack:'melee'  },
  { name:'Luna',               id:'luna',                attribute:'agility',       complexity:2, positions:[1],         attack:'ranged' },
  { name:'Medusa',             id:'medusa',              attribute:'agility',       complexity:2, positions:[1,2,3],     attack:'ranged' },
  { name:'Meepo',              id:'meepo',               attribute:'agility',       complexity:3, positions:[1,2],       attack:'melee'  },
  { name:'Mirana',             id:'mirana',              attribute:'agility',       complexity:2, positions:[1,2,5],     attack:'ranged' },
  { name:'Monkey King',        id:'monkey_king',         attribute:'agility',       complexity:3, positions:[1,2,3,4],   attack:'melee'  },
  { name:'Morphling',          id:'morphling',           attribute:'agility',       complexity:3, positions:[1,2,5],     attack:'ranged' },
  { name:'Naga Siren',         id:'naga_siren',          attribute:'agility',       complexity:3, positions:[1,5],       attack:'melee'  },
  { name:'Phantom Assassin',   id:'phantom_assassin',    attribute:'agility',       complexity:1, positions:[1,2],       attack:'melee'  },
  { name:'Phantom Lancer',     id:'phantom_lancer',      attribute:'agility',       complexity:2, positions:[1],         attack:'melee'  },
  { name:'Razor',              id:'razor',               attribute:'agility',       complexity:1, positions:[1,2,3],     attack:'ranged' },
  { name:'Riki',               id:'riki',                attribute:'agility',       complexity:2, positions:[1,4],       attack:'melee'  },
  { name:'Shadow Fiend',       id:'nevermore',           attribute:'agility',       complexity:2, positions:[1,2],       attack:'ranged' },
  { name:'Slark',              id:'slark',               attribute:'agility',       complexity:2, positions:[1,2,4],     attack:'melee'  },
  { name:'Sniper',             id:'sniper',              attribute:'agility',       complexity:1, positions:[1,2,4],     attack:'ranged' },
  { name:'Spectre',            id:'spectre',             attribute:'agility',       complexity:3, positions:[1],         attack:'melee'  },
  { name:'Templar Assassin',   id:'templar_assassin',    attribute:'agility',       complexity:2, positions:[1,2],       attack:'ranged' },
  { name:'Terrorblade',        id:'terrorblade',         attribute:'agility',       complexity:3, positions:[1],         attack:'ranged' },
  { name:'Troll Warlord',      id:'troll_warlord',       attribute:'agility',       complexity:2, positions:[1],         attack:'ranged' },
  { name:'Ursa',               id:'ursa',                attribute:'agility',       complexity:1, positions:[1,3],       attack:'melee'  },
  { name:'Vengeful Spirit',    id:'vengefulspirit',      attribute:'agility',       complexity:1, positions:[2,4,5],     attack:'ranged' },
  { name:'Viper',              id:'viper',               attribute:'agility',       complexity:1, positions:[1,2],       attack:'ranged' },
  { name:'Weaver',             id:'weaver',              attribute:'agility',       complexity:2, positions:[1,2,3,4,5], attack:'ranged' },
  // INTELLIGENCE
  { name:'Ancient Apparition', id:'ancient_apparition',  attribute:'intelligence',  complexity:2, positions:[5],         attack:'ranged' },
  { name:'Chen',               id:'chen',                attribute:'intelligence',  complexity:3, positions:[5],         attack:'ranged' },
  { name:'Crystal Maiden',     id:'crystal_maiden',      attribute:'intelligence',  complexity:1, positions:[5],         attack:'ranged' },
  { name:'Dark Seer',          id:'dark_seer',           attribute:'intelligence',  complexity:3, positions:[3,4],       attack:'ranged' },
  { name:'Dark Willow',        id:'dark_willow',         attribute:'intelligence',  complexity:2, positions:[2,4,5],     attack:'ranged' },
  { name:'Disruptor',          id:'disruptor',           attribute:'intelligence',  complexity:1, positions:[5],         attack:'ranged' },
  { name:'Enchantress',        id:'enchantress',         attribute:'intelligence',  complexity:2, positions:[3,4],       attack:'ranged' },
  { name:'Grimstroke',         id:'grimstroke',          attribute:'intelligence',  complexity:2, positions:[4,5],       attack:'ranged' },
  { name:'Invoker',            id:'invoker',             attribute:'intelligence',  complexity:3, positions:[1,2,4,5],   attack:'ranged' },
  { name:'Keeper of the Light',id:'keeper_of_the_light', attribute:'intelligence',  complexity:2, positions:[2,4,5],     attack:'ranged' },
  { name:'Leshrac',            id:'leshrac',             attribute:'intelligence',  complexity:2, positions:[3,4],       attack:'ranged' },
  { name:'Lich',               id:'lich',                attribute:'intelligence',  complexity:1, positions:[5],         attack:'ranged' },
  { name:'Lina',               id:'lina',                attribute:'intelligence',  complexity:2, positions:[1,2,4],     attack:'ranged' },
  { name:'Lion',               id:'lion',                attribute:'intelligence',  complexity:1, positions:[4,5],       attack:'ranged' },
  { name:'Muerta',             id:'muerta',              attribute:'intelligence',  complexity:2, positions:[1,2,4],     attack:'ranged' },
  { name:'Necrophos',          id:'necrolyte',           attribute:'intelligence',  complexity:1, positions:[2,3],       attack:'ranged' },
  { name:'Oracle',             id:'oracle',              attribute:'intelligence',  complexity:3, positions:[2,5],       attack:'ranged' },
  { name:'Outworld Destroyer', id:'obsidian_destroyer',  attribute:'intelligence',  complexity:2, positions:[2],         attack:'ranged' },
  { name:'Puck',               id:'puck',                attribute:'intelligence',  complexity:3, positions:[2],         attack:'ranged' },
  { name:'Pugna',              id:'pugna',               attribute:'intelligence',  complexity:2, positions:[2,4,5],     attack:'ranged' },
  { name:'Queen of Pain',      id:'queenofpain',         attribute:'intelligence',  complexity:2, positions:[1,2],       attack:'ranged' },
  { name:'Ringmaster',         id:'ringmaster',          attribute:'intelligence',  complexity:3, positions:[4,5],       attack:'ranged' },
  { name:'Rubick',             id:'rubick',              attribute:'intelligence',  complexity:3, positions:[2,4,5],     attack:'ranged' },
  { name:'Shadow Demon',       id:'shadow_demon',        attribute:'intelligence',  complexity:3, positions:[5],         attack:'ranged' },
  { name:'Shadow Shaman',      id:'shadow_shaman',       attribute:'intelligence',  complexity:1, positions:[5],         attack:'ranged' },
  { name:'Silencer',           id:'silencer',            attribute:'intelligence',  complexity:1, positions:[2,4,5],     attack:'ranged' },
  { name:'Skywrath Mage',      id:'skywrath_mage',       attribute:'intelligence',  complexity:2, positions:[2,4,5],     attack:'ranged' },
  { name:'Storm Spirit',       id:'storm_spirit',        attribute:'intelligence',  complexity:3, positions:[2],         attack:'ranged' },
  { name:'Tinker',             id:'tinker',              attribute:'intelligence',  complexity:3, positions:[2,5],       attack:'ranged' },
  { name:'Warlock',            id:'warlock',             attribute:'intelligence',  complexity:2, positions:[4,5],       attack:'ranged' },
  { name:'Winter Wyvern',      id:'winter_wyvern',       attribute:'intelligence',  complexity:2, positions:[2,4,5],     attack:'ranged' },
  { name:'Witch Doctor',       id:'witch_doctor',        attribute:'intelligence',  complexity:1, positions:[4,5],       attack:'ranged' },
  { name:'Zeus',               id:'zuus',                attribute:'intelligence',  complexity:1, positions:[2,4,5],     attack:'ranged' },
  // UNIVERSAL
  { name:'Abaddon',            id:'abaddon',             attribute:'universal',     complexity:1, positions:[4,5],       attack:'melee'  },
  { name:'Arc Warden',         id:'arc_warden',          attribute:'universal',     complexity:3, positions:[2],         attack:'ranged' },
  { name:'Bane',               id:'bane',                attribute:'universal',     complexity:2, positions:[4,5],       attack:'ranged' },
  { name:'Batrider',           id:'batrider',            attribute:'universal',     complexity:3, positions:[1,2,3,4,5], attack:'ranged' },
  { name:'Beastmaster',        id:'beastmaster',         attribute:'universal',     complexity:2, positions:[1,2,3],     attack:'melee'  },
  { name:'Brewmaster',         id:'brewmaster',          attribute:'universal',     complexity:3, positions:[3],         attack:'melee'  },
  { name:'Dazzle',             id:'dazzle',              attribute:'universal',     complexity:2, positions:[4,5],       attack:'ranged' },
  { name:'Death Prophet',      id:'death_prophet',       attribute:'universal',     complexity:2, positions:[2,3],       attack:'ranged' },
  { name:'Enigma',             id:'enigma',              attribute:'universal',     complexity:3, positions:[3,4],       attack:'ranged' },
  { name:'Io',                 id:'wisp',                attribute:'universal',     complexity:3, positions:[2,4,5],     attack:'ranged' },
  { name:'Magnus',             id:'magnataur',           attribute:'universal',     complexity:2, positions:[1,2,3,4],   attack:'melee'  },
  { name:'Marci',              id:'marci',               attribute:'universal',     complexity:2, positions:[2,4],       attack:'melee'  },
  { name:"Nature's Prophet",   id:'furion',              attribute:'universal',     complexity:2, positions:[1,2,4,5],   attack:'ranged' },
  { name:'Nyx Assassin',       id:'nyx_assassin',        attribute:'universal',     complexity:2, positions:[2,4],       attack:'melee'  },
  { name:'Pangolier',          id:'pangolier',           attribute:'universal',     complexity:3, positions:[2,3],       attack:'melee'  },
  { name:'Sand King',          id:'sand_king',           attribute:'universal',     complexity:2, positions:[2,3,4],     attack:'melee'  },
  { name:'Snapfire',           id:'snapfire',            attribute:'universal',     complexity:2, positions:[2,3,4,5],   attack:'ranged' },
  { name:'Techies',            id:'techies',             attribute:'universal',     complexity:3, positions:[2,4,5],     attack:'ranged' },
  { name:'Venomancer',         id:'venomancer',          attribute:'universal',     complexity:1, positions:[2,3,4],     attack:'ranged' },
  { name:'Visage',             id:'visage',              attribute:'universal',     complexity:3, positions:[2,3,4],     attack:'ranged' },
  { name:'Void Spirit',        id:'void_spirit',         attribute:'universal',     complexity:3, positions:[1,2],       attack:'melee'  },
  { name:'Windranger',         id:'windrunner',          attribute:'universal',     complexity:2, positions:[1,2,4],     attack:'ranged' },
];

// ── ITEM POOLS ───────────────────────────────────────────────────
// tier: boots | core | utility | cursed
// id = Dota 2 CDN item name
const ITEM_POOLS = {
  boots: [
    { name:'Phase Boots',        id:'phase_boots',      tier:'boots'   },
    { name:'Power Treads',       id:'power_treads',     tier:'boots'   },
    { name:'Arcane Boots',       id:'arcane_boots',     tier:'boots'   },
    { name:'Tranquil Boots',     id:'tranquil_boots',   tier:'boots'   },
    { name:'Guardian Greaves',   id:'guardian_greaves', tier:'boots'   },
    { name:'Travel Boots',       id:'travel_boots',     tier:'boots'   },
    { name:'Boots of Bearing',   id:'boots_of_bearing', tier:'boots'   },
  ],
  core: [
    { name:"Aghanim's Scepter",  id:'ultimate_scepter', tier:'core'    },
    { name:"Aghanim's Shard",    id:'aghanims_shard',   tier:'core'    },
    { name:'Radiance',           id:'radiance',         tier:'core'    },
    { name:'Battle Fury',        id:'bfury',            tier:'core'    },
    { name:'Manta Style',        id:'manta',            tier:'core'    },
    { name:'Butterfly',          id:'butterfly',        tier:'core'    },
    { name:'Eye of Skadi',       id:'skadi',            tier:'core'    },
    { name:'Satanic',            id:'satanic',          tier:'core'    },
    { name:'Heart of Tarrasque', id:'heart',            tier:'core'    },
    { name:'Black King Bar',     id:'black_king_bar',   tier:'core'    },
    { name:'Mjollnir',           id:'mjollnir',         tier:'core'    },
    { name:'Desolator',          id:'desolator',        tier:'core'    },
    { name:'Daedalus',           id:'greater_crit',     tier:'core'    },
    { name:'Monkey King Bar',    id:'monkey_king_bar',  tier:'core'    },
    { name:'Assault Cuirass',    id:'assault',          tier:'core'    },
    { name:'Nullifier',          id:'nullifier',        tier:'core'    },
    { name:'Silver Edge',        id:'silver_edge',      tier:'core'    },
    { name:'Diffusal Blade',     id:'diffusal_blade',   tier:'core'    },
    { name:'Bloodstone',         id:'bloodstone',       tier:'core'    },
    { name:'Octarine Core',      id:'octarine_core',    tier:'core'    },
    { name:'Refresher Orb',      id:'refresher',        tier:'core'    },
    { name:'Gleipnir',           id:'gleipnir',         tier:'core'    },
    { name:'Kaya and Yasha',     id:'kaya_yasha',       tier:'core'    },
    { name:'Sange and Yasha',    id:'sange_yasha',      tier:'core'    },
    { name:'Hurricane Pike',     id:'hurricane_pike',   tier:'core'    },
    { name:'Skull Basher',       id:'skull_basher',     tier:'core'    },
    { name:'Abyssal Blade',      id:'abyssal_blade',    tier:'core'    },
    { name:'Bloodthorn',         id:'bloodthorn',       tier:'core'    },
    { name:'Ethereal Blade',     id:'ethereal_blade',   tier:'core'    },
    { name:'Dragon Lance',       id:'dragon_lance',     tier:'core'    },
  ],
  utility: [
    { name:'Blink Dagger',       id:'blink',            tier:'utility' },
    { name:'Force Staff',        id:'force_staff',      tier:'utility' },
    { name:"Eul's Scepter",      id:'cyclone',          tier:'utility' },
    { name:'Glimmer Cape',       id:'glimmer_cape',     tier:'utility' },
    { name:'Ghost Scepter',      id:'ghost',            tier:'utility' },
    { name:'Aeon Disk',          id:'aeon_disk',        tier:'utility' },
    { name:'Lotus Orb',          id:'lotus_orb',        tier:'utility' },
    { name:'Pipe of Insight',    id:'pipe',             tier:'utility' },
    { name:'Crimson Guard',      id:'crimson_guard',    tier:'utility' },
    { name:"Linken's Sphere",    id:'sphere',           tier:'utility' },
    { name:'Orchid Malevolence', id:'orchid',           tier:'utility' },
    { name:'Rod of Atos',        id:'rod_of_atos',      tier:'utility' },
    { name:'Scythe of Vyse',     id:'sheepstick',       tier:'utility' },
    { name:'Veil of Discord',    id:'veil',             tier:'utility' },
    { name:'Shadow Blade',       id:'invis_sword',      tier:'utility' },
    { name:'Mekansm',            id:'mekansm',          tier:'utility' },
    { name:'Solar Crest',        id:'solar_crest',      tier:'utility' },
    { name:'Blade Mail',         id:'blade_mail',       tier:'utility' },
    { name:"Heaven's Halberd",   id:'heavens_halberd',  tier:'utility' },
    { name:"Vladmir's Offering", id:'vladmir',          tier:'utility' },
    { name:'Armlet',             id:'armlet',           tier:'utility' },
  ],
  cursed: [
    { name:'Dagon Lvl 5',        id:'dagon_5',          tier:'cursed'  },
    { name:'Mask of Madness',    id:'mask_of_madness',  tier:'cursed'  },
    { name:'Armlet of Mordiggian',id:'armlet',          tier:'cursed'  },
    { name:'Echo Sabre',         id:'echo_sabre',       tier:'cursed'  },
    { name:'Ethereal Blade',     id:'ethereal_blade',   tier:'cursed'  },
    { name:'Solar Crest',        id:'solar_crest',      tier:'cursed'  },
    { name:'Vanguard',           id:'vanguard',         tier:'cursed'  },
    { name:'Sange',              id:'sange',            tier:'cursed'  },
    { name:'Yasha',              id:'yasha',            tier:'cursed'  },
    { name:'Kaya',               id:'kaya',             tier:'cursed'  },
    { name:"Heaven's Halberd",   id:'heavens_halberd',  tier:'cursed'  },
    { name:"Vladmir's Offering", id:'vladmir',          tier:'cursed'  },
    { name:'Refresher Orb',      id:'refresher',        tier:'cursed'  },
    { name:'Radiance',           id:'radiance',         tier:'cursed'  },
    { name:'Bloodstone',         id:'bloodstone',       tier:'cursed'  },
    { name:'Daedalus',           id:'greater_crit',     tier:'cursed'  },
  ],
};

// Fallback AI descriptions (used when server is offline / no API key)
const FALLBACK_DESCRIPTIONS = [
  {
    buildName: 'Спидран в пабе',
    buildIdea: 'Просто иди быстро и бей всех подряд, пока кто-нибудь не пожалуется.',
    howItWorks: 'Купи Phase Boots, кликай как бешеный, и обвиняй тиммейтов когда всё провалится. Теоретически работает если враги боятся конфликтов.',
    whyItsCursed: 'Минимум два предмета из этого набора смотрят друг на друга с нескрываемым отвращением.',
    playstyle: 'Фидь до 15 минуты, потом фармь лес делая вид что есть план. Плана нет.',
  },
  {
    buildName: 'Философский урон',
    buildIdea: 'Что вообще такое урон? Цифры? Или это скорее ощущение?',
    howItWorks: 'В ранней игре ты теоретически наносишь урон пока предметы ещё едут. В мид и лейте становишься ходячей философской дискуссией.',
    whyItsCursed: 'Кто-то смотрел на эту сборку и сказал "а может и сработает". Этот кто-то ошибся.',
    playstyle: 'Спамь способности при полной мане, откупись один раз, потом зависни на 30 секунд "реконнектясь".',
  },
  {
    buildName: 'Секретный Документ',
    buildIdea: 'Эта сборка настолько нестандартная, что её публичное обсуждение может нарушать правила.',
    howItWorks: 'Шаг 1: купи предметы. Шаг 2: надейся. Шаг 3: обвини Valve.',
    whyItsCursed: 'Синергию предметов здесь можно описать как "вдохновляющую" — в том смысле, что ты вдохновлён надеждой что это сработает.',
    playstyle: 'Играй как будто у тебя 9000 MMR. Умирай как будто 900. Повтори.',
  },
];

// ── STATE ─────────────────────────────────────────────────────────
let selectedHero    = null;
let currentBuild    = null;
let buildCount      = 0;
const sessionBuilds = new Set();   // hashes of previously generated builds
const sessionHistory = [];         // { hero, items[] } for display

// ── DOM REFERENCES ────────────────────────────────────────────────
const labHeroGrid   = document.getElementById('labHeroGrid');
const heroSearch    = document.getElementById('heroSearch');
const heroCountEl   = document.getElementById('heroCount');
const heroSlot      = document.getElementById('heroSlot');
const slotPlaceholder = document.getElementById('slotPlaceholder');
const slotHeroDisplay = document.getElementById('slotHeroDisplay');
const slotHeroBg    = document.getElementById('slotHeroBg');
const slotHeroImg   = document.getElementById('slotHeroImg');
const slotHeroName  = document.getElementById('slotHeroName');
const slotHeroMeta  = document.getElementById('slotHeroMeta');
const generateBtn   = document.getElementById('generateBtn');
const rerollBtn     = document.getElementById('rerollBtn');
const randomBtn     = document.getElementById('randomBtn');
const aiIdle        = document.getElementById('aiIdle');
const aiLoading     = document.getElementById('aiLoading');
const aiResult      = document.getElementById('aiResult');
const itemGridEl    = document.getElementById('itemGrid');
const buildCountEl  = document.getElementById('buildCount');
const historyList   = document.getElementById('historyList');
const labToast      = document.getElementById('labToast');

// ── UTILITIES ─────────────────────────────────────────────────────
function rand(arr)  { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function buildHash(items) {
  return items.map(i => i.id).sort().join('|');
}

function showToast(msg, duration = 2200) {
  labToast.textContent = msg;
  labToast.classList.add('show');
  setTimeout(() => labToast.classList.remove('show'), duration);
}

const ATTR_LABEL    = { strength:'Сила', agility:'Ловкость', intelligence:'Интеллект', universal:'Универсал' };
const ATCK_LABEL    = { melee:'Ближний', ranged:'Дальний' };
// English versions used for API payload only
const ATTR_LABEL_EN = { strength:'Strength', agility:'Agility', intelligence:'Intelligence', universal:'Universal' };
const ATCK_LABEL_EN = { melee:'Melee', ranged:'Ranged' };

// ── HERO GRID ─────────────────────────────────────────────────────
function renderHeroGrid(filter = '') {
  const q = filter.toLowerCase().trim();
  const filtered = q
    ? LAB_HEROES.filter(h => h.name.toLowerCase().includes(q))
    : LAB_HEROES;

  const sorted = [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'en'));

  heroCountEl.textContent = sorted.length;
  labHeroGrid.innerHTML = '';

  sorted.forEach(hero => {
    const card = document.createElement('div');
    card.className = 'lab-hero-card';
    card.setAttribute('draggable', 'true');
    card.dataset.heroId = hero.id;

    const img = document.createElement('img');
    img.src    = HERO_CDN + hero.id + '.png';
    img.alt    = hero.name;
    img.loading = 'lazy';
    img.onerror = () => { img.style.opacity = '0.15'; };

    const dot = document.createElement('div');
    dot.className = `card-attr-dot attr-dot-${hero.attribute}`;

    card.appendChild(img);
    card.appendChild(dot);

    // Click to select
    card.addEventListener('click', () => selectHero(hero));

    // Drag
    card.addEventListener('dragstart', e => {
      e.dataTransfer.setData('heroId', hero.id);
      card.classList.add('dragging');
      setTimeout(() => card.classList.remove('dragging'), 0);
    });

    // Highlight if selected
    if (selectedHero && selectedHero.id === hero.id) {
      card.classList.add('selected');
    }

    labHeroGrid.appendChild(card);
  });
}

// ── HERO SELECTION ────────────────────────────────────────────────
function selectHero(hero) {
  selectedHero = hero;

  // Update grid highlight
  document.querySelectorAll('.lab-hero-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.heroId === hero.id);
  });

  // Show in slot
  slotPlaceholder.style.display   = 'none';
  slotHeroDisplay.style.display   = 'block';
  heroSlot.classList.add('has-hero');

  const imgUrl = HERO_CDN + hero.id + '.png';
  slotHeroBg.style.backgroundImage = `url('${imgUrl}')`;
  slotHeroImg.src = imgUrl;
  slotHeroImg.alt = hero.name;
  slotHeroName.textContent = hero.name;

  // Meta badges
  const attrClass = { strength:'slot-badge-str', agility:'slot-badge-agi', intelligence:'slot-badge-int', universal:'slot-badge-uni' };
  const posLabel  = hero.positions.map(p => `Поз ${p}`).join(' · ');
  slotHeroMeta.innerHTML = `
    <span class="slot-badge ${attrClass[hero.attribute]}">${ATTR_LABEL[hero.attribute]}</span>
    <span class="slot-badge slot-badge-neutral">${ATCK_LABEL[hero.attack]}</span>
    <span class="slot-badge slot-badge-neutral">${posLabel}</span>
    ${'◈'.repeat(hero.complexity)}<span style="opacity:.3">${'◈'.repeat(3 - hero.complexity)}</span>
  `;

  generateBtn.disabled = false;
  generateBtn.querySelector('.btn-generate-text').textContent = 'ГЕНЕРИРОВАТЬ';
}

// ── DROP ZONE ─────────────────────────────────────────────────────
function setupDragDrop() {
  heroSlot.addEventListener('dragover', e => {
    e.preventDefault();
    heroSlot.classList.add('drag-over');
  });
  heroSlot.addEventListener('dragleave', () => {
    heroSlot.classList.remove('drag-over');
  });
  heroSlot.addEventListener('drop', e => {
    e.preventDefault();
    heroSlot.classList.remove('drag-over');
    const heroId = e.dataTransfer.getData('heroId');
    const hero   = LAB_HEROES.find(h => h.id === heroId);
    if (hero) selectHero(hero);
  });
}

// ── BUILD GENERATION ──────────────────────────────────────────────
// Weighted: 1 boots + 1-3 core + 1-2 utility + 0-2 cursed = 6 items
function generateBuild() {
  const rng = Math.random();
  let cursedCount  = rng < 0.25 ? (Math.random() < 0.4 ? 2 : 1) : 0;
  let utilityCount = 1 + (Math.random() < 0.55 ? 1 : 0);
  let coreCount    = 6 - 1 - cursedCount - utilityCount;

  // Safety clamps
  if (coreCount < 1)    { coreCount = 1; utilityCount = Math.max(1, 6 - 1 - cursedCount - 1); }
  if (coreCount > 4)    { coreCount = 4; utilityCount = 6 - 1 - coreCount - cursedCount; }

  const build = [];
  const used  = new Set();

  function pickFrom(pool) {
    if (!pool || pool.length === 0) return null;
    let item, tries = 0;
    do {
      item = rand(pool);
      tries++;
    } while (used.has(item.id) && tries < 30);
    used.add(item.id);
    return item;
  }

  // 1 boot
  const boot = pickFrom(ITEM_POOLS.boots);
  if (boot) build.push(boot);

  // Core
  for (let i = 0; i < coreCount; i++) {
    const item = pickFrom(ITEM_POOLS.core);
    if (item) build.push(item);
  }

  // Utility
  for (let i = 0; i < utilityCount; i++) {
    const item = pickFrom(ITEM_POOLS.utility);
    if (item) build.push(item);
  }

  // Cursed
  for (let i = 0; i < cursedCount; i++) {
    const item = pickFrom(ITEM_POOLS.cursed);
    if (item) build.push(item);
  }

  // Pad to 6 if anything failed
  while (build.length < 6) {
    const item = pickFrom(ITEM_POOLS.core);
    if (item) build.push(item);
    else break;
  }

  return build;
}

// ── ITEM DROP ANIMATION ───────────────────────────────────────────
function clearItemSlots() {
  for (let i = 0; i < 6; i++) {
    const slot = document.getElementById(`slot-${i}`);
    slot.innerHTML = '<div class="item-slot-empty-icon">⬡</div>';
    slot.className = 'item-slot';
  }
}

function dropItems(items) {
  clearItemSlots();

  items.forEach((item, idx) => {
    const delay = 80 + idx * (120 + Math.random() * 80); // 120–200ms between drops

    setTimeout(() => {
      const slot = document.getElementById(`slot-${idx}`);
      if (!slot) return;

      // Clear placeholder
      slot.innerHTML = '';

      // Set tier class
      slot.className = `item-slot item-tier-${item.tier}`;

      // Build inner content
      const content = document.createElement('div');
      content.className = 'item-content';

      const img = document.createElement('img');
      img.className = 'item-img';
      img.src       = ITEM_CDN + item.id + '.png';
      img.alt       = item.name;
      img.onerror   = () => {
        img.style.display = 'none';
        content.style.background = 'rgba(255,255,255,0.05)';
        content.style.display = 'flex';
        content.style.alignItems = 'center';
        content.style.justifyContent = 'center';
        content.style.fontSize = '20px';
        content.innerHTML = '⚔';
      };

      const tierBar  = document.createElement('div');
      tierBar.className = 'item-tier-bar';

      const nameLabel = document.createElement('div');
      nameLabel.className = 'item-name-label';
      nameLabel.textContent = item.name;

      content.appendChild(img);
      content.appendChild(tierBar);
      content.appendChild(nameLabel);
      slot.appendChild(content);

      // Trigger drop animation
      slot.classList.add('dropping');
      content.classList.add('visible');

      // Land glow after animation lands (~250ms in)
      setTimeout(() => {
        slot.classList.remove('dropping');
        slot.classList.add('land-glow');
        setTimeout(() => slot.classList.remove('land-glow'), 700);
      }, 280);

    }, delay);
  });
}

// ── AI DESCRIPTION ────────────────────────────────────────────────
function setAiState(state) {
  aiIdle.style.display    = state === 'idle'    ? 'flex' : 'none';
  aiLoading.style.display = state === 'loading' ? 'flex' : 'none';
  aiResult.style.display  = state === 'result'  ? 'flex' : 'none';
}

async function callGeminiAPI(hero, items) {
  setAiState('loading');

  const itemNames = items.map(i => i.name).join(', ');
  const cursedItems = items.filter(i => i.tier === 'cursed').map(i => i.name);
  const roles       = hero.positions.map(p => `Position ${p}`).join(', ');

  try {
    const response = await fetch('/api/generate-build-description', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        heroName:      hero.name,
        heroAttribute: ATTR_LABEL_EN[hero.attribute],
        heroAttack:    ATCK_LABEL_EN[hero.attack],
        heroRole:      roles,
        items:         itemNames,
        cursedItems:   cursedItems.join(', '),
        cursedCount:   cursedItems.length,
      }),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    if (data.error) throw new Error(data.error);

    renderAiDescription(data);
  } catch (err) {
    // Use fallback description
    const fallback = rand(FALLBACK_DESCRIPTIONS);
    renderAiDescription(fallback, true);
  }
}

function renderAiDescription(data, isFallback = false) {
  setAiState('result');

  aiResult.innerHTML = `
    <div class="ai-build-name">
      <span class="ai-build-name-label">НАЗВАНИЕ СБОРКИ</span>
      ${escHtml(data.buildName || 'Безымянная Катастрофа')}
    </div>
    ${isFallback ? `<div class="ai-error">⚠ ИИ недоступен — показываем демо описание. Запусти <code>node server.js</code> и открой сайт через <code>http://localhost:3001/buildlab.html</code></div>` : ''}
    <div class="ai-section">
      <div class="ai-section-label">КОНЦЕПЦИЯ</div>
      <div class="ai-section-text">${escHtml(data.buildIdea || '')}</div>
    </div>
    <div class="ai-section-divider"></div>
    <div class="ai-section">
      <div class="ai-section-label">КАК ЭТО РАБОТАЕТ</div>
      <div class="ai-section-text">${escHtml(data.howItWorks || '')}</div>
    </div>
    <div class="ai-section-divider"></div>
    <div class="ai-section">
      <div class="ai-section-label cursed-label">☠ ПОЧЕМУ ЭТО ПРОКЛЯТО</div>
      <div class="ai-section-text">${escHtml(data.whyItsCursed || '')}</div>
    </div>
    <div class="ai-section-divider"></div>
    <div class="ai-section">
      <div class="ai-section-label">СТИЛЬ ИГРЫ</div>
      <div class="ai-section-text">${escHtml(data.playstyle || '')}</div>
    </div>
  `;
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── SESSION HISTORY ───────────────────────────────────────────────
function addToHistory(hero, items) {
  buildCount++;
  buildCountEl.textContent = `${buildCount} ${buildCount === 1 ? 'сборка' : buildCount < 5 ? 'сборки' : 'сборок'}`;

  sessionHistory.unshift({ hero, items });
  if (sessionHistory.length > 8) sessionHistory.pop();

  renderHistory();
}

function renderHistory() {
  if (sessionHistory.length === 0) {
    historyList.innerHTML = '<div style="font-size:10px;color:var(--dim);padding:4px 0;">Пока нет сборок</div>';
    return;
  }
  historyList.innerHTML = sessionHistory.map((entry, i) => `
    <div class="history-item">
      <div class="history-num">${buildCount - i}</div>
      <span class="history-item-hero">${escHtml(entry.hero.name)}</span>
      <span style="opacity:.4">·</span>
      <span style="font-size:9px;color:var(--dim)">${entry.items.filter(it => it.tier === 'cursed').length} прокл.</span>
    </div>
  `).join('');
}

// ── GENERATE & REROLL LOGIC ───────────────────────────────────────
function doGenerate() {
  if (!selectedHero) return;

  // Try to avoid duplicate builds (up to 20 attempts)
  let build;
  let attempts = 0;
  do {
    build = generateBuild();
    attempts++;
  } while (sessionBuilds.has(buildHash(build)) && attempts < 20);

  if (sessionBuilds.has(buildHash(build))) {
    showToast('Все сборки изучены! Генерируем дубликат.');
  }

  sessionBuilds.add(buildHash(build));
  currentBuild = build;

  dropItems(build);
  addToHistory(selectedHero, build);
  callGeminiAPI(selectedHero, build);

  rerollBtn.style.display = 'inline-flex';
  generateBtn.querySelector('.btn-generate-text').textContent = 'ПЕРЕГЕНЕРИРОВАТЬ';
}

// ── EVENT LISTENERS ───────────────────────────────────────────────
heroSearch.addEventListener('input',  () => renderHeroGrid(heroSearch.value));

generateBtn.addEventListener('click', doGenerate);

rerollBtn.addEventListener('click', () => {
  if (!selectedHero) return;
  doGenerate();
  showToast('Реролл — тот же герой, новый хаос.');
});

randomBtn.addEventListener('click', () => {
  const hero = rand(LAB_HEROES);
  selectHero(hero);
  // Scroll to hero in grid
  const card = document.querySelector(`.lab-hero-card[data-hero-id="${hero.id}"]`);
  if (card) card.scrollIntoView({ behavior:'smooth', block:'nearest' });
  showToast(`Случайный герой: ${hero.name}`);
});

// ── INIT ──────────────────────────────────────────────────────────
function init() {
  renderHeroGrid();
  setupDragDrop();
}

init();
