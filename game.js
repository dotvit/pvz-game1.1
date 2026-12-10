document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault(), { passive: false });
document.addEventListener('gesturechange', e => e.preventDefault(), { passive: false });

const SAVE_KEY = 'pvz_merge_save_v7';
let currentLang = localStorage.getItem('pvz_lang') || ((navigator.language || '').startsWith('en') ? 'en' : 'ru');

function t(ru, en) { return currentLang === 'en' ? en : ru; }
function itemName(cfg) { return currentLang === 'en' && cfg.nameEn ? cfg.nameEn : cfg.name; }
function tierName(tier) { return currentLang === 'en' && tier.nameEn ? tier.nameEn : tier.name; }
function storyName(story) { return currentLang === 'en' && story.nameEn ? story.nameEn : story.name; }
function stageTitle(stage) { return currentLang === 'en' && stage.titleEn ? stage.titleEn : stage.title; }

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2400);
}

function bindClick(id, handler) {
  const el = document.getElementById(id);
  if (el) el.onclick = handler;
}
const SVG_ICONS = {
  1: `<svg viewBox="0 0 64 64" fill="none"><rect x="6" y="14" width="52" height="36" rx="6" fill="#FDE68A" stroke="#92400E" stroke-width="3"/><path d="M8 16L32 35L56 16" stroke="#92400E" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="34" r="6" fill="#EF4444" stroke="#7F1D1D" stroke-width="2"/><rect x="13" y="40" width="14" height="4" rx="2" fill="#D97706"/></svg>`,
  2: `<svg viewBox="0 0 64 64" fill="none"><rect x="8" y="20" width="48" height="32" rx="5" fill="#60A5FA" stroke="#1E3A8A" stroke-width="3"/><rect x="6" y="14" width="52" height="10" rx="3" fill="#93C5FD" stroke="#1E3A8A" stroke-width="3"/><rect x="27" y="14" width="10" height="38" fill="#FBBF24" stroke="#92400E" stroke-width="2"/><rect x="13" y="34" width="10" height="8" rx="1.5" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1.5"/></svg>`,
  3: `<svg viewBox="0 0 64 64" fill="none"><path d="M18 22H44L48 50H14L18 22Z" fill="#34D399" stroke="#064E3B" stroke-width="3"/><path d="M44 26C52 26 54 32 54 37C54 42 50 45 46 45" stroke="#064E3B" stroke-width="4" stroke-linecap="round"/><path d="M16 28L8 24L15 35" fill="#A7F3D0" stroke="#064E3B" stroke-width="3"/><rect x="22" y="15" width="18" height="7" rx="3" fill="#059669" stroke="#064E3B" stroke-width="3"/><circle cx="31" cy="36" r="5" fill="#FEF08A"/></svg>`,
  4: `<svg viewBox="0 0 64 64" fill="none"><rect x="8" y="10" width="48" height="34" rx="5" fill="#1F2937" stroke="#111827" stroke-width="3"/><rect x="13" y="15" width="38" height="24" rx="2" fill="#A78BFA"/><path d="M15 35L25 24L33 31L41 21L49 35H15Z" fill="#DDD6FE"/><rect x="27" y="44" width="10" height="8" fill="#4B5563" stroke="#111827" stroke-width="2"/><rect x="19" y="51" width="26" height="5" rx="2.5" fill="#6B7280" stroke="#111827" stroke-width="2"/></svg>`,
  5: `<svg viewBox="0 0 64 64" fill="none"><rect x="17" y="6" width="30" height="52" rx="6" fill="#F59E0B" stroke="#78350F" stroke-width="3"/><rect x="21" y="12" width="22" height="38" rx="2" fill="#1E293B"/><circle cx="32" cy="28" r="7" fill="#38BDF8"/><path d="M29 28L31 30L35 26" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/><rect x="28" y="8" width="8" height="2" rx="1" fill="#78350F"/></svg>`,
  6: `<svg viewBox="0 0 64 64" fill="none"><path d="M36 12H44L48 46" stroke="#FBBF24" stroke-width="4" stroke-linecap="round"/><path d="M16 47H48" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/><path d="M18 45H44" stroke="#F87171" stroke-width="3" stroke-linecap="round"/><circle cx="15" cy="49" r="6" fill="#334155" stroke="#0F172A" stroke-width="2.5"/><circle cx="49" cy="49" r="6" fill="#334155" stroke="#0F172A" stroke-width="2.5"/></svg>`,
  7: `<svg viewBox="0 0 64 64" fill="none"><rect x="14" y="8" width="36" height="48" rx="5" fill="#1E293B" stroke="#0F172A" stroke-width="3"/><rect x="19" y="13" width="26" height="32" rx="3" fill="#0F172A" stroke="#F472B6" stroke-width="2"/><circle cx="32" cy="23" r="6" fill="#EC4899" stroke="#FBCFE8" stroke-width="2"/><circle cx="32" cy="37" r="5" fill="#8B5CF6" stroke="#DDD6FE" stroke-width="2"/><rect x="22" y="49" width="12" height="3" rx="1.5" fill="#38BDF8"/><circle cx="42" cy="50.5" r="2" fill="#10B981"/></svg>`,
  8: `<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="10" width="40" height="24" rx="3" fill="#0F172A" stroke="#38BDF8" stroke-width="2.5"/><path d="M16 29L24 19L31 25L39 16L48 29H16Z" fill="#7DD3FC"/><rect x="6" y="22" width="6" height="24" rx="2" fill="#334155" stroke="#0F172A" stroke-width="2"/><rect x="52" y="22" width="6" height="24" rx="2" fill="#334155" stroke="#0F172A" stroke-width="2"/><rect x="16" y="40" width="32" height="6" rx="2" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/></svg>`
};

function getItemSvgHtml(lvl, isMini = false) {
  const wrapClass = isMini ? 'svg-mini-wrap' : 'svg-item-wrap';
  const fallbackSvg = (SVG_ICONS[lvl] || '').replace(/"/g, '&quot;');
  return '<span class="' + wrapClass + '"><img src="item_' + lvl + '.webp" alt="" onerror="this.parentElement.innerHTML=\'' + fallbackSvg + '\'" /></span>';
}

const UI_ICONS = {
  coin: '<img src="icon_coin.webp" alt="" class="ui-inline-icon" onerror="this.outerHTML=\'💰\'" />',
  star: '<img src="icon_star.webp" alt="" class="ui-inline-icon" onerror="this.outerHTML=\'⭐\'" />',
  fire: '<img src="icon_fire.webp" alt="" class="ui-inline-icon" onerror="this.outerHTML=\'🔥\'" />'
};
const ITEMS_CONFIG = [
  null,
  { lvl: 1, name: 'Конверт', nameEn: 'Envelope', basePrice: 8, xp: 1, patience: 30 },
  { lvl: 2, name: 'Коробка', nameEn: 'Box', basePrice: 20, xp: 3, patience: 36 },
  { lvl: 3, name: 'Чайник', nameEn: 'Kettle', basePrice: 52, xp: 7, patience: 44 },
  { lvl: 4, name: 'Монитор', nameEn: 'Monitor', basePrice: 135, xp: 15, patience: 54 },
  { lvl: 5, name: 'Смартфон', nameEn: 'Smartphone', basePrice: 350, xp: 32, patience: 68 },
  { lvl: 6, name: 'Самокат', nameEn: 'E-Scooter', basePrice: 900, xp: 70, patience: 115 },
  { lvl: 7, name: 'Игровой ПК', nameEn: 'Gaming PC', basePrice: 2350, xp: 150, patience: 165 },
  { lvl: 8, name: 'Кинотеатр', nameEn: 'Home Cinema', basePrice: 6200, xp: 320, patience: 230 }
];



const PVZ_TIERS = [
  null,
  { lvl: 1, name: 'Гараж', nameEn: 'Garage', maxItemLvl: 2, bonus: 0, reqRep: 0, costCoins: 0 },
  { lvl: 2, name: 'Подвал', nameEn: 'Basement', maxItemLvl: 3, bonus: 0.15, reqRep: 180, costCoins: 750 },
  { lvl: 3, name: 'У метро', nameEn: 'Subway Hub', maxItemLvl: 4, bonus: 0.30, reqRep: 950, costCoins: 5500 },
  { lvl: 4, name: 'Точка в ЖК', nameEn: 'City Point', maxItemLvl: 5, bonus: 0.50, reqRep: 4200, costCoins: 38000 },
  { lvl: 5, name: 'Флагман ТЦ', nameEn: 'Mall Flagship', maxItemLvl: 6, bonus: 0.75, reqRep: 16500, costCoins: 240000 },
  { lvl: 6, name: 'Мега-хаб', nameEn: 'Mega Hub', maxItemLvl: 8, bonus: 1.10, reqRep: 58000, costCoins: 1400000 }
];


const AVATARS = [
  { img: 'avatar_1.webp', emoji: '🧑' },
  { img: 'avatar_2.webp', emoji: '👩' },
  { img: 'avatar_3.webp', emoji: '🧔' },
  { img: 'avatar_4.webp', emoji: '👵' },
  { img: 'avatar_5.webp', emoji: '🧑‍💻' },
  { img: 'avatar_6.webp', emoji: '👱‍♀️' },
  { img: 'avatar_7.webp', emoji: '🧢' },
  { img: 'avatar_8.webp', emoji: '👩‍💼' },
  { img: 'avatar_9.webp', emoji: '🎧' },
  { img: 'avatar_10.webp', emoji: '👴' },
  { img: 'avatar_11.webp', emoji: '👩‍👧' },
  { img: 'avatar_12.webp', emoji: '☕' }
];
const VIP_AVATARS = [
  { img: 'avatar_vip.webp', emoji: '👑' },
  { img: 'avatar_vip_2.webp', emoji: '🕶️' }
];

[...AVATARS, ...VIP_AVATARS].forEach(a => {
  if (a && a.img) { const img = new Image(); img.src = a.img; }
});


function renderAvatarHtml(avatarData) {

  if (!avatarData) return '🧑';
  if (typeof avatarData === 'string') return avatarData;
  return '<img src="' + avatarData.img + '" alt="" class="client-avatar-img" onerror="this.outerHTML=\'' + avatarData.emoji + '\'" />';
}

function getMaxAllowedItemLvl(pvzLvl = 1) { return (PVZ_TIERS[Math.min(PVZ_TIERS.length - 1, pvzLvl)] || {}).maxItemLvl || 2; }
const PVZ_CHAPTERS = {
  1: {
    img: 'story_pvz_1.webp', badgeRu: 'ГЛАВА 1 • СТАРЫЙ ГАРАЖ', badgeEn: 'CHAPTER 1 • OLD GARAGE',
    lines: [
      { ru: 'Ну что, напарник, вот наш первый пункт выдачи! Пока тут только старый гараж и пара полок.', en: 'Well partner, here is our first pickup point! Just an old garage and a couple of shelves for now.' },
      { ru: 'Перетаскивай одинаковые посылки друг на друга — так мы укрупняем заказы для клиентов!', en: 'Drag matching parcels onto each other — that is how we upgrade orders for our customers!' },
      { ru: 'Не заставляй гостей ждать у стойки. Заработаем монеты — переедем в место получше!', en: 'Do not keep guests waiting. Earn coins and we will move to a better spot!' }
    ]
  },
  2: {
    img: 'story_pvz_2.webp', badgeRu: 'ГЛАВА 2 • ПРОСТОРНЫЙ ПОДВАЛ', badgeEn: 'CHAPTER 2 • BASEMENT HUB',
    lines: [
      { ru: 'Очередь в гараж уже выстроилась до самой дороги! Пора расширяться.', en: 'The line outside the garage reaches the road! Time to expand.' },
      { ru: 'Мы сняли просторное цокольное помещение с крепкими стеллажами. Места хватит всем!', en: 'We rented a spacious basement with sturdy racks. Plenty of room for everyone!' },
      { ru: 'Теперь нам доверяют крупную бытовую технику — в заказах появились чайники!', en: 'Suppliers now trust us with appliances — kettles are unlocked in orders!' }
    ]
  },
  3: {
    img: 'story_pvz_3.webp', badgeRu: 'ГЛАВА 3 • ПАВИЛЬОН У МЕТРО', badgeEn: 'CHAPTER 3 • SUBWAY PAVILION',
    lines: [
      { ru: 'О твоём безупречном сервисе заговорил весь район. Пора выходить на свет!', en: 'The whole district talks about your great service. Time to step into the spotlight!' },
      { ru: 'Светлый павильон с панорамными окнами у выхода из метро — поток гостей вырастет в разы.', en: 'A bright pavilion right at the subway exit — customer traffic is about to skyrocket.' },
      { ru: 'К нам начали заходить щедрые VIP-клиенты, а на склад поступили мониторы!', en: 'Generous VIP guests are arriving, and monitors are now available!' }
    ]
  },
  4: {
    img: 'story_pvz_4.webp', badgeRu: 'ГЛАВА 4 • ТОЧКА В ЭЛИТНОМ ЖК', badgeEn: 'CHAPTER 4 • RESIDENTIAL TOWER',
    lines: [
      { ru: 'Конкуренты поставили через дорогу бездушный постамат, но жители ЖК выбрали наш живой сервис!', en: 'Rivals placed a soulless parcel locker across the street, but residents chose our warm service!' },
      { ru: 'Открываем дизайнерский филиал прямо на первом этаже башни.', en: 'Opening our designer branch right on the ground floor of the tower.' },
      { ru: 'Теперь в заказах доступны топовые смартфоны — держи марку!', en: 'Top-tier smartphones are now unlocked in orders — keep up the great work!' }
    ]
  },
  5: {
    img: 'story_pvz_5.webp', badgeRu: 'ГЛАВА 5 • ФЛАГМАН В ТЦ', badgeEn: 'CHAPTER 5 • MALL FLAGSHIP',
    lines: [
      { ru: 'О нашем ПВЗ вышел репортаж в городских новостях! Нас знает весь город.', en: 'Local news aired a story about our pickup point! The whole city knows us now.' },
      { ru: 'Администрация главного ТЦ отдала нам центральный атриум со скоростными лентами.', en: 'The main mall gave us the central atrium with high-speed conveyor belts.' },
      { ru: 'Ассортимент снова вырос: разблокированы электросамокаты!', en: 'Our catalog grew again: electric scooters are now unlocked!' }
    ]
  },
  6: {
    img: 'story_pvz_6.webp', badgeRu: 'ГЛАВА 6 • МЕГА-ХАБ БУДУЩЕГО', badgeEn: 'CHAPTER 6 • FUTURE MEGA-HUB',
    lines: [
      { ru: 'Стеклянный купол, рой дронов-доставщиков в небе и статус главного логистического хаба страны!', en: 'A glass dome, delivery drones in the sky, and the status of the country’s main logistics hub!' },
      { ru: 'Мы прошли путь от старого гаража до вершины логистической империи.', en: 'We came all the way from an old garage to the top of a logistics empire.' },
      { ru: 'Открыты все категории товаров, включая игровые ПК и домашние кинотеатры!', en: 'All item categories are unlocked, including gaming PCs and home theaters!' }
    ]
  }
};
let activeStory = null;

function renderStoryStep() {
  if (!activeStory) return;
  const { ch, idx } = activeStory;
  const isEn = currentLang === 'en';
  document.getElementById('story-chapter-badge').innerText = isEn ? ch.badgeEn : ch.badgeRu;
  document.getElementById('story-speaker-name').innerText = isEn ? 'Old Gus' : 'Степаныч';
  document.getElementById('story-dialog-text').innerText = isEn ? ch.lines[idx].en : ch.lines[idx].ru;
  document.getElementById('btn-skip-story').innerText = isEn ? 'Skip ⏭' : 'Пропустить ⏭';
  const isLast = idx >= ch.lines.length - 1;
  document.getElementById('btn-story-next').innerText = isLast ? (isEn ? 'To work! 🚀' : 'За работу! 🚀') : (isEn ? 'Next ▶' : 'Далее ▶');
  document.getElementById('story-comic-dots').innerHTML = ch.lines.map((_, i) => `<span class="story-dot ${i === idx ? 'active' : ''}"></span>`).join('');
}

function advanceStory(e) {
  if (e && e.target && e.target.id === 'btn-skip-story') return;
  if (!activeStory) return;
  if (activeStory.idx < activeStory.ch.lines.length - 1) {
    activeStory.idx++;
    audioEngine.sfxClick();
    renderStoryStep();
  } else {
    closeStoryModal();
  }
}

function closeStoryModal() {
  activeStory = null;
  const modal = document.getElementById('story-modal');
  if (modal) modal.classList.remove('open');
  if (state.storyId) setPaused(false);
}

function playPvzStory(lvl) {
  const ch = PVZ_CHAPTERS[lvl];
  if (!ch) return;
  setPaused(true);
  activeStory = { ch, idx: 0 };
  const img = document.getElementById('story-comic-img');
  if (img) img.src = ch.img;
  renderStoryStep();
  document.getElementById('story-modal').classList.add('open');
}
const STORIES = {
  car: {
    id: 'car', name: 'Ретро-машина мечты', nameEn: 'Dream Retro Car', icon: '🚗',
    stages: [
      { title: '1. Выкупить кузов классики', titleEn: '1. Buy classic car body', cost: 800, waitSec: 45, bonus: 0.08 },
      { title: '2. Пескоструй и грунтовка', titleEn: '2. Sandblasting & primer', cost: 2200, waitSec: 60, bonus: 0.16 },
      { title: '3. Сварка порогов и днища', titleEn: '3. Frame & floor welding', cost: 5500, waitSec: 80, bonus: 0.25 },
      { title: '4. Спортивная подвеска', titleEn: '4. Sport coilover suspension', cost: 13000, waitSec: 100, bonus: 0.35 },
      { title: '5. Дисковые тормоза в круг', titleEn: '5. Performance disc brakes', cost: 29000, waitSec: 130, bonus: 0.46 },
      { title: '6. Контрактный мотор V8', titleEn: '6. Contract V8 engine', cost: 64000, waitSec: 160, bonus: 0.58 },
      { title: '7. Коробка передач и кардан', titleEn: '7. Gearbox & driveshaft', cost: 135000, waitSec: 190, bonus: 0.72 },
      { title: '8. Титановый выхлоп', titleEn: '8. Titanium exhaust system', cost: 280000, waitSec: 230, bonus: 0.88 },
      { title: '9. Кованые диски и слики', titleEn: '9. Forged wheels & tires', cost: 560000, waitSec: 270, bonus: 1.08 },
      { title: '10. Покраска в красный металлик', titleEn: '10. Metallic red paintjob', cost: 1100000, waitSec: 320, bonus: 1.32 },
      { title: '11. Кожаный салон и руль', titleEn: '11. Leather interior & wheel', cost: 2100000, waitSec: 380, bonus: 1.65 },
      { title: '12. Хром-декор и ретро-аудио', titleEn: '12. Chrome trim & retro audio', cost: 4000000, waitSec: 450, bonus: 2.20 }
    ]
  },
  flat: {
    id: 'flat', name: 'Квартира мечты', nameEn: 'Dream Apartment', icon: '🏢',
    stages: [
      { title: '1. Первый взнос за студию', titleEn: '1. Studio down payment', cost: 800, waitSec: 45, bonus: 0.08 },
      { title: '2. Демонтаж и перегородки', titleEn: '2. Layout & partitions', cost: 2200, waitSec: 60, bonus: 0.16 },
      { title: '3. Черновая стяжка пола', titleEn: '3. Concrete floor screed', cost: 5500, waitSec: 80, bonus: 0.25 },
      { title: '4. Медная электропроводка', titleEn: '4. Copper electrical wiring', cost: 13000, waitSec: 100, bonus: 0.35 },
      { title: '5. Шумоизоляция и тёплый пол', titleEn: '5. Soundproofing & heated floor', cost: 29000, waitSec: 130, bonus: 0.46 },
      { title: '6. Выравнивание и покраска стен', titleEn: '6. Wall plaster & painting', cost: 64000, waitSec: 160, bonus: 0.58 },
      { title: '7. Дубовый паркет и двери', titleEn: '7. Oak parquet & doors', cost: 135000, waitSec: 190, bonus: 0.72 },
      { title: '8. Ванная и тропический душ', titleEn: '8. Bathroom & rain shower', cost: 280000, waitSec: 230, bonus: 0.88 },
      { title: '9. Дизайнерская кухня', titleEn: '9. Designer kitchen set', cost: 560000, waitSec: 270, bonus: 1.08 },
      { title: '10. Встроенная техника', titleEn: '10. Built-in appliances', cost: 1100000, waitSec: 320, bonus: 1.32 },
      { title: '11. Мебель в гостиную и спальню', titleEn: '11. Living & bedroom furniture', cost: 2100000, waitSec: 380, bonus: 1.65 },
      { title: '12. Умный дом и трековый свет', titleEn: '12. Smart home & track lights', cost: 4000000, waitSec: 450, bonus: 2.20 }
    ]
  },
  estate: {
    id: 'estate', name: 'Загородная усадьба', nameEn: 'Country Estate', icon: '🏡',
    stages: [
      { title: '1. Участок у соснового леса', titleEn: '1. Pine forest land plot', cost: 800, waitSec: 45, bonus: 0.08 },
      { title: '2. Расчистка и геодезия', titleEn: '2. Land clearing & survey', cost: 2200, waitSec: 60, bonus: 0.16 },
      { title: '3. Скважина, септик и свет', titleEn: '3. Well, septic & power grid', cost: 5500, waitSec: 80, bonus: 0.25 },
      { title: '4. Монолитный фундамент', titleEn: '4. Monolithic foundation', cost: 13000, waitSec: 100, bonus: 0.35 },
      { title: '5. Сруб из клееного бруса', titleEn: '5. Glulam timber walls', cost: 29000, waitSec: 130, bonus: 0.46 },
      { title: '6. Кровля и панорамные окна', titleEn: '6. Roof & panoramic windows', cost: 64000, waitSec: 160, bonus: 0.58 },
      { title: '7. Котельная и тёплый контур', titleEn: '7. Heating & insulation', cost: 135000, waitSec: 190, bonus: 0.72 },
      { title: '8. Русская баня на дровах', titleEn: '8. Wood-fired sauna house', cost: 280000, waitSec: 230, bonus: 0.88 },
      { title: '9. Летняя терраса и барбекю', titleEn: '9. Summer terrace & BBQ', cost: 560000, waitSec: 270, bonus: 1.08 },
      { title: '10. Ландшафтный дизайн и сад', titleEn: '10. Landscape garden & lawn', cost: 1100000, waitSec: 320, bonus: 1.32 },
      { title: '11. Подогреваемый бассейн', titleEn: '11. Heated outdoor pool', cost: 2100000, waitSec: 380, bonus: 1.65 },
      { title: '12. Умные ворота и автополив', titleEn: '12. Smart gates & irrigation', cost: 4000000, waitSec: 450, bonus: 2.20 }
    ]
  }
};

const UPG_I18N = {
  speed: { ru: 'Скорость ленты', en: 'Conveyor Speed', img: 'upg_speed.webp', emoji: '⏩' },
  cells: { ru: 'Расширить склад', en: 'Expand Storage', img: 'upg_cells.webp', emoji: '📦' },
  margin: { ru: 'Чаевые', en: 'Tips Bonus', img: 'upg_margin.webp', emoji: '💰' },
  scanner: { ru: 'Авто-сканер', en: 'Auto-Scanner', img: 'upg_scanner.webp', emoji: '📟' },
  offline: { ru: 'Оффлайн-доход', en: 'Offline Income', img: 'upg_offline.webp', emoji: '⏳' }
};
function getCurrentPowerOrderValue(pvzLvl = 1) {
  const maxAllowed = getMaxAllowedItemLvl(pvzLvl);
  const base = ITEMS_CONFIG[maxAllowed].basePrice;
  const pvzBonus = 1 + ((PVZ_TIERS[Math.min(PVZ_TIERS.length - 1, pvzLvl)] || {}).bonus || 0);
  let dreamBonus = 1;
  let marginLvl = 1;
  try {
    if (state && state.dreamStage > 0) {
      dreamBonus = 1 + (STORIES[state.storyId] || STORIES.car).stages[Math.min(11, state.dreamStage - 1)].bonus;
    }
    if (state && state.upgrades && state.upgrades.margin) {
      marginLvl = state.upgrades.margin.lvl;
    }
  } catch (e) {}
  const marginMult = (1 + (marginLvl - 1) * 0.18) * Math.pow(1.45, Math.floor((marginLvl - 1) / 10));
  return Math.round(base * pvzBonus * dreamBonus * marginMult);
}



function generateQuest(questNumber = 1, pvzLvl = 1) {
  const maxAllowed = getMaxAllowedItemLvl(pvzLvl);
  const powerVal = getCurrentPowerOrderValue(pvzLvl);
  const nextTier = PVZ_TIERS[pvzLvl + 1];
  const baseRepReward = nextTier ? Math.max(5, Math.round(nextTier.reqRep * 0.035)) : Math.round(80 * Math.pow(1.18, questNumber - 1));

  const types = ['serve_any', 'merge', 'serve_item'];
  if (questNumber >= 3 && pvzLvl >= 2) types.push('vip');
  const type = types[(questNumber - 1) % types.length];

  if (type === 'merge') {
    const target = Math.min(45, Math.max(8, Math.round(7 + questNumber * 1.6)));
    return { num: questNumber, type, target, progress: 0, titleRu: 'Сделать слияний: ' + target, titleEn: 'Make merges: ' + target, rewardCoins: Math.round(powerVal * 2.5), rewardXp: baseRepReward };
  }
  if (type === 'vip') {
    const target = Math.min(5, Math.max(1, Math.floor(questNumber / 4) + 1));
    return { num: questNumber, type, target, progress: 0, titleRu: 'Обслужить VIP-клиентов: ' + target, titleEn: 'Serve VIP clients: ' + target, rewardCoins: Math.round(powerVal * 4.2), rewardXp: Math.round(baseRepReward * 1.4) };
  }
  if (type === 'serve_item') {
    const reqLvl = Math.min(maxAllowed, Math.max(1, 1 + (questNumber % maxAllowed)));
    const cfg = ITEMS_CONFIG[reqLvl];
    const target = Math.max(3, Math.round(6 - reqLvl * 0.35 + questNumber * 0.35));
    return { num: questNumber, type, reqLvl, target, progress: 0, titleRu: 'Выдать ' + cfg.name + ': ' + target + ' шт.', titleEn: 'Deliver ' + cfg.nameEn + ': ' + target, rewardCoins: Math.round(powerVal * 3.0), rewardXp: Math.round(baseRepReward * 1.15) };
  }
  const target = Math.min(35, Math.max(6, Math.round(5 + questNumber * 1.4)));
  return { num: questNumber, type: 'serve_any', target, progress: 0, titleRu: 'Выдать любых заказов: ' + target, titleEn: 'Complete orders: ' + target, rewardCoins: Math.round(powerVal * 2.6), rewardXp: baseRepReward };
}


const audioEngine = {
  ctx: null, bgmTimer: null, step: 0,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  },
  playTone(freq, duration, type = 'sine', vol = 0.15, slideTo = null) {
    if (!state.settings.sfxEnabled || state.settings.sfxVolume <= 0) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    gain.gain.setValueAtTime(vol * (state.settings.sfxVolume / 100), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(now); osc.stop(now + duration);
  },
  sfxMerge(lvl) { const b = 280 + lvl * 55; this.playTone(b, 0.14, 'triangle', 0.22, b * 1.45); },
  sfxCoin() { this.playTone(880, 0.08, 'sine', 0.18); setTimeout(() => this.playTone(1320, 0.14, 'sine', 0.18), 65); },
  sfxVip() { this.playTone(523, 0.1, 'triangle', 0.2); setTimeout(() => this.playTone(659, 0.1, 'triangle', 0.2), 90); setTimeout(() => this.playTone(784, 0.18, 'triangle', 0.22), 180); },
  sfxClick() { this.playTone(420, 0.05, 'sine', 0.1); },
  startMusic() {
    if (this.bgmTimer) return;
    const notes = [261.6, 329.6, 392.0, 329.6, 293.7, 349.2, 440.0, 349.2];
    this.bgmTimer = setInterval(() => {
      if (isPaused || !state.storyId || !state.settings.musicEnabled || state.settings.musicVolume <= 0) return;
      this.init();
      if (!this.ctx) return;
      const freq = notes[this.step % notes.length]; this.step++;
      const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.06 * (state.settings.musicVolume / 100), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.44);
    }, 480);
  }
};
const BAD_WORDS = ['хуй', 'пизд', 'ебат', 'ебан', 'бля', 'сук', 'муда', 'гандон', 'пидор', 'педик', 'шлюх', 'залуп', 'дроч', 'fuck', 'shit', 'bitch', 'dick', 'cock', 'pussy', 'nigger', 'nazi', 'hitler', 'гитлер', 'игил', 'terror', 'admin', 'moder', 'админ'];
const RESERVED_NICKS = ['ЛогистПро', 'КорольПВЗ', 'МастерСклада', 'ЭкспрессБосс', 'Сортировщик77', 'ПВЗ_Магнат', 'PVZ_Magnate', 'StorageMaster', 'DeliveryKing', 'ExpressBoss', 'Sorter77'];

function validateNickname(rawNick) {
  const nick = (rawNick || '').trim();
  if (nick.length < 3 || nick.length > 16) return { ok: false, msg: t('Ник должен быть от 3 до 16 символов', 'Nickname must be 3-16 characters') };
  if (!/^[a-zA-Zа-яА-ЯёЁ0-9_-]+$/.test(nick)) return { ok: false, msg: t('Разрешены только буквы, цифры, _ и -', 'Only letters, numbers, _ and - allowed') };
  const lower = nick.toLowerCase();
  for (const bad of BAD_WORDS) if (lower.includes(bad)) return { ok: false, msg: t('Ник содержит недопустимые слова', 'Nickname contains inappropriate words') };
  if (RESERVED_NICKS.some(n => n.toLowerCase() === lower)) return { ok: false, msg: t('Этот никнейм уже занят другим игроком', 'This nickname is already taken') };
  return { ok: true, nick };
}

const defaultState = (storyId = null, nickname = '') => ({
  nickname, storyId, dreamStage: 0, dreamDelivering: false, dreamTimeLeft: 0, dreamTotalTime: 0,
  coins: 50, rep: 0, pvzLevel: 1, unlockedCells: 9, selectedIdx: null,
  grid: Array(16).fill(null), clients: [null, null, null],
  conveyorTimer: 0, scannerCooldown: 0, droneCooldown: 0, comboEnergy: 0,
  lastInterstitialTime: Date.now(), lastSeenTime: Date.now(), nextGiftTime: 0, boosts: { x2Until: 0, droneUntil: 0 },
  quest: generateQuest(1, 1),
  settings: { musicEnabled: true, musicVolume: 50, sfxEnabled: true, sfxVolume: 80 },
  upgrades: {
    speed: { lvl: 1, max: 50, baseCost: 65, name: 'Скорость ленты', desc: 'Ускоряет подачу' },
    cells: { lvl: 1, max: 8, baseCost: 220, name: 'Расширить склад', desc: '+1 ячейка' },
    margin: { lvl: 1, max: 50, baseCost: 120, name: 'Чаевые', desc: 'Ценность заказов' },
    scanner: { lvl: 0, max: 50, baseCost: 420, name: 'Авто-сканер', desc: 'Автовыдача' },
    offline: { lvl: 0, max: 50, baseCost: 300, name: 'Оффлайн-доход', desc: 'Доход вне игры' }
  },
  stats: { playTimeSec: 0, totalServed: 0, vipServed: 0, totalMerges: 0, questsCompleted: 0, totalCoinsEarned: 50, itemsDelivered: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 } }
});

let state = defaultState(null, '');
let isPaused = true;

function saveGame() { try { state.lastSeenTime = Date.now(); localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {} }

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    if (!saved) return false;
    const fresh = defaultState(saved.storyId || null, saved.nickname || '');
    state = {
      ...fresh, ...saved, selectedIdx: null,
      settings: { ...fresh.settings, ...(saved.settings || {}) },
      quest: saved.quest || fresh.quest,
      upgrades: {
        speed: { ...fresh.upgrades.speed, ...(saved.upgrades?.speed || {}), max: 50 },
        cells: { ...fresh.upgrades.cells, ...(saved.upgrades?.cells || {}) },
        margin: { ...fresh.upgrades.margin, ...(saved.upgrades?.margin || {}), max: 50 },
        scanner: { ...fresh.upgrades.scanner, ...(saved.upgrades?.scanner || {}), max: 50 },
        offline: { ...fresh.upgrades.offline, ...(saved.upgrades?.offline || {}), max: 50 }
      },
      stats: { ...fresh.stats, ...(saved.stats || {}), itemsDelivered: { ...fresh.stats.itemsDelivered, ...(saved.stats?.itemsDelivered || {}) } }
    };
    return Boolean(state.storyId && state.nickname);
  } catch (e) { return false; }
}
window.addEventListener('beforeunload', saveGame);
function getDreamVisualSvg(storyId, stage) {
  const story = STORIES[storyId] || STORIES.car;
  const totalStages = story.stages.length || 12;
  const safeStage = Math.min(totalStages, Math.max(0, stage));

  const baseSrc = storyId + '_base.webp';
  const currentSrc = safeStage === 0 ? baseSrc : storyId + '_' + safeStage + '.webp';

  if (safeStage < totalStages) {
    const preloadImg = new Image();
    preloadImg.src = storyId + '_' + (safeStage + 1) + '.webp';
  }

  let dotsHtml = '';
  for (let i = 0; i < totalStages; i++) {
    const cls = i < safeStage ? 'done' : (i === safeStage ? 'current' : '');
    dotsHtml += '<div class="dream-dot ' + cls + '"></div>';
  }

  return (
    '<div class="dream-layered-scene">' +
      '<img src="' + baseSrc + '" alt="" class="dream-layer-img" style="z-index:1;" onerror="this.src=\'dream_' + storyId + '_final.webp\'" />' +
      '<img src="' + currentSrc + '" alt="" class="dream-layer-img" style="z-index:2;" onerror="this.style.display=\'none\'" />' +
      '<div class="dream-dots-bar">' + dotsHtml + '</div>' +
    '</div>'
  );
}

let ysdk = null, yandexLeaderboards = null;
if (window.YaGames && typeof window.YaGames.init === 'function') {
  window.YaGames.init().then(_sdk => {
    ysdk = _sdk;
    if (ysdk.features && ysdk.features.LoadingAPI) ysdk.features.LoadingAPI.ready();
    if (ysdk.screen && ysdk.screen.orientation) ysdk.screen.orientation.set('landscape').catch(() => {});
    if (ysdk.getLeaderboards) ysdk.getLeaderboards().then(lb => { yandexLeaderboards = lb; }).catch(() => {});
  }).catch(() => {});
}

function submitScoreToLeaderboard() {
  if (!yandexLeaderboards || !state.storyId) return;
  try { yandexLeaderboards.setLeaderboardScore('top_coins', Math.floor(state.stats.totalCoinsEarned)); } catch (e) {}
}
function getCurrentPvzTier() { return PVZ_TIERS[Math.min(PVZ_TIERS.length - 1, state.pvzLevel)]; }
function getNextPvzTier() { return PVZ_TIERS[state.pvzLevel + 1] || null; }
function getStoryConfig() { return STORIES[state.storyId] || STORIES.car; }
function getDreamBonus() {
  const story = getStoryConfig();
  return state.dreamStage <= 0 ? 0 : story.stages[Math.min(story.stages.length - 1, state.dreamStage - 1)].bonus;
}

function advanceQuest(eventType, amount = 1, itemLvl = 0) {
  const q = state.quest;
  if (!q || q.progress >= q.target || q.type !== eventType) return;
  if (q.type === 'serve_item' && q.reqLvl !== itemLvl) return;
  q.progress = Math.min(q.target, q.progress + amount);
  if (q.progress >= q.target) showToast(t('🎯 Контракт выполнен! Забери награду!', '🎯 Contract complete! Claim reward!'));
}

function setPaused(paused) {
  isPaused = paused;
  lastFrameTime = performance.now();
  if (ysdk && ysdk.features && ysdk.features.GameplayAPI) {
    if (paused || !state.storyId) ysdk.features.GameplayAPI.stop();
    else ysdk.features.GameplayAPI.start();
  }
  saveGame();
}
function renderInlineStats() {
  const s = state.stats, story = getStoryConfig();
  const sumEl = document.getElementById('stats-summary');
  const listEl = document.getElementById('stats-items-list');
  if (!sumEl || !listEl) return;

  sumEl.innerHTML =
    '<div class="stat-card-mini"><span>' + t('Игрок', 'Player') + '</span><strong>' + (state.nickname || 'Guest') + '</strong></div>' +
    '<div class="stat-card-mini"><span>' + t('Время в игре', 'Playtime') + '</span><strong>' + formatPlayTime(s.playTimeSec) + '</strong></div>' +
    '<div class="stat-card-mini"><span>' + t('Заработано', 'Total Earned') + '</span><strong>' + s.totalCoinsEarned.toLocaleString() + ' ' + UI_ICONS.coin + '</strong></div>' +
    '<div class="stat-card-mini"><span>' + t('Заказов выдано', 'Orders Served') + '</span><strong>' + s.totalServed + '</strong></div>' +
    '<div class="stat-card-mini"><span>VIP</span><strong>' + s.vipServed + ' 👑</strong></div>' +
    '<div class="stat-card-mini"><span>' + storyName(story) + '</span><strong>' + state.dreamStage + ' / ' + story.stages.length + '</strong></div>';

  let itemsHtml = '';
  for (let lvl = 1; lvl <= 8; lvl++) {
    itemsHtml +=
      '<div class="stat-item-tile">' +
        '<div style="width:38px;height:38px;display:flex;align-items:center;justify-content:center;">' + getItemSvgHtml(lvl, false) + '</div>' +
        '<div class="stat-item-tile-name">' + itemName(ITEMS_CONFIG[lvl]) + '</div>' +
        '<div class="stat-item-tile-val">' + (s.itemsDelivered[lvl] || 0) + ' ' + t('шт.', 'pcs') + '</div>' +
      '</div>';
  }
  listEl.innerHTML = itemsHtml;
}

function openSettingsModal(inGame = false) {
  if (inGame) setPaused(true);
  document.getElementById('chk-music').checked = state.settings.musicEnabled;
  document.getElementById('rng-music').value = state.settings.musicVolume;
  document.getElementById('chk-sfx').checked = state.settings.sfxEnabled;
  document.getElementById('rng-sfx').value = state.settings.sfxVolume;

  const hintEl = document.getElementById('pause-hint-text');
  const actionsEl = document.getElementById('ingame-settings-actions');
  const statsSec = document.getElementById('inline-stats-section');
  const titleEl = document.getElementById('settings-modal-title');

  if (titleEl) titleEl.textContent = inGame ? t('⚙️ Настройки и Статистика', '⚙️ Settings & Stats') : t('⚙️ Настройки звука', '⚙️ Sound Settings');
  if (hintEl) hintEl.style.display = inGame ? 'block' : 'none';
  if (actionsEl) actionsEl.style.display = inGame ? 'flex' : 'none';
  if (statsSec) {
    statsSec.style.display = inGame ? 'block' : 'none';
    if (inGame) renderInlineStats();
  }
  document.getElementById('settings-modal').classList.add('open');
}

function closeSettingsModal() {
  document.getElementById('settings-modal').classList.remove('open');
  saveGame();
  const homeOpen = document.getElementById('home-screen').classList.contains('open');
  const dreamOpen = document.getElementById('dream-modal').classList.contains('open');
  const lbOpen = document.getElementById('leaderboard-modal').classList.contains('open');
  const giftOpen = document.getElementById('gift-modal').classList.contains('open');
  if (!homeOpen && !dreamOpen && !lbOpen && !giftOpen && state.storyId) setPaused(false);
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden && !isPaused && state.storyId) openSettingsModal(true);
});

function showRewardedAd(onReward) {
  if (ysdk && ysdk.adv) {
    setPaused(true);
    ysdk.adv.showRewardedVideo({
      callbacks: {
        onRewarded: () => onReward(),
        onClose: () => setPaused(false),
        onError: () => { setPaused(false); showToast(t('Реклама временно недоступна', 'Ad unavailable')); }
      }
    });
  } else { onReward(); saveGame(); }
}

function tryShowInterstitial() {
  const now = Date.now();
  if (now - state.lastInterstitialTime < 150000) return;
  state.lastInterstitialTime = now;
  if (ysdk && ysdk.adv) {
    setPaused(true);
    ysdk.adv.showFullscreenAdv({ callbacks: { onClose: () => setPaused(false), onError: () => setPaused(false) } });
  }
}
function buyNextPvzLevel() {
  const nextTier = getNextPvzTier();
  if (!nextTier) return;
  if (state.rep < nextTier.reqRep) { showToast(t('Нужно репутации: ', 'Need reputation: ') + nextTier.reqRep + ' ⭐'); return; }
  if (state.coins < nextTier.costCoins) { showToast(t('Нужно монет: ', 'Need coins: ') + nextTier.costCoins + ' 💰'); return; }
  audioEngine.sfxCoin();
  state.coins -= nextTier.costCoins; state.pvzLevel = nextTier.lvl;
  showToast('🏢 ' + tierName(nextTier) + ' — ' + t('открыты товары до Ур.', 'unlocked up to Lv.') + nextTier.maxItemLvl);
  tryShowInterstitial(); saveGame(); renderAll();
  playPvzStory(state.pvzLevel);
}

function handleDreamButtonClick() {
  const story = getStoryConfig();
  if (state.dreamStage >= story.stages.length) return;
  if (state.dreamDelivering) {
    showRewardedAd(() => {
      state.dreamTimeLeft = Math.max(0, state.dreamTimeLeft - 60);
      showToast(t('⚡ Доставка ускорена на 60 сек!', '⚡ Delivery sped up by 60s!'));
      if (state.dreamTimeLeft <= 0) completeDreamDelivery();
      renderDreamModal(); renderAll();
    });
    return;
  }
  const stage = story.stages[state.dreamStage];
  if (state.coins < stage.cost) { showToast(t('Нужно монет: ', 'Need coins: ') + stage.cost + ' 💰'); return; }
  audioEngine.sfxCoin();
  state.coins -= stage.cost;
  state.dreamDelivering = true; state.dreamTotalTime = stage.waitSec; state.dreamTimeLeft = stage.waitSec;
  showToast(t('🚚 Этап оплачен! Доставка ', '🚚 Ordered! Delivery ') + stage.waitSec + 's');
  saveGame(); renderDreamModal(); renderAll();
}

function completeDreamDelivery() {
  const story = getStoryConfig(), stage = story.stages[state.dreamStage];
  state.dreamDelivering = false; state.dreamTimeLeft = 0; state.dreamStage++;
  audioEngine.sfxVip();
  showToast(state.dreamStage >= story.stages.length ? '🏆 ' + storyName(story) + '!' : '🎉 ' + stageTitle(stage));
  tryShowInterstitial(); saveGame(); renderDreamModal(); renderAll();
}

function getComboMultiplier() { return 1 + Math.floor(state.comboEnergy / 25) * 0.5; }
function getUpgradeCost(key) {
  const u = state.upgrades[key];
  const lvl = (key === 'scanner' || key === 'offline') ? u.lvl + 1 : u.lvl;
  const rates = { speed: 1.32, cells: 1.85, margin: 1.34, scanner: 1.36, offline: 1.33 };
  const bases = { speed: 65, cells: 250, margin: 120, scanner: 600, offline: 350 };
  const rate = rates[key] || 1.32;
  const base = bases[key] || u.baseCost;
  const tierJump = Math.pow(1.45, Math.floor((lvl - 1) / 10));
  return Math.floor(base * Math.pow(rate, lvl - 1) * tierJump);
}

function getSpawnInterval() { return Math.max(0.35, 4.0 * Math.pow(0.952, state.upgrades.speed.lvl - 1)); }
function getScannerInterval() { return Math.max(0.4, 6.0 * Math.pow(0.945, Math.max(0, state.upgrades.scanner.lvl - 1))); }
function getScannerMaxItemLvl() {
  const lvl = state.upgrades.scanner.lvl;
  return lvl >= 30 ? 8 : (lvl >= 20 ? 6 : (lvl >= 10 ? 4 : 2));
}

function getMarginMultiplier() { const lvl = state.upgrades.margin.lvl; return (1 + (lvl - 1) * 0.18) * Math.pow(1.45, Math.floor((lvl - 1) / 10)); }
function getOfflineCoinsPerMin() {
  const offLvl = state.upgrades.offline ? state.upgrades.offline.lvl : 0;
  if (offLvl <= 0) return 0;
  return Math.round(offLvl * 18 * Math.pow(1.06, offLvl - 1) * (1 + getCurrentPvzTier().bonus) * (1 + getDreamBonus()));
}
function collectOfflineEarnings() {
  if (!state.storyId || !state.lastSeenTime) return;
  const perMin = getOfflineCoinsPerMin();
  if (perMin <= 0) return;
  const awaySec = Math.min(8 * 3600, Math.max(0, (Date.now() - state.lastSeenTime) / 1000));
  if (awaySec < 30) return;
  const earned = Math.floor((awaySec / 60) * perMin);
  if (earned > 0) {
    state.coins += earned; state.stats.totalCoinsEarned += earned; state.lastSeenTime = Date.now();
    submitScoreToLeaderboard(); saveGame();
    showToast(t('💤 Оффлайн-доход ПВЗ: +', '💤 Offline PVZ income: +') + earned.toLocaleString() + ' 💰');
  }
}
function getItemReward(lvl, isVip = false) {
  const base = ITEMS_CONFIG[lvl].basePrice;
  const mult = (1 + getCurrentPvzTier().bonus) * (1 + getDreamBonus()) * getMarginMultiplier()
    * (Date.now() < state.boosts.x2Until ? 2 : 1) * getComboMultiplier() * (isVip ? 2.5 : 1);
  return Math.round(base * mult);
}
let dragState = { active: false, fromIdx: null, startX: 0, startY: 0, moved: false };
function claimQuestReward() {
  const q = state.quest;
  if (!q || q.progress < q.target) return;
  audioEngine.sfxCoin();
  state.coins += q.rewardCoins; state.stats.totalCoinsEarned += q.rewardCoins;
  state.stats.questsCompleted++; state.rep += q.rewardXp;
  submitScoreToLeaderboard();
  showToast(t('💰 Контракт сдан: +', '💰 Contract done: +') + q.rewardCoins + ' 💰');
  state.quest = generateQuest(q.num + 1, state.pvzLevel);
  saveGame(); renderAll();
}

function spawnBox() {
  const emptyIndices = [];
  for (let i = 0; i < state.unlockedCells; i++) if (state.grid[i] === null) emptyIndices.push(i);
  if (emptyIndices.length === 0) return false;
  const targetIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);
  const spawnLvl = (state.pvzLevel >= 3 && maxAllowed >= 2 && Math.random() < 0.25) ? 2 : 1;
  const isGolden = Math.random() < 0.18;
  state.grid[targetIdx] = { lvl: spawnLvl, goldenUntil: isGolden ? Date.now() + 10000 : 0 };
  if (isGolden) showToast(t('🎁 Золотая посылка! Объедини за 10с', '🎁 Golden box! Merge within 10s'));
  if (!dragState.active) { renderGrid(); renderClients(); }
  return true;
}

function spawnClient() {
  const slot = state.clients.findIndex(c => c === null);
  if (slot === -1) return;
  const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);
  const hasTopOrderInQueue = state.clients.some(c => c && c.reqLvl === maxAllowed);
  const effectiveMax = (hasTopOrderInQueue && maxAllowed > 1) ? maxAllowed - 1 : maxAllowed;

  const isVip = state.pvzLevel >= 2 && !hasTopOrderInQueue && Math.random() < 0.20;
  let reqLvl = 1;

  if (isVip) {
    const minVipLvl = Math.max(2, maxAllowed - 1);
    reqLvl = minVipLvl + Math.floor(Math.random() * (maxAllowed - minVipLvl + 1));
  } else {
    const weights = [];
    let totalWeight = 0;
    for (let l = 1; l <= effectiveMax; l++) {
      const w = (effectiveMax - l + 1.4);
      weights.push(w);
      totalWeight += w;
    }
    let roll = Math.random() * totalWeight;
    for (let i = 0; i < weights.length; i++) {
      roll -= weights[i];
      if (roll <= 0) { reqLvl = i + 1; break; }
    }
  }

  const cfg = ITEMS_CONFIG[reqLvl];
  const patience = isVip ? Math.round(cfg.patience * 0.8) : cfg.patience;
    const activeImgs = state.clients.filter(Boolean).map(c => c.avatar && c.avatar.img);
  const pool = isVip ? VIP_AVATARS : AVATARS;
  const available = pool.filter(a => !activeImgs.includes(a.img));
  const finalPool = available.length > 0 ? available : pool;
  const chosenAvatar = finalPool[Math.floor(Math.random() * finalPool.length)];


   state.clients[slot] = { avatar: chosenAvatar, reqLvl, isVip, maxPatience: patience, patience };
  if (isVip) audioEngine.sfxVip();
  renderClients();

}


function animateItemFlight(fromCellIdx, toClientIdx, itemLvl, rewardAmount) {
  const fromCell = document.querySelector('.cell[data-idx="' + fromCellIdx + '"]');
  const toCard = document.querySelector('.client-card[data-client-idx="' + toClientIdx + '"]');
  if (!fromCell || !toCard) return;
  const sRect = fromCell.getBoundingClientRect(), eRect = toCard.getBoundingClientRect();
  const startX = sRect.left + sRect.width / 2, startY = sRect.top + sRect.height / 2;
  const endX = eRect.left + eRect.width / 2, endY = eRect.top + eRect.height / 2;
  const flyer = document.createElement('div');
  flyer.className = 'flying-item';
  flyer.style.left = startX + 'px'; flyer.style.top = startY + 'px';
  flyer.innerHTML = getItemSvgHtml(itemLvl, false);
  document.body.appendChild(flyer);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      flyer.style.left = endX + 'px'; flyer.style.top = endY + 'px';
      flyer.style.transform = 'translate(-50%, -50%) scale(0.55) rotate(12deg)';
      flyer.style.opacity = '0.25';
    });
  });
  setTimeout(() => {
    flyer.remove();
    const coinPop = document.createElement('div');
    coinPop.className = 'floating-coin';
    coinPop.style.left = endX + 'px'; coinPop.style.top = endY + 'px';
    coinPop.textContent = '+' + rewardAmount + ' 💰';
    document.body.appendChild(coinPop);
    setTimeout(() => coinPop.remove(), 750);
  }, 360);
}
function fulfillClient(slotIdx, preferredItemIdx = null) {
  const client = state.clients[slotIdx];
  if (!client) return false;
  let itemIdx = (preferredItemIdx !== null && preferredItemIdx < state.unlockedCells && state.grid[preferredItemIdx] && state.grid[preferredItemIdx].lvl === client.reqLvl)
    ? preferredItemIdx : state.grid.findIndex((cellObj, i) => i < state.unlockedCells && cellObj && cellObj.lvl === client.reqLvl);
  if (itemIdx === -1) { showToast(t('Нужен товар: ', 'Need item: ') + itemName(ITEMS_CONFIG[client.reqLvl])); return false; }

  const reward = getItemReward(client.reqLvl, client.isVip);
  const xp = ITEMS_CONFIG[client.reqLvl].xp * (client.isVip ? 2 : 1);
  animateItemFlight(itemIdx, slotIdx, client.reqLvl, reward);
  audioEngine.sfxCoin();
  if (state.selectedIdx === itemIdx) state.selectedIdx = null;
  state.grid[itemIdx] = null;
  state.comboEnergy = Math.min(100, state.comboEnergy + 28);
  state.coins += reward; state.rep += xp;
  state.stats.totalServed++; state.stats.totalCoinsEarned += reward;
  state.stats.itemsDelivered[client.reqLvl] = (state.stats.itemsDelivered[client.reqLvl] || 0) + 1;
  advanceQuest('serve_any', 1); advanceQuest('serve_item', 1, client.reqLvl);
  if (client.isVip) { state.stats.vipServed++; advanceQuest('vip', 1); showToast(t('👑 VIP-заказ выполнен! +', '👑 VIP Order done! +') + reward + ' 💰'); }
  state.clients[slotIdx] = null;
  submitScoreToLeaderboard(); saveGame(); renderAll();
  return true;
}



function moveOrMerge(fromIdx, toIdx) {
  if (fromIdx === toIdx || toIdx >= state.unlockedCells || fromIdx >= state.unlockedCells) return;
  const fromObj = state.grid[fromIdx], toObj = state.grid[toIdx];
  if (!fromObj) return;
  const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);

  if (toObj === null) {
    state.grid[toIdx] = fromObj; state.grid[fromIdx] = null;
  } else if (fromObj.lvl === toObj.lvl) {
    if (fromObj.lvl >= maxAllowed) {
      const nextTier = getNextPvzTier();
      showToast(nextTier ? t('🔒 Нужен ПВЗ Ур.', '🔒 Need Point Lv.') + nextTier.lvl : t('Макс. уровень!', 'Max level!'));
      state.selectedIdx = null; renderGrid(); return;
    }
    const now = Date.now(), hasGolden = (fromObj.goldenUntil > now) || (toObj.goldenUntil > now), newLvl = fromObj.lvl + 1;
    audioEngine.sfxMerge(newLvl);
    state.grid[toIdx] = { lvl: newLvl, goldenUntil: 0, justMerged: true }; state.grid[fromIdx] = null;
    state.stats.totalMerges++; advanceQuest('merge', 1);
    if (hasGolden) {
      const bonus = newLvl * 20;
      state.coins += bonus; state.stats.totalCoinsEarned += bonus;
      showToast(t('⚡ Золотой бонус! +', '⚡ Golden bonus! +') + bonus + ' 💰');
    }
    state.selectedIdx = null;
    
  } else {
    state.grid[toIdx] = fromObj; state.grid[fromIdx] = toObj;
  }
  state.selectedIdx = null; saveGame(); renderAll();
}

function handleCellClick(idx) {
  if (idx >= state.unlockedCells) return;
  const cellObj = state.grid[idx];

  if (state.selectedIdx === null && cellObj) {
    let bestSlot = -1, bestScore = Infinity;
    state.clients.forEach((c, slotIdx) => {
      if (!c || c.reqLvl !== cellObj.lvl) return;
      const score = (c.isVip ? -10000 : 0) + c.patience;
      if (score < bestScore) { bestScore = score; bestSlot = slotIdx; }
    });
    if (bestSlot !== -1) {
      fulfillClient(bestSlot, idx);
      return;
    }
  }

  if (state.selectedIdx === null) {
    if (cellObj !== null) { audioEngine.sfxClick(); state.selectedIdx = idx; renderGrid(); }
  } else if (state.selectedIdx === idx) {
    state.selectedIdx = null; renderGrid();
  } else {
    moveOrMerge(state.selectedIdx, idx);
  }
}

const ghostEl = document.createElement('div');
ghostEl.id = 'drag-ghost';
document.body.appendChild(ghostEl);

window.addEventListener('pointermove', e => {
  if (!dragState.active || isPaused) return;
  if (!dragState.moved && Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY) > 6) {
    dragState.moved = true;
    const cellObj = state.grid[dragState.fromIdx];
    if (!cellObj) return;
    ghostEl.innerHTML = getItemSvgHtml(cellObj.lvl, false);
    ghostEl.style.display = 'flex';
    const src = document.querySelector('.cell[data-idx="' + dragState.fromIdx + '"]');
    if (src) src.classList.add('dragging-source');
  }
  if (dragState.moved) {
    ghostEl.style.left = e.clientX + 'px'; ghostEl.style.top = e.clientY + 'px';
    document.querySelectorAll('.drop-hover').forEach(el => el.classList.remove('drop-hover'));
    const targetEl = document.elementFromPoint(e.clientX, e.clientY);
    const hoverTarget = targetEl ? targetEl.closest('.cell:not(.locked), .client-card.ready') : null;
    if (hoverTarget) hoverTarget.classList.add('drop-hover');
  }
});

window.addEventListener('pointerup', e => {
  if (!dragState.active) return;
  const { fromIdx, moved } = dragState;
  dragState.active = false; dragState.fromIdx = null; dragState.moved = false;
  ghostEl.style.display = 'none';
  document.querySelectorAll('.drop-hover, .dragging-source').forEach(el => el.classList.remove('drop-hover', 'dragging-source'));
  if (!moved) { renderGrid(); handleCellClick(fromIdx); return; }

  const targetEl = document.elementFromPoint(e.clientX, e.clientY);
  const targetClient = targetEl ? targetEl.closest('.client-card') : null;
  if (targetClient && targetClient.dataset.clientIdx !== undefined) {
    fulfillClient(Number(targetClient.dataset.clientIdx), fromIdx);
    return;
  }

  const targetCell = targetEl ? targetEl.closest('.cell') : null;
  if (targetCell && targetCell.dataset.idx !== undefined && fromIdx !== Number(targetCell.dataset.idx)) {
    moveOrMerge(fromIdx, Number(targetCell.dataset.idx));
    return;
  }
  renderAll();
});

window.addEventListener('pointerup', e => {
  if (!dragState.active) return;
  const { fromIdx, moved } = dragState;
  dragState.active = false; dragState.fromIdx = null; dragState.moved = false;
  ghostEl.style.display = 'none';
  document.querySelectorAll('.drop-hover, .dragging-source').forEach(el => el.classList.remove('drop-hover', 'dragging-source'));
  if (!moved) { renderGrid(); handleCellClick(fromIdx); return; }
  const targetEl = document.elementFromPoint(e.clientX, e.clientY);
  const targetCell = targetEl ? targetEl.closest('.cell') : null;
  if (targetCell && targetCell.dataset.idx !== undefined && fromIdx !== Number(targetCell.dataset.idx)) {
    moveOrMerge(fromIdx, Number(targetCell.dataset.idx)); return;
  }
  renderAll();
});
function formatPlayTime(sec) {
  const total = Math.floor(sec), hrs = Math.floor(total / 3600), mins = Math.floor((total % 3600) / 60), s = total % 60;
  return hrs > 0 ? hrs + 'h ' + mins + 'm ' + s + 's' : mins + 'm ' + s + 's';
}

function renderDreamModal() {
  const story = getStoryConfig();
  const titleEl = document.getElementById('dream-modal-title');
  const visualEl = document.getElementById('dream-visual-box');
  const btnAction = document.getElementById('btn-dream-modal-action');
  const coinsEl = document.getElementById('dream-modal-coins');
  const badgeEl = document.getElementById('dream-step-badge');
  const nameEl = document.getElementById('dream-step-name');
  const bonusEl = document.getElementById('dream-step-bonus');

  if (coinsEl) coinsEl.innerHTML = state.coins.toLocaleString() + ' ' + UI_ICONS.coin;
  if (!visualEl) return;

  if (titleEl) titleEl.textContent = story.icon + ' ' + storyName(story);
  visualEl.innerHTML = getDreamVisualSvg(story.id, state.dreamStage);
  const curBonusPct = Math.round(getDreamBonus() * 100);

  if (state.dreamStage >= story.stages.length) {
    if (badgeEl) badgeEl.textContent = t('ЭТАП 12 ИЗ 12 • ЗАВЕРШЕНО', 'STAGE 12 OF 12 • COMPLETED');
    if (nameEl) nameEl.textContent = t('🏆 Мечта полностью исполнена!', '🏆 Dream Fully Completed!');
    if (bonusEl) bonusEl.textContent = t('Постоянный бонус к выручке ПВЗ: +', 'Permanent PVZ income bonus: +') + curBonusPct + '%';
    if (btnAction) { btnAction.disabled = true; btnAction.textContent = t('Готово ✓', 'Done ✓'); }
  } else {
    const stage = story.stages[state.dreamStage];
    const nextBonusPct = Math.round(stage.bonus * 100);
    if (badgeEl) badgeEl.textContent = t('ЭТАП ', 'STAGE ') + (state.dreamStage + 1) + t(' ИЗ ', ' OF ') + story.stages.length;
    if (nameEl) nameEl.textContent = stageTitle(stage);
    if (bonusEl) bonusEl.textContent = t('Бонус выручки: +', 'Income bonus: +') + curBonusPct + '% → +' + nextBonusPct + '%';

    if (btnAction) {
      if (state.dreamDelivering) {
        btnAction.disabled = false;
        btnAction.textContent = t('📺 Ускорить -60с (', '📺 Speed up -60s (') + Math.ceil(state.dreamTimeLeft) + 's)';
      } else {
        btnAction.disabled = state.coins < stage.cost;
        btnAction.innerHTML = t('Заказать ', 'Order ') + stage.cost.toLocaleString() + ' ' + UI_ICONS.coin;
      }
    }
  }
}

function openDreamModal() {
  setPaused(true);
  renderDreamModal();
  const m = document.getElementById('dream-modal');
  if (m) m.classList.add('open');
}

function openLeaderboardModal(inGame = false) {
  if (inGame) setPaused(true);
  const listEl = document.getElementById('leaderboard-list');
  if (!listEl) return;
  const board = [
    { name: 'PVZ_Magnate', score: 12500000 }, { name: 'StorageMaster', score: 4800000 },
    { name: 'DeliveryKing', score: 1450000 }, { name: 'ExpressBoss', score: 320000 }, { name: 'Sorter77', score: 45000 }
  ];
  board.push({ name: (state.nickname || t('Вы', 'You')) + t(' (Вы)', ' (You)'), score: Math.floor(state.stats.totalCoinsEarned || 0), isMe: true });
  board.sort((a, b) => b.score - a.score);
  listEl.innerHTML = board.map((r, i) => '<div class="stat-item-row" style="' + (r.isMe ? 'border:2px solid #16a34a; background:#ecfdf5;' : '') + '"><span>#' + (i + 1) + ' ' + r.name + '</span><strong style="color:#b45309;">' + r.score.toLocaleString() + ' ' + UI_ICONS.coin + '</strong></div>').join('');
  const m = document.getElementById('leaderboard-modal'); if (m) m.classList.add('open');
}

function getSupplierGiftCoins() {
  const powerVal = getCurrentPowerOrderValue(state.pvzLevel);
  const totalUpgrades = Object.values(state.upgrades || {}).reduce((sum, u) => sum + (u.lvl || 0), 0);
  const upgradeFactor = 1 + totalUpgrades * 0.04;
  return Math.max(110, Math.round(powerVal * 3.5 * upgradeFactor));
}


function grantSupplierGift(mult = 1, goldenCount = 2, extraCombo = 0) {
  const coinsBonus = Math.round(getSupplierGiftCoins() * mult);
  state.coins += coinsBonus;
  state.stats.totalCoinsEarned += coinsBonus;
  if (mult === 1) state.nextGiftTime = Date.now() + 180000;
  if (extraCombo > 0) state.comboEnergy = Math.min(100, state.comboEnergy + extraCombo);

  let spawnedGolden = 0;
  for (let i = 0; i < state.unlockedCells && spawnedGolden < goldenCount; i++) {
    if (state.grid[i] === null) {
      state.grid[i] = { lvl: 1, goldenUntil: Date.now() + 14000 };
      spawnedGolden++;
    }
  }
  audioEngine.sfxVip();
  submitScoreToLeaderboard();
  saveGame();
  showToast(t('🎁 Получено: +', '🎁 Claimed: +') + coinsBonus.toLocaleString() + ' 💰' + (spawnedGolden > 0 ? t(' и золотые посылки!', ' & golden boxes!') : ''));
  document.getElementById('gift-modal').classList.remove('open');
  setPaused(false);
  renderAll();
}

function openGiftModal() {
  setPaused(true);
  const now = Date.now();
  const isReady = now >= (state.nextGiftTime || 0);
  const baseCoins = getSupplierGiftCoins();
  const modalBox = document.querySelector('#gift-modal .modal-box');
  if (!modalBox) return;

  const secLeft = Math.max(0, Math.ceil((state.nextGiftTime - now) / 1000));
  const pack2Unlocked = state.pvzLevel >= 2;
  const pack3Unlocked = state.pvzLevel >= 4;

  modalBox.className = 'modal-box shop-popup-box';
  modalBox.innerHTML =
    '<div class="shop-ribbon"><span>' + t('Центр поставок', 'Supply Shop') + '</span></div>' +
    '<button id="btn-close-gift" class="shop-close-btn">✕</button>' +
    '<div class="shop-cards-row">' +

      /* Пакет 1: Стандартная поставка */
      '<div class="shop-card">' +
        '<div class="shop-awning"><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        '<div class="shop-card-art">' + getItemSvgHtml(2, false) + '</div>' +
        '<div class="shop-amount-pill">' + UI_ICONS.coin + ' ' + baseCoins.toLocaleString() + '</div>' +
        '<div class="shop-card-desc">' + (isReady ? t('Бесплатная машина на складе!', 'Free supply ready!') : t('Через ', 'In ') + secLeft + t(' сек. или за рекламу', 's or via Ad')) + '</div>' +
        '<button id="btn-pack-1" class="shop-action-btn ' + (isReady ? 'green' : 'gold') + '">' +
          (isReady ? t('Бесплатно', 'Free') : '📺 ' + t('Открыть', 'Open')) +
        '</button>' +
      '</div>' +

      /* Пакет 2: Крупный опт (с ПВЗ Ур.2) */
      '<div class="shop-card ' + (pack2Unlocked ? '' : 'locked') + '">' +
        '<div class="shop-awning"><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        (!pack2Unlocked ? '<div class="shop-lock-hint">' + t('Развивай ПВЗ, чтобы открыть!', 'Upgrade Point to unlock!') + '</div>' : '') +
        '<div class="shop-card-art">' + getItemSvgHtml(3, false) + '</div>' +
        '<div class="shop-amount-pill">' + UI_ICONS.coin + ' ' + Math.round(baseCoins * 2.5).toLocaleString() + '</div>' +
        '<div class="shop-card-desc">' + t('Крупный опт + 3★ за рекламу!', 'Bulk supply + 3★ for Ad!') + '</div>' +
        '<button id="btn-pack-2" class="shop-action-btn ' + (pack2Unlocked ? 'green' : 'gray') + '" ' + (pack2Unlocked ? '' : 'disabled') + '>' +
          (pack2Unlocked ? '📺 ' + t('Забрать', 'Claim') : t('ПВЗ Ур. 2', 'Point Lv. 2')) +
        '</button>' +
      '</div>' +

      /* Пакет 3: VIP-контейнер (с ПВЗ Ур.4) */
      '<div class="shop-card ' + (pack3Unlocked ? '' : 'locked') + '">' +
        '<div class="shop-awning"><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        (!pack3Unlocked ? '<div class="shop-lock-hint">' + t('Развивай ПВЗ, чтобы открыть!', 'Upgrade Point to unlock!') + '</div>' : '') +
        '<div class="shop-card-art">' + getItemSvgHtml(5, false) + '</div>' +
        '<div class="shop-amount-pill">' + UI_ICONS.coin + ' ' + Math.round(baseCoins * 5.5).toLocaleString() + '</div>' +
        '<div class="shop-card-desc">' + t('VIP-груз + Комбо за рекламу!', 'VIP cargo + Combo for Ad!') + '</div>' +
        '<button id="btn-pack-3" class="shop-action-btn ' + (pack3Unlocked ? 'green' : 'gray') + '" ' + (pack3Unlocked ? '' : 'disabled') + '>' +
          (pack3Unlocked ? '📺 ' + t('Забрать', 'Claim') : t('ПВЗ Ур. 4', 'Point Lv. 4')) +
        '</button>' +
      '</div>' +

    '</div>';

  bindClick('btn-close-gift', () => { document.getElementById('gift-modal').classList.remove('open'); setPaused(false); });
  bindClick('btn-pack-1', () => isReady ? grantSupplierGift(1, 2, 0) : showRewardedAd(() => grantSupplierGift(1, 2, 0)));
  if (pack2Unlocked) bindClick('btn-pack-2', () => showRewardedAd(() => grantSupplierGift(2.5, 3, 25)));
  if (pack3Unlocked) bindClick('btn-pack-3', () => showRewardedAd(() => grantSupplierGift(5.5, 4, 60)));

  document.getElementById('gift-modal').classList.add('open');
}


let lastRenderedCoins = 0;

function renderHeader() {
  const bgEl = document.getElementById('bg-layer');
  if (bgEl) {
    const safeLvl = Math.min(6, Math.max(1, state.pvzLevel));
    const targetCls = 'bg-lvl-' + safeLvl;
    if (!bgEl.classList.contains(targetCls)) bgEl.className = targetCls;
  }

  const coinsEl = document.getElementById('coins-val');
  if (coinsEl) {
    coinsEl.textContent = state.coins.toLocaleString();
    if (state.coins > lastRenderedCoins) {
      coinsEl.classList.remove('coin-bump'); void coinsEl.offsetWidth; coinsEl.classList.add('coin-bump');
      setTimeout(() => coinsEl.classList.remove('coin-bump'), 220);
    }
    lastRenderedCoins = state.coins;
  }

  const curTier = getCurrentPvzTier(), nextTier = getNextPvzTier();
  const btnPvz = document.getElementById('btn-pvz-upgrade'), repFill = document.getElementById('rep-fill');

  document.getElementById('pvz-location-name').textContent =
    t('ПВЗ УР.', 'POINT LV.') + curTier.lvl + ': ' + tierName(curTier).toUpperCase() + t(' (ДО УР.', ' (UP TO LV.') + curTier.maxItemLvl + ')';

  if (!nextTier) {
    document.getElementById('rep-val').innerHTML = state.rep + ' ' + UI_ICONS.star + ' ' + t('(МАКС)', '(MAX)');
    if (repFill) repFill.style.width = '100%';
    if (btnPvz) { btnPvz.disabled = true; btnPvz.className = 'btn-pvz-up'; btnPvz.textContent = t('Макс. ПВЗ', 'Max Point'); }
  } else {
    document.getElementById('rep-val').innerHTML = state.rep + '/' + nextTier.reqRep + ' ' + UI_ICONS.star;
    if (repFill) repFill.style.width = Math.min(100, (state.rep / nextTier.reqRep) * 100) + '%';
    const canBuy = state.rep >= nextTier.reqRep && state.coins >= nextTier.costCoins;
    if (btnPvz) {
      btnPvz.disabled = !canBuy; btnPvz.className = 'btn-pvz-up' + (canBuy ? ' ready' : '');
      btnPvz.innerHTML = t('Ур.', 'Lv.') + nextTier.lvl + ': ' + nextTier.costCoins.toLocaleString() + ' ' + UI_ICONS.coin;
    }
  }

  const btnGift = document.getElementById('btn-hud-gift');
  if (btnGift) {
    if (Date.now() >= (state.nextGiftTime || 0)) btnGift.classList.add('gift-ready');
    else btnGift.classList.remove('gift-ready');
  }

  const story = getStoryConfig(), btnDream = document.getElementById('btn-dream-action');
  const sidePreview = document.getElementById('dream-side-preview');
  if (sidePreview && sidePreview.dataset.story !== story.id) {
    sidePreview.dataset.story = story.id;
    sidePreview.innerHTML = '<img src="dream_' + story.id + '_final.webp" alt="" class="dream-preview-img" onerror="this.outerHTML=\'' + story.icon + '\'" />';
  }

  if (btnDream) {
    if (state.dreamStage >= story.stages.length) {
      document.getElementById('dream-title').textContent = t('Мечта 12/12', 'Dream 12/12');
      btnDream.disabled = false; btnDream.textContent = '🏆';
    } else {
      const stage = story.stages[state.dreamStage];
      document.getElementById('dream-title').textContent = t('Мечта ', 'Dream ') + (state.dreamStage + 1) + '/12';
      if (state.dreamDelivering) {
        btnDream.disabled = false; btnDream.textContent = '📺 -60s';
      } else {
        btnDream.disabled = state.coins < stage.cost;
        btnDream.innerHTML = stage.cost.toLocaleString() + ' ' + UI_ICONS.coin;
      }
    }
  }

  const q = state.quest;
  if (q && document.getElementById('quest-banner')) {
    const isDone = q.progress >= q.target;
    const qText = currentLang === 'en' ? (q.titleEn || q.titleRu) : q.titleRu;
    document.getElementById('quest-banner').className = 'quest-banner' + (isDone ? ' completed' : '');
    document.getElementById('quest-title').textContent = t('Контракт #', 'Contract #') + q.num + ': ' + qText;
    document.getElementById('quest-count').textContent = q.progress + ' / ' + q.target;
    document.getElementById('quest-progress-fill').style.width = Math.min(100, (q.progress / q.target) * 100) + '%';
    const btnClaim = document.getElementById('btn-quest-claim');
    btnClaim.disabled = !isDone; btnClaim.className = 'btn-quest-claim' + (isDone ? ' ready' : '');
    btnClaim.innerHTML = (isDone ? t('Забрать +', 'Claim +') : '+') + q.rewardCoins + ' ' + UI_ICONS.coin;
  }

  document.getElementById('combo-label').innerHTML = UI_ICONS.fire + ' x' + getComboMultiplier().toFixed(1);
  const now = Date.now(), ind = [];
  if (now < state.boosts.x2Until) ind.push('x2:' + Math.ceil((state.boosts.x2Until - now) / 1000) + 's');
  if (now < state.boosts.droneUntil) ind.push('🤖:' + Math.ceil((state.boosts.droneUntil - now) / 1000) + 's');
  document.getElementById('boost-indicator').textContent = ind.join(' ');
}
function renderClients() {
  const row = document.getElementById('clients-row');
  row.innerHTML = '';
  state.clients.forEach((client, idx) => {
    const card = document.createElement('div');
    card.dataset.clientIdx = idx;
    if (!client) {
      card.className = 'client-card';
      card.innerHTML = '<span style="color:var(--text-muted); font-size:12px; font-weight:800; margin:auto;">' + t('Ожидание...', 'Waiting...') + '</span>';
      row.appendChild(card); return;
    }
    const hasItem = state.grid.some((cellObj, i) => i < state.unlockedCells && cellObj && cellObj.lvl === client.reqLvl);
    const pct = Math.max(0, (client.patience / client.maxPatience) * 100);
    card.className = 'client-card' + (client.isVip ? ' vip' : '') + (hasItem ? ' ready' : '');
    card.onpointerdown = e => { e.preventDefault(); if (!isPaused) fulfillClient(idx); };
    card.innerHTML =
      (client.isVip ? '<span class="vip-badge">VIP</span>' : '') +
      '<div class="client-portrait">' + renderAvatarHtml(client.avatar) + '</div>' +
      '<div class="client-reward-corner">+' + getItemReward(client.reqLvl, client.isVip).toLocaleString() + ' ' + UI_ICONS.coin + '</div>' +
      '<div class="client-want-corner">' + getItemSvgHtml(client.reqLvl, false) + '</div>' +
      '<div class="patience-bar"><div class="patience-fill" id="patience-' + idx + '" style="width:' + pct + '%; background:' + (pct < 30 ? '#ef4444' : '#16a34a') + '"></div></div>';
    row.appendChild(card);
  });
}


function renderGrid() {
  const gridEl = document.getElementById('warehouse-grid');
  gridEl.innerHTML = '';
  const now = Date.now();
  const activeIdx = dragState.active ? dragState.fromIdx : state.selectedIdx;
  const activeObj = activeIdx !== null ? state.grid[activeIdx] : null;
  const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);

  for (let i = 0; i < 16; i++) {
    const cell = document.createElement('div');
    const isLocked = i >= state.unlockedCells, isSelected = state.selectedIdx === i;
    const cellObj = state.grid[i];
    const isMergeHint = Boolean(activeObj && activeObj.lvl < maxAllowed && i !== activeIdx && !isLocked && cellObj && cellObj.lvl === activeObj.lvl);

    cell.className = 'cell' + (isLocked ? ' locked' : '') + (isSelected ? ' selected' : '') + (isMergeHint ? ' merge-hint' : '');
    cell.dataset.idx = i;
    if (isLocked) { cell.innerHTML = ''; gridEl.appendChild(cell); continue; }
    cell.onpointerdown = e => {
      e.preventDefault(); if (isPaused) return;
      if (state.grid[i] !== null) {
        dragState.active = true; dragState.fromIdx = i; dragState.startX = e.clientX; dragState.startY = e.clientY; dragState.moved = false;
        renderGrid();
      } else if (state.selectedIdx !== null) handleCellClick(i);
    };
    if (cellObj !== null) {
      const isGolden = cellObj.goldenUntil > now, isMerged = Boolean(cellObj.justMerged);
      if (cellObj.justMerged) cellObj.justMerged = false;
      const item = document.createElement('div');
      item.className = 'item' + (isGolden ? ' golden' : '') + (isMerged ? ' just-merged' : '');
      item.innerHTML =
        (isGolden ? '<span class="golden-tag">★</span>' : '') +
        getItemSvgHtml(cellObj.lvl, false) +
        '<span class="item-lvl-pill">' + t('Ур.', 'Lv.') + cellObj.lvl + '</span>';
      cell.appendChild(item);
    }
    gridEl.appendChild(cell);
  }
}


function renderUpgrades() {
  const list = document.getElementById('upgrades-list');
  list.innerHTML = '';
  Object.keys(state.upgrades).forEach(key => {
    const u = state.upgrades[key];
    const tr = UPG_I18N[key] || { ru: u.name, en: u.name, img: '', emoji: '🛠️' };
    const isMax = u.lvl >= u.max, cost = getUpgradeCost(key);
    const card = document.createElement('div');
    card.className = 'upg-card';
    card.innerHTML =
      '<div class="upg-card-icon"><img src="' + tr.img + '" alt="" onerror="this.outerHTML=\'<span style=\\\'font-size:22px;\\\'>' + tr.emoji + '</span>\'" /></div>' +
      '<div class="upg-card-title">' + t(tr.ru, tr.en) + '</div>' +
      '<div class="upg-card-sub">' + u.lvl + '/' + u.max + '</div>' +
      '<button class="btn-upg-buy" ' + (isMax || state.coins < cost ? 'disabled' : '') + '>' +
        (isMax ? t('МАКС', 'MAX') : cost.toLocaleString() + ' ' + UI_ICONS.coin) +
      '</button>';
    const btn = card.querySelector('.btn-upg-buy');
    btn.onclick = () => {
      if (state.coins < cost || isMax) return;
      audioEngine.sfxCoin(); state.coins -= cost; u.lvl++;
      if (key === 'cells') state.unlockedCells = Math.min(16, 8 + u.lvl);
      if (key === 'scanner') state.scannerCooldown = 0;
      saveGame(); renderAll();
    };
    list.appendChild(card);
  });
}


function renderAll() { renderHeader(); renderClients(); renderGrid(); renderUpgrades(); }

function updateSmoothBars() {
  const convEl = document.getElementById('conveyor-fill');
  if (convEl) convEl.style.width = Math.min(100, (state.conveyorTimer / getSpawnInterval()) * 100) + '%';
  state.clients.forEach((c, idx) => {
    if (!c) return;
    const bar = document.getElementById('patience-' + idx);
    if (!bar) return;
    const pct = Math.max(0, (c.patience / c.maxPatience) * 100);
    bar.style.width = pct + '%'; bar.style.background = pct < 30 ? '#ef4444' : '#16a34a';
  });
}

let lastFrameTime = performance.now(), clientSpawnTimer = 0, uiSyncTimer = 0, autoSaveTimer = 0;

function gameLoop(now) {
  const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
  lastFrameTime = now;
  if (!isPaused && state.storyId) {
    state.stats.playTimeSec += dt;
    if (state.dreamDelivering) { state.dreamTimeLeft -= dt; if (state.dreamTimeLeft <= 0) completeDreamDelivery(); }
    if (state.comboEnergy > 0) state.comboEnergy = Math.max(0, state.comboEnergy - dt * 5.5);
    const nowMs = Date.now();
    let goldenExpired = false;
    for (let i = 0; i < state.unlockedCells; i++) {
      const obj = state.grid[i];
      if (obj && obj.goldenUntil > 0 && obj.goldenUntil <= nowMs) { obj.goldenUntil = 0; goldenExpired = true; }
    }
    if (goldenExpired && !dragState.active) renderGrid();

    const spawnInt = getSpawnInterval();
    state.conveyorTimer += dt;
    if (state.conveyorTimer >= spawnInt) state.conveyorTimer = spawnBox() ? 0 : spawnInt;

    clientSpawnTimer += dt;
    if (clientSpawnTimer >= 2.0) { clientSpawnTimer = 0; if (Math.random() < 0.7) spawnClient(); }

    let needClientRender = false;
    state.clients.forEach((c, idx) => {
      if (!c) return;
      c.patience -= dt;
      if (c.patience <= 0) {
        state.clients[idx] = null;
        showToast(c.isVip ? t('👑 VIP-клиент ушёл!', '👑 VIP client left!') : t('😠 Клиент ушёл!', '😠 Client left!'));
        needClientRender = true;
      }
    });
    if (needClientRender && !dragState.active) renderClients();

    if (state.upgrades.scanner.lvl > 0 && !dragState.active) {
      if (state.scannerCooldown > 0) state.scannerCooldown -= dt;
      if (state.scannerCooldown <= 0) {
        const maxScan = getScannerMaxItemLvl();
        const readyIdx = state.clients.findIndex(c => c && c.reqLvl <= maxScan && state.grid.slice(0, state.unlockedCells).some(obj => obj && obj.lvl === c.reqLvl));
        if (readyIdx !== -1 && fulfillClient(readyIdx)) state.scannerCooldown = getScannerInterval();
      }
    }

    const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);
    if (nowMs < state.boosts.droneUntil && !dragState.active) {
      if (state.droneCooldown > 0) state.droneCooldown -= dt;
      if (state.droneCooldown <= 0) {
        for (let i = 0; i < state.unlockedCells; i++) {
          const obj = state.grid[i];
          if (!obj || obj.lvl >= maxAllowed) continue;
          const pairIdx = state.grid.findIndex((other, j) => j > i && j < state.unlockedCells && other && other.lvl === obj.lvl);
          if (pairIdx !== -1) { moveOrMerge(i, pairIdx); state.droneCooldown = 1.0; break; }
        }
      }
    }
    updateSmoothBars();
    uiSyncTimer += dt; if (uiSyncTimer >= 0.5) { uiSyncTimer = 0; renderHeader(); }
    autoSaveTimer += dt; if (autoSaveTimer >= 5.0) { autoSaveTimer = 0; saveGame(); }
  }
  requestAnimationFrame(gameLoop);
}
let selectedStoryOnHome = 'car';

function applyLanguage(lang) {
  currentLang = lang; localStorage.setItem('pvz_lang', lang);
  const isEn = lang === 'en';
  const btnLang = document.getElementById('btn-lang-toggle');
  if (btnLang) btnLang.textContent = isEn ? 'EN' : 'RU';

  const setText = (sel, ru, en) => { const el = document.querySelector(sel); if (el) el.textContent = isEn ? en : ru; };
  setText('#home-screen .start-badge', 'СИМУЛЯТОР ПВЗ', 'PICKUP TYCOON');
  setText('#home-screen h1', 'Твой путь к мечте', 'Your Path to the Dream');
  setText('#home-screen .start-box > p', 'Введи никнейм, выбери главную цель и развивай свой пункт выдачи заказов!', 'Enter your nickname, pick your ultimate goal and grow your pickup point!');
  setText('#pick-story-car strong', 'Ретро-машина мечты', 'Dream Retro Car');
  setText('#pick-story-car span', 'Восстанови классическое авто по запчастям', 'Restore a classic sports car part by part');
  setText('#pick-story-flat strong', 'Квартира мечты', 'Dream Apartment');
  setText('#pick-story-flat span', 'Накопи на студию и сделай дизайнерский ремонт', 'Save for a studio and do a designer renovation');
  setText('#pick-story-estate strong', 'Загородная усадьба', 'Country Estate');
  setText('#pick-story-estate span', 'Купи участок у леса, построй сруб и баню', 'Buy forest land, build a timber house & sauna');

  setText('#btn-start-game', '🚀 Начать новую игру', '🚀 Start New Game');
  setText('#btn-continue-saved', '▶ Продолжить текущую смену', '▶ Continue Shift');
  setText('#btn-fast-box', '+1 Коробка', '+1 Box');
  setText('#gen-title-label', 'Коробка', 'Box');
  setText('#boosts-header-label', 'Бусты', 'Boosts');
  setText('#btn-close-dream', '← Назад к игре', '← Back to Game');
  setText('#btn-resume-settings', '▶ Продолжить смену', '▶ Resume Shift');
  setText('#btn-new-game', '🏠 На главную / Сменить мечту', '🏠 Home / Change Goal');
  setText('#stats-items-heading', 'ВЫДАНО ПО ТОВАРАМ', 'ITEMS DELIVERED');
  setText('#pause-hint-text', 'Игра на паузе. Таймеры остановлены, прогресс сохранён.', 'Game is paused. Timers are stopped, progress saved.');
  setText('#leaderboard-modal h2', '🏆 Рейтинг миллионеров', '🏆 Top Earners');
  setText('#leaderboard-modal p', 'Топ игроков по общей сумме заработанных монет', 'Top players by total coins earned');

  const settingLabels = document.querySelectorAll('#settings-modal .setting-row label');
  if (settingLabels[0] && settingLabels[0].lastChild) settingLabels[0].lastChild.textContent = isEn ? ' 🎵 Background Music' : ' 🎵 Фоновая музыка';
  if (settingLabels[1] && settingLabels[1].lastChild) settingLabels[1].lastChild.textContent = isEn ? ' 🔊 Sound Effects' : ' 🔊 Звуковые эффекты';

  const nickIn = document.getElementById('input-nickname');
  if (nickIn) nickIn.placeholder = isEn ? 'Enter nickname (3-16 chars)' : 'Придумай никнейм (3-16 симв.)';
  if (state && state.storyId) renderAll();
}

function openHomeScreen(allowContinue = false) {
  setPaused(true);
  const home = document.getElementById('home-screen'), nickInput = document.getElementById('input-nickname'), btnCont = document.getElementById('btn-continue-saved');
  if (nickInput && state.nickname) nickInput.value = state.nickname;
  if (btnCont) btnCont.style.display = allowContinue ? 'block' : 'none';
  if (home) home.classList.add('open');
}

function startStoryGame(storyId, customNick = null) {
  const savedSettings = { ...state.settings };
  const nickToUse = customNick || state.nickname || 'Player_PVZ';
  localStorage.removeItem(SAVE_KEY);
  state = defaultState(storyId, nickToUse);
  state.settings = savedSettings;
  spawnBox(); spawnBox(); spawnClient();
  document.getElementById('home-screen').classList.remove('open');
  audioEngine.init(); audioEngine.startMusic();
  setPaused(false); saveGame(); renderAll();
  showToast('🎯 ' + nickToUse + ' — ' + storyName(STORIES[storyId]));
  playPvzStory(1);
}

['car', 'flat', 'estate'].forEach(id => {
  bindClick('pick-story-' + id, () => {
    selectedStoryOnHome = id;
    document.querySelectorAll('.story-card').forEach(c => c.classList.remove('selected-story'));
    const card = document.getElementById('pick-story-' + id);
    if (card) card.classList.add('selected-story');
  });
});

bindClick('btn-lang-toggle', () => applyLanguage(currentLang === 'ru' ? 'en' : 'ru'));
bindClick('btn-start-game', () => {
  const nickInput = document.getElementById('input-nickname');
  const res = validateNickname(nickInput ? nickInput.value : '');
  const errEl = document.getElementById('nick-error');
  if (!res.ok) { if (errEl) { errEl.textContent = res.msg; errEl.style.display = 'block'; } return; }
  if (errEl) errEl.style.display = 'none';
  startStoryGame(selectedStoryOnHome, res.nick);
});
bindClick('btn-continue-saved', () => {
  document.getElementById('home-screen').classList.remove('open');
  audioEngine.init(); audioEngine.startMusic(); setPaused(false);
  collectOfflineEarnings(); renderAll();
});

bindClick('btn-open-settings', () => openSettingsModal(false));
bindClick('btn-game-settings', () => openSettingsModal(true));
bindClick('btn-close-settings', closeSettingsModal);
bindClick('btn-resume-settings', closeSettingsModal);
document.getElementById('chk-music').onchange = e => { state.settings.musicEnabled = e.target.checked; saveGame(); };
document.getElementById('rng-music').oninput = e => { state.settings.musicVolume = Number(e.target.value); saveGame(); };
document.getElementById('chk-sfx').onchange = e => { state.settings.sfxEnabled = e.target.checked; saveGame(); };
document.getElementById('rng-sfx').oninput = e => { state.settings.sfxVolume = Number(e.target.value); audioEngine.sfxClick(); saveGame(); };

bindClick('btn-open-leaderboard', () => openLeaderboardModal(false));
bindClick('btn-hud-leaderboard', () => openLeaderboardModal(true));
bindClick('btn-close-leaderboard', () => {
  document.getElementById('leaderboard-modal').classList.remove('open');
  if (!document.getElementById('home-screen').classList.contains('open') && state.storyId) setPaused(false);
});

bindClick('btn-hud-gift', openGiftModal);
bindClick('btn-close-gift', () => { document.getElementById('gift-modal').classList.remove('open'); setPaused(false); });

bindClick('dream-banner', e => { if (!e.target || e.target.id !== 'btn-dream-action') openDreamModal(); });
bindClick('btn-close-dream', () => { document.getElementById('dream-modal').classList.remove('open'); setPaused(false); });
bindClick('btn-dream-modal-action', handleDreamButtonClick);

bindClick('btn-pvz-upgrade', buyNextPvzLevel);
bindClick('btn-dream-action', handleDreamButtonClick);
bindClick('btn-quest-claim', claimQuestReward);
bindClick('btn-fast-box', () => { if (!spawnBox()) showToast(t('Склад забит!', 'Storage is full!')); });
bindClick('btn-hud-plus', () => { if (!spawnBox()) showToast(t('Склад забит!', 'Storage is full!')); });
bindClick('btn-ad-x2', () => showRewardedAd(() => { state.boosts.x2Until = Date.now() + 60000; showToast('x2 (60s)!'); renderAll(); }));
bindClick('btn-ad-drone', () => showRewardedAd(() => { state.boosts.droneUntil = Date.now() + 30000; state.droneCooldown = 0; showToast('🤖 (30s)!'); renderAll(); }));

const storyBox = document.querySelector('.story-comic-box');
if (storyBox) storyBox.addEventListener('click', advanceStory);
bindClick('btn-skip-story', e => { e.stopPropagation(); closeStoryModal(); });
window.addEventListener('keydown', e => { if (e.code === 'Space' && activeStory) { e.preventDefault(); advanceStory(); } });

function askNewGame() {
  if (!confirm(t('Вернуться на главную и начать новую игру?', 'Return to Home and start a new game?'))) return;
  document.getElementById('settings-modal').classList.remove('open');
  openHomeScreen(false);
}
bindClick('btn-new-game', askNewGame);

applyLanguage(currentLang);
if (loadGame()) { renderAll(); openHomeScreen(true); } else { openHomeScreen(false); }
requestAnimationFrame(gameLoop);

