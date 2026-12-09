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
  { lvl: 1, name: 'Конверт', nameEn: 'Envelope', basePrice: 8, xp: 2, patience: 30 },
  { lvl: 2, name: 'Коробка', nameEn: 'Box', basePrice: 18, xp: 5, patience: 36 },
  { lvl: 3, name: 'Чайник', nameEn: 'Kettle', basePrice: 40, xp: 11, patience: 42 },
  { lvl: 4, name: 'Монитор', nameEn: 'Monitor', basePrice: 90, xp: 24, patience: 50 },
  { lvl: 5, name: 'Смартфон', nameEn: 'Smartphone', basePrice: 205, xp: 52, patience: 58 },
  { lvl: 6, name: 'Самокат', nameEn: 'E-Scooter', basePrice: 470, xp: 115, patience: 105 },
  { lvl: 7, name: 'Игровой ПК', nameEn: 'Gaming PC', basePrice: 1100, xp: 260, patience: 150 },
  { lvl: 8, name: 'Кинотеатр', nameEn: 'Home Cinema', basePrice: 2800, xp: 620, patience: 210 }
];

const PVZ_TIERS = [
  null,
  { lvl: 1, name: 'Гараж', nameEn: 'Garage', maxItemLvl: 2, bonus: 0, reqRep: 0, costCoins: 0 },
  { lvl: 2, name: 'Подвал', nameEn: 'Basement', maxItemLvl: 3, bonus: 0.12, reqRep: 90, costCoins: 350 },
  { lvl: 3, name: 'У метро', nameEn: 'Subway Hub', maxItemLvl: 4, bonus: 0.25, reqRep: 380, costCoins: 1800 },
  { lvl: 4, name: 'Точка в ЖК', nameEn: 'City Point', maxItemLvl: 5, bonus: 0.40, reqRep: 1400, costCoins: 7500 },
  { lvl: 5, name: 'Флагман ТЦ', nameEn: 'Mall Flagship', maxItemLvl: 6, bonus: 0.60, reqRep: 4800, costCoins: 26000 },
  { lvl: 6, name: 'Мега-хаб', nameEn: 'Mega Hub', maxItemLvl: 8, bonus: 0.90, reqRep: 15000, costCoins: 85000 }
];

const AVATARS = [
  { img: 'avatar_1.webp', emoji: '🧑' },
  { img: 'avatar_2.webp', emoji: '👩' },
  { img: 'avatar_3.webp', emoji: '🧔' },
  { img: 'avatar_4.webp', emoji: '👵' },
  { img: 'avatar_5.webp', emoji: '🧑‍💻' },
  { img: 'avatar_6.webp', emoji: '👱‍♀️' }
];
const VIP_AVATAR = { img: 'avatar_vip.webp', emoji: '👑' };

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
      { ru: 'Не заставляй гостей ждать у стойки. Заработаем монеты и репутацию — переедем в место получше!', en: 'Do not keep guests waiting. Earn coins and reputation, and we will move to a better spot!' }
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
  document.getElementById('story-chapter-badge').textContent = isEn ? ch.badgeEn : ch.badgeRu;
  document.getElementById('story-speaker-name').textContent = isEn ? 'Old Gus' : 'Степаныч';
  document.getElementById('story-dialog-text').textContent = isEn ? ch.lines[idx].en : ch.lines[idx].ru;
  document.getElementById('btn-skip-story').textContent = isEn ? 'Skip ⏭' : 'Пропустить ⏭';
  const isLast = idx >= ch.lines.length - 1;
  document.getElementById('btn-story-next').textContent = isLast ? (isEn ? 'To work! 🚀' : 'За работу! 🚀') : (isEn ? 'Next ▶' : 'Далее ▶');
  document.getElementById('story-comic-dots').innerHTML = ch.lines.map((_, i) => '<span class="story-dot ' + (i === idx ? 'active' : '') + '"></span>').join('');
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
function generateQuest(questNumber = 1, pvzLvl = 1) {
  const maxAllowed = getMaxAllowedItemLvl(pvzLvl);
  const scale = Math.pow(1.24, questNumber - 1);
  const types = ['serve_any', 'merge', 'serve_item'];
  if (questNumber >= 3) types.push('vip');
  const type = types[(questNumber - 1) % types.length];

  if (type === 'merge') {
    const target = Math.min(30, Math.max(4, Math.round(4 + questNumber * 1.3)));
    return { num: questNumber, type, target, progress: 0, titleRu: 'Сделать слияний: ' + target, titleEn: 'Make merges: ' + target, rewardCoins: Math.round(55 * scale), rewardXp: Math.round(12 * scale) };
  }
  if (type === 'vip') {
    const target = Math.min(6, Math.max(1, Math.floor(questNumber / 3)));
    return { num: questNumber, type, target, progress: 0, titleRu: 'Обслужить VIP-клиентов: ' + target, titleEn: 'Serve VIP clients: ' + target, rewardCoins: Math.round(115 * scale), rewardXp: Math.round(24 * scale) };
  }
  if (type === 'serve_item') {
    const reqLvl = Math.min(maxAllowed, Math.max(1, 1 + (questNumber % maxAllowed)));
    const cfg = ITEMS_CONFIG[reqLvl];
    const target = Math.max(2, Math.round(4 - reqLvl * 0.25 + questNumber * 0.3));
    return { num: questNumber, type, reqLvl, target, progress: 0, titleRu: 'Выдать ' + cfg.name + ': ' + target + ' шт.', titleEn: 'Deliver ' + cfg.nameEn + ': ' + target, rewardCoins: Math.round(68 * scale), rewardXp: Math.round(15 * scale) };
  }
  const target = Math.min(25, Math.max(3, Math.round(3 + questNumber * 1.1)));
  return { num: questNumber, type: 'serve_any', target, progress: 0, titleRu: 'Выдать любых заказов: ' + target, titleEn: 'Complete orders: ' + target, rewardCoins: Math.round(60 * scale), rewardXp: Math.round(14 * scale) };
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
  const storyOpen = document.getElementById('story-modal')?.classList.contains('open');
  if (!homeOpen && !dreamOpen && !lbOpen && !giftOpen && !storyOpen && state.storyId) {
    setPaused(false);
  }
}
function moveGhost(x, y) {
  if (!ghostEl) return;
  ghostEl.style.left = (x - ghostEl.offsetWidth / 2) + 'px';
  ghostEl.style.top = (y - ghostEl.offsetHeight / 2) + 'px';
  document.querySelectorAll('.cell').forEach(c => c.classList.remove('drag-over'));
  const over = document.elementFromPoint(x, y)?.closest('.cell');
  if (over && Number(over.dataset.idx) !== dragIdx) over.classList.add('drag-over');
}

function dropOnCell(from, to) {
  const a = state.cells[from], b = state.cells[to];
  if (!a) return;
  if (!b) {
    state.cells[to] = a; state.cells[from] = null;
    audioEngine.sfxClick(); saveGame(); renderAll(); return;
  }
  if (a.lvl === b.lvl) {
    const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);
    if (a.lvl >= maxAllowed) {
      audioEngine.sfxError();
      showToast(maxAllowed < 8 ? t('Макс. уровень для текущего ПВЗ! Улучшите ПВЗ', 'Max level for current Pickup Point! Upgrade it') : t('Максимальный уровень товара!', 'Max item level reached!'));
      return;
    }
    const newLvl = a.lvl + 1;
    state.cells[to] = { lvl: newLvl }; state.cells[from] = null;
    audioEngine.sfxMerge(newLvl);
    if (!tryAutoFulfillFromBoard(newLvl, to)) {
      saveGame(); renderAll();
      const targetCell = document.querySelector(`.cell[data-idx="${to}"]`);
      if (targetCell) { targetCell.classList.add('merge-pop'); setTimeout(() => targetCell.classList.remove('merge-pop'), 260); }
    }
  } else {
    state.cells[to] = a; state.cells[from] = b;
    audioEngine.sfxClick(); saveGame(); renderAll();
  }
}

function setPaused(val) { isPaused = val; }

function runDroneStep() {
  if (state.droneLvl <= 0) return;
  const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);
  const byLvl = {};
  state.cells.forEach((c, i) => { if (c && c.lvl < maxAllowed) (byLvl[c.lvl] = byLvl[c.lvl] || []).push(i); });
  for (const lvlStr of Object.keys(byLvl).sort((a, b) => Number(b) - Number(a))) {
    if (byLvl[lvlStr].length >= 2) {
      dropOnCell(byLvl[lvlStr][0], byLvl[lvlStr][1]);
      return;
    }
  }
  const freeCount = state.cells.filter(c => !c).length;
  if (freeCount >= 2 && state.energy > 2) generateBox();
}
function gameLoop(ts) {
  if (!lastFrameTs) lastFrameTs = ts;
  const dt = Math.min(0.25, (ts - lastFrameTs) / 1000);
  lastFrameTs = ts;

  if (!isPaused && state.storyId) {
    if (state.energy < state.maxEnergy && Date.now() - state.lastEnergyTs >= state.energyRegenMs) {
      state.energy++; state.lastEnergyTs = Date.now();
      renderEnergyOnly();
    }
    if (state.droneLvl > 0) {
      const interval = Math.max(1.8, 6.5 - state.droneLvl * 0.7);
      state.droneTimer += dt;
      if (state.droneTimer >= interval) { state.droneTimer = 0; runDroneStep(); }
    }
    for (let i = state.customers.length - 1; i >= 0; i--) {
      const c = state.customers[i];
      c.patience -= dt;
      if (c.patience <= 0) {
        state.customers.splice(i, 1);
        showToast(t('Клиент не дождался и ушёл...', 'Customer got tired of waiting...'));
        spawnCustomer(); renderCustomers();
      }
    }
    if (state.customers.length < 3 && Math.random() < dt * 0.45) { spawnCustomer(); renderCustomers(); }
    updateCustomerBars();
  }
  rafId = requestAnimationFrame(gameLoop);
}

function renderEnergyOnly() {
  const el = document.getElementById('btn-gen-val');
  if (el) el.textContent = '⚡ ' + state.energy + '/' + state.maxEnergy;
}

function setText(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }

function renderAll() {
  if (!state.storyId) return;
  const story = STORIES[state.storyId] || STORIES.car;
  const tier = PVZ_TIERS[state.pvzLevel] || PVZ_TIERS[1];

  setText('hud-coins', state.coins.toLocaleString('ru-RU'));
  setText('hud-stars', state.stars.toLocaleString('ru-RU'));
  setText('hud-pvz-lvl', t('Ур.', 'Lv.') + state.pvzLevel);
  setText('pvz-badge-text', tierName(tier));
  setText('quest-text', t('Смена: ', 'Shift: ') + state.dailyDone + '/' + state.dailyGoal);
  const questFill = document.getElementById('quest-fill');
  if (questFill) questFill.style.width = Math.min(100, (state.dailyDone / state.dailyGoal) * 100) + '%';
  const bgImg = document.getElementById('pvz-bg-img');
  if (bgImg && bgImg.getAttribute('src') !== tier.bg) bgImg.src = tier.bg;

  const done = state.stageIndex >= story.stages.length;
  const curStage = done ? story.stages[story.stages.length - 1] : story.stages[state.stageIndex];
  const dreamImg = document.getElementById('dream-stage-img');
  if (dreamImg && dreamImg.getAttribute('src') !== curStage.img) dreamImg.src = curStage.img;
  setText('dream-stage-name', done ? t('Мечта исполнена!', 'Dream Achieved!') : stageTitle(curStage));
  setText('dream-stage-title', done ? t('Мечта исполнена!', 'Dream Achieved!') : stageTitle(curStage));
  setText('dream-bonus-badge', '+' + (state.stageIndex * 8) + '% ' + t('доход', 'income'));
  const dreamFill = document.getElementById('dream-progress-fill');
  if (dreamFill) dreamFill.style.width = Math.min(100, (state.stageIndex / story.stages.length) * 100) + '%';

  const btnDream = document.getElementById('btn-dream-build') || document.getElementById('btn-dream-upgrade');
  if (btnDream) {
    if (done) { btnDream.textContent = '🏆 ' + t('Готово!', 'Done!'); btnDream.disabled = true; }
    else { btnDream.innerHTML = UI_ICONS.star + ' ' + curStage.stars; btnDream.disabled = state.stars < curStage.stars; }
  }

  renderCustomers();
  const ordersEl = document.getElementById('orders-list');
  if (ordersEl) {
    ordersEl.innerHTML = state.orders.map(o => {
      const cfg = ITEMS_CONFIG[o.itemLvl];
      return `<div class="order-card"><div class="order-item-icon">${getItemSvgHtml(o.itemLvl, true)}</div><div class="order-info"><div class="order-name">${itemName(cfg)} (Ур.${o.itemLvl})</div><div class="order-reward">+${o.rewardCoins}🪙 +${o.rewardStars}⭐</div></div></div>`;
    }).join('');
  }

  const grid = document.getElementById('merge-grid');
  if (grid) {
    grid.innerHTML = '';
    for (let i = 0; i < 12; i++) {
      const cell = document.createElement('div');
      cell.className = 'cell'; cell.dataset.idx = i;
      const item = state.cells[i];
      if (item) {
        const cfg = ITEMS_CONFIG[item.lvl];
        cell.innerHTML = `${getItemSvgHtml(item.lvl)}<span class="cell-lvl-badge">${item.lvl}</span><span class="cell-name">${itemName(cfg)}</span>`;
        cell.onpointerdown = e => handleCellPointerDown(e, i);
      }
      grid.appendChild(cell);
    }
  }

  renderEnergyOnly();
  ['gen', 'price', 'speed', 'drone'].forEach(type => {
    const btn = document.getElementById('upg-' + type);
    const cost = getUpgradeCost(type);
    if (btn) {
      const costEl = btn.querySelector('.upg-cost');
      if (costEl) costEl.textContent = cost + '🪙';
      btn.disabled = state.coins < cost;
    }
  });
  setText('lvl-gen', t('Ур.', 'Lv.') + state.genLvl);
  setText('lvl-price', t('Ур.', 'Lv.') + state.priceLvl);
  setText('lvl-speed', t('Ур.', 'Lv.') + state.speedLvl);
  setText('lvl-drone', state.droneLvl > 0 ? t('Ур.', 'Lv.') + state.droneLvl : t('Выкл', 'Off'));

  const nextTier = PVZ_TIERS[state.pvzLevel + 1];
  const btnPvz = document.getElementById('btn-pvz-upgrade');
  if (btnPvz) {
    if (!nextTier) { btnPvz.textContent = '🏢 MAX'; btnPvz.disabled = true; }
    else { btnPvz.textContent = '🏢 ' + nextTier.costCoins + '🪙'; btnPvz.disabled = state.coins < nextTier.costCoins; }
  }
}

function renderCustomers() {
  const box = document.getElementById('customers-list') || document.getElementById('customers-row');
  if (!box) return;
  box.innerHTML = state.customers.map(c => `
    <div class="customer-card ${c.isVip ? 'vip' : ''}" data-cid="${c.id}">
      ${c.isVip ? '<span class="vip-tag">VIP</span>' : ''}
      <img src="${c.avatar}" class="customer-avatar" alt="" />
      <div class="customer-want">${getItemSvgHtml(c.itemLvl, true)}<span>Ур.${c.itemLvl}</span></div>
      <div class="patience-bar"><div class="patience-fill" style="width:${Math.max(0, (c.patience / c.maxPatience) * 100)}%"></div></div>
    </div>`).join('');
}

function updateCustomerBars() {
  state.customers.forEach(c => {
    const fill = document.querySelector(`.customer-card[data-cid="${c.id}"] .patience-fill`);
    if (fill) fill.style.width = Math.max(0, (c.patience / c.maxPatience) * 100) + '%';
  });
}

function startStoryGame(storyId, customNick = null) {
  if (!STORIES[storyId]) storyId = 'car';
  const nickInput = document.getElementById('nick-input')?.value?.trim();
  const nickToUse = customNick || nickInput || state.playerNick || (t('Менеджер_', 'Manager_') + Math.floor(1000 + Math.random() * 9000));
  state = {
    storyId, playerNick: nickToUse, stageIndex: 0, coins: 60, stars: 0, pvzLevel: 1,
    cells: [{ lvl: 1 }, { lvl: 1 }, null, null, null, null, null, null, null, null, null, null],
    genLvl: 1, priceLvl: 1, speedLvl: 1, energy: 15, maxEnergy: 15, energyRegenMs: 2500, lastEnergyTs: Date.now(),
    droneLvl: 0, droneTimer: 0, dailyGoal: 3, dailyDone: 0, customers: [], orders: [], vipSpawnTimer: 0,
    soundOn: state.soundOn, lastSaveTs: Date.now()
  };
  spawnCustomer(); spawnCustomer(); refillOrders();
  const startModal = document.getElementById('start-modal') || document.querySelector('.story-card')?.closest('.modal-overlay');
  if (startModal) startModal.classList.remove('open');
  setPaused(false); saveGame(); renderAll();
  showToast('🎯 ' + nickToUse + ' — ' + storyName(STORIES[storyId]));
  playPvzStory(1);
}

function renderStartStories() {
  const keys = ['car', 'flat', 'estate'];
  document.querySelectorAll('.story-card').forEach((card, idx) => {
    card.onclick = () => {
      const id = card.dataset.story || card.dataset.id || card.dataset.dream || keys[idx] || 'car';
      startStoryGame(id);
    };
  });
}

bindClick('btn-gen-box', generateBox);
bindClick('upg-gen', () => buyUpgrade('gen'));
bindClick('upg-price', () => buyUpgrade('price'));
bindClick('upg-speed', () => buyUpgrade('speed'));
bindClick('upg-drone', () => buyUpgrade('drone'));
bindClick('btn-pvz-upgrade', buyNextPvzLevel);
bindClick('btn-dream-build', upgradeDreamStage);
bindClick('btn-sound', () => { state.soundOn = !state.soundOn; const el = document.getElementById('btn-sound'); if (el) el.textContent = state.soundOn ? '🔊' : '🔇'; saveGame(); });
bindClick('btn-lang', () => { currentLang = currentLang === 'ru' ? 'en' : 'ru'; localStorage.setItem('pvz_lang', currentLang); renderAll(); });
bindClick('btn-settings', () => document.getElementById('settings-modal')?.classList.add('open'));
bindClick('btn-close-settings', () => document.getElementById('settings-modal')?.classList.remove('open'));
bindClick('btn-leaderboard', () => {
  const list = [
    { name: 'Алексей К.', score: 48200 }, { name: 'Марина ПВЗ', score: 31500 },
    { name: state.playerNick || t('Вы', 'You'), score: state.stars * 100 + state.coins, me: true },
    { name: 'Дмитрий В.', score: 4900 }
  ].sort((a, b) => b.score - a.score);
  const lbEl = document.getElementById('leaderboard-list');
  if (lbEl) lbEl.innerHTML = list.map((r, i) => `<div class="lb-row ${r.me ? 'me' : ''}"><span>#${i + 1} ${r.name}</span><span>${r.score.toLocaleString('ru-RU')} ⭐</span></div>`).join('');
  document.getElementById('leaderboard-modal')?.classList.add('open');
});
bindClick('btn-close-lb', () => document.getElementById('leaderboard-modal')?.classList.remove('open'));
bindClick('btn-reset-save', () => { localStorage.removeItem(SAVE_KEY); location.reload(); });
bindClick('btn-close-gift', () => { document.getElementById('gift-modal')?.classList.remove('open'); setPaused(false); });
bindClick('btn-claim-gift', () => { document.getElementById('gift-modal')?.classList.remove('open'); setPaused(false); });

const storyBox = document.querySelector('.story-comic-box');
if (storyBox) storyBox.addEventListener('click', advanceStory);
bindClick('btn-skip-story', e => { e.stopPropagation(); closeStoryModal(); });
window.addEventListener('keydown', e => {
  if (e.code === 'Space' && activeStory) { e.preventDefault(); advanceStory(); }
});

(async function bootstrap() {
  await initYandexSDK();
  renderStartStories();
  const startModal = document.getElementById('start-modal') || document.querySelector('.story-card')?.closest('.modal-overlay');
  if (loadGame()) {
    if (startModal) startModal.classList.remove('open');
    if (!state.customers.length) { spawnCustomer(); spawnCustomer(); }
    if (!state.orders.length) refillOrders();
    renderAll();
  } else {
    if (startModal) startModal.classList.add('open');
  }
  rafId = requestAnimationFrame(gameLoop);
})();
