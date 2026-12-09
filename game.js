/* global YaGames */
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault(), { passive: false });
document.addEventListener('gesturechange', e => e.preventDefault(), { passive: false });

const SAVE_KEY = 'pvz_merge_save_v7';
let currentLang = localStorage.getItem('pvz_lang') || ((navigator.language || '').startsWith('en') ? 'en' : 'ru');

function t(ru, en) { return currentLang === 'en' ? en : ru; }
function itemName(cfg) { return currentLang === 'en' && cfg.nameEn ? cfg.nameEn : cfg.name; }
function tierName(tier) { return currentLang === 'en' && tier.nameEn ? tier.nameEn : tier.name; }
function storyName(story) { if (!story) return ''; return currentLang === 'en' && story.nameEn ? story.nameEn : story.name; }
function stageTitle(stage) { return currentLang === 'en' && stage.titleEn ? stage.titleEn : stage.title; }

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2400);
}

function bindClick(id, handler) { const el = document.getElementById(id); if (el) el.onclick = handler; }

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

const UI_ICONS = { star: '<img src="icon_star.webp" alt="" class="ui-inline-icon" onerror="this.outerHTML=\'⭐\'" />' };
const ITEMS_CONFIG = {
  1: { name: 'Бандероль', nameEn: 'Parcel', basePrice: 12, stars: 1 },
  2: { name: 'Коробка', nameEn: 'Box', basePrice: 30, stars: 2 },
  3: { name: 'Чайник', nameEn: 'Kettle', basePrice: 75, stars: 4 },
  4: { name: 'Монитор', nameEn: 'Monitor', basePrice: 190, stars: 8 },
  5: { name: 'Смартфон', nameEn: 'Smartphone', basePrice: 480, stars: 16 },
  6: { name: 'Электросамокат', nameEn: 'E-Scooter', basePrice: 1200, stars: 32 },
  7: { name: 'Игровой ПК', nameEn: 'Gaming PC', basePrice: 3100, stars: 64 },
  8: { name: 'Домашний кинотеатр', nameEn: 'Home Theater', basePrice: 8000, stars: 130 }
};

const PVZ_TIERS = [
  null,
  { lvl: 1, name: 'Старый гараж', nameEn: 'Old Garage', costCoins: 0, maxItemLvl: 2, bg: 'bg_pvz_1.webp' },
  { lvl: 2, name: 'Подвал', nameEn: 'Basement Hub', costCoins: 450, maxItemLvl: 3, bg: 'bg_pvz_2.webp' },
  { lvl: 3, name: 'Точка у метро', nameEn: 'Subway Pavilion', costCoins: 1800, maxItemLvl: 4, bg: 'bg_pvz_3.webp' },
  { lvl: 4, name: 'Отделение в ЖК', nameEn: 'Residential Branch', costCoins: 7500, maxItemLvl: 5, bg: 'bg_pvz_4.webp' },
  { lvl: 5, name: 'Флагман в ТЦ', nameEn: 'Mall Flagship', costCoins: 28000, maxItemLvl: 6, bg: 'bg_pvz_5.webp' },
  { lvl: 6, name: 'Мега-хаб будущего', nameEn: 'Future Mega-Hub', costCoins: 95000, maxItemLvl: 8, bg: 'bg_pvz_6.webp' }
];

const AVATARS = ['avatar_1.webp', 'avatar_2.webp', 'avatar_3.webp', 'avatar_4.webp', 'avatar_5.webp', 'avatar_6.webp'];
const VIP_AVATAR = 'avatar_vip.webp';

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
      { title: '1. Покупка кузова', titleEn: '1. Buy rusty body', stars: 8, img: 'car_1.webp' },
      { title: '2. Зачистка металла', titleEn: '2. Strip & sand metal', stars: 20, img: 'car_2.webp' },
      { title: '3. Сварка арок', titleEn: '3. Weld wheel arches', stars: 45, img: 'car_3.webp' },
      { title: '4. Грунтовка кузова', titleEn: '4. Primer coating', stars: 90, img: 'car_4.webp' },
      { title: '5. Покраска вишнёвый металлик', titleEn: '5. Cherry metallic paint', stars: 180, img: 'car_5.webp' },
      { title: '6. Переборка мотора V8', titleEn: '6. Rebuild V8 engine', stars: 340, img: 'car_6.webp' },
      { title: '7. Хромированные бамперы', titleEn: '7. Chrome bumpers', stars: 620, img: 'car_7.webp' },
      { title: '8. Литые ретро-диски', titleEn: '8. Vintage alloy wheels', stars: 1100, img: 'car_8.webp' },
      { title: '9. Салон из белой кожи', titleEn: '9. White leather interior', stars: 1900, img: 'car_9.webp' },
      { title: '10. Деревянный руль и панель', titleEn: '10. Wooden steering & dash', stars: 3200, img: 'car_10.webp' },
      { title: '11. Складная крыша кабриолета', titleEn: '11. Convertible soft top', stars: 5400, img: 'car_11.webp' },
      { title: '12. Выезд на набережную!', titleEn: '12. Cruise on the embankment!', stars: 9000, img: 'dream_car_final.webp' }
    ]
  },
  flat: {
    id: 'flat', name: 'Квартира мечты', nameEn: 'Dream Apartment', icon: '🏢',
    stages: [
      { title: '1. Ключи и бетонные стены', titleEn: '1. Keys & bare concrete', stars: 8, img: 'flat_1.webp' },
      { title: '2. Стяжка пола и проводка', titleEn: '2. Floor screed & wiring', stars: 20, img: 'flat_2.webp' },
      { title: '3. Панорамные окна в пол', titleEn: '3. Panoramic windows', stars: 45, img: 'flat_3.webp' },
      { title: '4. Выравнивание и покраска стен', titleEn: '4. Smooth painted walls', stars: 90, img: 'flat_4.webp' },
      { title: '5. Дубовый паркет ёлочкой', titleEn: '5. Herringbone oak parquet', stars: 180, img: 'flat_5.webp' },
      { title: '6. Дизайнерский свет', titleEn: '6. Designer lighting', stars: 340, img: 'flat_6.webp' },
      { title: '7. Островная кухня с мрамором', titleEn: '7. Marble island kitchen', stars: 620, img: 'flat_7.webp' },
      { title: '8. Угловой велюровый диван', titleEn: '8. Velvet corner sofa', stars: 1100, img: 'flat_8.webp' },
      { title: '9. Домашний кинотеатр 85"', titleEn: '9. 85" home theater', stars: 1900, img: 'flat_9.webp' },
      { title: '10. Уютная спальня с гардеробом', titleEn: '10. Cozy master bedroom', stars: 3200, img: 'flat_10.webp' },
      { title: '11. Лаунж-зона на лоджии', titleEn: '11. Balcony lounge zone', stars: 5400, img: 'flat_11.webp' },
      { title: '12. Новоселье на закате!', titleEn: '12. Sunset housewarming!', stars: 9000, img: 'dream_flat_final.webp' }
    ]
  },
  estate: {
    id: 'estate', name: 'Загородная усадьба', nameEn: 'Countryside Estate', icon: '🏡',
    stages: [
      { title: '1. Участок у соснового леса', titleEn: '1. Pine forest land plot', stars: 8, img: 'estate_1.webp' },
      { title: '2. Армированный фундамент', titleEn: '2. Reinforced foundation', stars: 20, img: 'estate_2.webp' },
      { title: '3. Сруб из золотистого бруса', titleEn: '3. Golden timber walls', stars: 45, img: 'estate_3.webp' },
      { title: '4. Черепичная крыша и окна', titleEn: '4. Tiled roof & windows', stars: 90, img: 'estate_4.webp' },
      { title: '5. Просторная веранда с резными перилами', titleEn: '5. Carved wooden veranda', stars: 180, img: 'estate_5.webp' },
      { title: '6. Каминный зал и лестница', titleEn: '6. Fireplace hall & stairs', stars: 340, img: 'estate_6.webp' },
      { title: '7. Рулонный газон и дорожки', titleEn: '7. Green lawn & stone paths', stars: 620, img: 'estate_7.webp' },
      { title: '8. Фруктовый сад и альпийская горка', titleEn: '8. Orchard & rock garden', stars: 1100, img: 'estate_8.webp' },
      { title: '9. Настоящая баня на дровах', titleEn: '9. Wood-fired sauna', stars: 1900, img: 'estate_9.webp' },
      { title: '10. Подогреваемый бассейн во дворе', titleEn: '10. Heated outdoor pool', stars: 3200, img: 'estate_10.webp' },
      { title: '11. Беседка с барбекю и огнями', titleEn: '11. BBQ gazebo & lights', stars: 5400, img: 'estate_11.webp' },
      { title: '12. Семейный пикник в усадьбе!', titleEn: '12. Family picnic at the estate!', stars: 9000, img: 'dream_estate_final.webp' }
    ]
  }
};
let state = {
  storyId: null, playerNick: '', stageIndex: 0, coins: 0, stars: 0, pvzLevel: 1,
  cells: Array(12).fill(null), genLvl: 1, priceLvl: 1, speedLvl: 1,
  energy: 15, maxEnergy: 15, energyRegenMs: 2500, lastEnergyTs: Date.now(),
  droneLvl: 0, droneTimer: 0, dailyGoal: 3, dailyDone: 0,
  customers: [], orders: [], vipSpawnTimer: 0,
  soundOn: true, lastSaveTs: Date.now()
};

let ysdk = null, ysdkPlayer = null, isPaused = false, lastFrameTs = 0;

async function initYandexSDK() {
  if (!window.YaGames) return;
  try {
    ysdk = await window.YaGames.init();
    if (ysdk.environment?.i18n?.lang && !localStorage.getItem('pvz_lang')) {
      currentLang = ysdk.environment.i18n.lang === 'en' ? 'en' : 'ru';
    }
    try {
      ysdkPlayer = await ysdk.getPlayer({ scopes: false });
      const yName = ysdkPlayer?.getName?.();
      if (yName && !state.playerNick) { state.playerNick = yName; saveGame(); }
    } catch (e) {}
    ysdk.features?.LoadingAPI?.ready?.();
  } catch (e) {}
}

function tryShowInterstitial() {
  if (!ysdk?.adv?.showFullscreenAdv) return;
  try {
    ysdk.adv.showFullscreenAdv({
      callbacks: { onOpen: () => setPaused(true), onClose: () => setPaused(false), onError: () => setPaused(false) }
    });
  } catch (e) {}
}

const audioEngine = {
  ctx: null,
  init() { if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); },
  tone(freq, type = 'sine', dur = 0.08, vol = 0.06, delay = 0) {
    if (!state.soundOn) return;
    this.init(); if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
    gain.gain.setValueAtTime(vol, this.ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + dur);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime + delay); osc.stop(this.ctx.currentTime + delay + dur);
  },
  sfxClick() { this.tone(540, 'triangle', 0.045, 0.05); },
  sfxSpawn() { this.tone(320, 'sine', 0.07, 0.06); this.tone(480, 'sine', 0.08, 0.05, 0.04); },
  sfxMerge(lvl) { const b = 360 + lvl * 55; this.tone(b, 'triangle', 0.09, 0.07); this.tone(b * 1.4, 'sine', 0.14, 0.08, 0.06); },
  sfxCoin() { this.tone(880, 'sine', 0.08, 0.07); this.tone(1180, 'sine', 0.13, 0.07, 0.06); },
  sfxError() { this.tone(180, 'sawtooth', 0.12, 0.05); }
};

function saveGame() { state.lastSaveTs = Date.now(); try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {} }

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const p = JSON.parse(raw);
    if (!p || !p.storyId || !STORIES[p.storyId]) return false;
    state = { ...state, ...p };
    if (!Array.isArray(state.cells) || state.cells.length !== 12) state.cells = Array(12).fill(null);
    if (!state.pvzLevel || state.pvzLevel < 1) state.pvzLevel = 1;
    const maxLvl = getMaxAllowedItemLvl(state.pvzLevel);
    state.cells = state.cells.map(c => (c && c.lvl > maxLvl ? { lvl: maxLvl } : c));
    state.customers = (state.customers || []).filter(c => c.itemLvl <= maxLvl);
    state.orders = (state.orders || []).filter(o => o.itemLvl <= maxLvl);
    if (typeof state.energy !== 'number') state.energy = 15;
    if (typeof state.maxEnergy !== 'number') state.maxEnergy = 15;
    return true;
  } catch (e) { return false; }
}
function getPriceMult() { return (1 + (state.priceLvl - 1) * 0.25) * (1 + state.stageIndex * 0.08); }
function getPatienceDuration() { return 24 + (state.speedLvl - 1) * 4; }
function getGenSpawnLevel() { return Math.min(getMaxAllowedItemLvl(state.pvzLevel), state.genLvl >= 4 ? 2 : 1); }

function tryAutoFulfillFromBoard(lvl, sourceCellIdx = null) {
  let idx = sourceCellIdx !== null && state.cells[sourceCellIdx]?.lvl === lvl ? sourceCellIdx : -1;
  if (idx === -1) idx = state.cells.findIndex(c => c && c.lvl === lvl);
  if (idx === -1) return false;

  const custIdx = state.customers.findIndex(c => c.itemLvl === lvl);
  if (custIdx !== -1) {
    const c = state.customers[custIdx], cfg = ITEMS_CONFIG[lvl], mult = getPriceMult() * (c.isVip ? 2.5 : 1);
    const coinsEarned = Math.round(cfg.basePrice * mult), starsEarned = Math.max(1, Math.round(cfg.stars * (c.isVip ? 2 : 1)));
    state.cells[idx] = null; state.customers.splice(custIdx, 1);
    state.coins += coinsEarned; state.stars += starsEarned; state.dailyDone++;
    audioEngine.sfxCoin();
    showToast((c.isVip ? '👑 VIP ' : '✅ ') + '+' + coinsEarned + '🪙  +' + starsEarned + '⭐');
    checkDailyQuest(); spawnCustomer(); saveGame(); renderAll();
    return true;
  }

  const ordIdx = state.orders.findIndex(o => o.itemLvl === lvl);
  if (ordIdx !== -1) {
    const ord = state.orders[ordIdx];
    state.cells[idx] = null; state.orders.splice(ordIdx, 1);
    state.coins += ord.rewardCoins; state.stars += ord.rewardStars; state.dailyDone++;
    audioEngine.sfxCoin();
    showToast('📦 ' + t('Контракт! +', 'Contract! +') + ord.rewardCoins + '🪙 +' + ord.rewardStars + '⭐');
    checkDailyQuest(); refillOrders(); saveGame(); renderAll();
    return true;
  }
  return false;
}

function spawnCustomer(forceVip = false) {
  if (state.customers.length >= 3) return;
  const maxLvl = getMaxAllowedItemLvl(state.pvzLevel);
  const existingLvls = new Set(state.customers.map(c => c.itemLvl));
  let candidates = [];
  for (let l = 1; l <= maxLvl; l++) if (!existingLvls.has(l)) candidates.push(l);
  if (!candidates.length) for (let l = 1; l <= maxLvl; l++) candidates.push(l);
  const itemLvl = candidates[Math.floor(Math.random() * candidates.length)];
  const isVip = forceVip || (state.pvzLevel >= 3 && Math.random() < 0.16);
  const maxPat = getPatienceDuration() * (isVip ? 1.25 : 1);
  state.customers.push({
    id: Date.now() + Math.random(),
    avatar: isVip ? VIP_AVATAR : AVATARS[Math.floor(Math.random() * AVATARS.length)],
    itemLvl, isVip, patience: maxPat, maxPatience: maxPat
  });
}

function refillOrders() {
  const maxLvl = getMaxAllowedItemLvl(state.pvzLevel);
  const existingLvls = new Set(state.orders.map(o => o.itemLvl));
  while (state.orders.length < 2) {
    let candidates = [];
    for (let l = 1; l <= maxLvl; l++) if (!existingLvls.has(l)) candidates.push(l);
    if (!candidates.length) for (let l = 1; l <= maxLvl; l++) candidates.push(l);
    const itemLvl = candidates[Math.floor(Math.random() * candidates.length)];
    existingLvls.add(itemLvl);
    const cfg = ITEMS_CONFIG[itemLvl];
    state.orders.push({
      id: Date.now() + Math.random(), itemLvl,
      rewardCoins: Math.round(cfg.basePrice * getPriceMult() * 1.3),
      rewardStars: Math.max(1, Math.round(cfg.stars * 1.4))
    });
  }
}

function generateBox() {
  if (state.energy <= 0) { audioEngine.sfxError(); showToast(t('⚡ Нет энергии! Подождите 2 сек', '⚡ Out of energy! Wait 2s')); return; }
  const free = [];
  state.cells.forEach((c, i) => { if (!c) free.push(i); });
  if (!free.length) { audioEngine.sfxError(); showToast(t('Склад заполнен! Объедините посылки', 'Warehouse full! Merge parcels')); return; }
  state.energy--;
  const idx = free[Math.floor(Math.random() * free.length)];
  const lvl = getGenSpawnLevel();
  state.cells[idx] = { lvl };
  audioEngine.sfxSpawn();
  if (!tryAutoFulfillFromBoard(lvl, idx)) { saveGame(); renderAll(); }
}

function getUpgradeCost(type) {
  if (type === 'gen') return Math.round(45 * Math.pow(1.65, state.genLvl - 1));
  if (type === 'price') return Math.round(60 * Math.pow(1.7, state.priceLvl - 1));
  if (type === 'speed') return Math.round(55 * Math.pow(1.65, state.speedLvl - 1));
  if (type === 'drone') return state.droneLvl === 0 ? 150 : Math.round(250 * Math.pow(1.85, state.droneLvl));
  return 999;
}

function buyUpgrade(type) {
  const cost = getUpgradeCost(type);
  if (state.coins < cost) { audioEngine.sfxError(); showToast(t('Недостаточно монет!', 'Not enough coins!')); return; }
  state.coins -= cost;
  if (type === 'gen') { state.genLvl++; state.maxEnergy = Math.min(35, state.maxEnergy + 2); state.energy = state.maxEnergy; }
  if (type === 'price') state.priceLvl++;
  if (type === 'speed') state.speedLvl++;
  if (type === 'drone') state.droneLvl++;
  audioEngine.sfxCoin(); saveGame(); renderAll();
}

function buyNextPvzLevel() {
  const nextTier = PVZ_TIERS[state.pvzLevel + 1];
  if (!nextTier) return;
  if (state.coins < nextTier.costCoins) { audioEngine.sfxError(); showToast(t('Нужно больше монет для переезда!', 'Need more coins to expand!')); return; }
  audioEngine.sfxCoin();
  state.coins -= nextTier.costCoins; state.pvzLevel = nextTier.lvl;
  showToast('🏢 ' + tierName(nextTier) + ' — ' + t('открыты товары до Ур.', 'unlocked up to Lv.') + nextTier.maxItemLvl);
  tryShowInterstitial(); saveGame(); renderAll();
  playPvzStory(state.pvzLevel);
}
function upgradeDreamStage() {
  const story = STORIES[state.storyId];
  if (!story || state.stageIndex >= story.stages.length) return;
  const st = story.stages[state.stageIndex];
  if (state.stars < st.stars) { audioEngine.sfxError(); showToast(t('Не хватает звёзд репутации!', 'Not enough reputation stars!')); return; }
  state.stars -= st.stars; state.stageIndex++;
  audioEngine.sfxCoin();
  showToast('✨ ' + stageTitle(st) + '!');
  if (state.stageIndex % 3 === 0 || state.stageIndex === story.stages.length) tryShowInterstitial();
  saveGame(); renderAll();
}

function checkDailyQuest() {
  if (state.dailyDone >= state.dailyGoal) {
    const bonusCoins = 80 * state.pvzLevel + state.stageIndex * 25;
    state.coins += bonusCoins; state.dailyDone = 0; state.dailyGoal += 2;
    showToast('🎯 ' + t('Смена выполнена! Бонус +', 'Shift done! Bonus +') + bonusCoins + '🪙');
  }
}

let dragIdx = null, ghostEl = null;

function handleCellPointerDown(e, idx) {
  if (!state.cells[idx] || isPaused) return;
  e.preventDefault();
  dragIdx = idx;
  const cellEl = e.currentTarget;
  const rect = cellEl.getBoundingClientRect();
  ghostEl = document.createElement('div');
  ghostEl.className = 'drag-ghost';
  ghostEl.style.width = rect.width + 'px'; ghostEl.style.height = rect.height + 'px';
  ghostEl.innerHTML = cellEl.innerHTML;
  document.body.appendChild(ghostEl);
  moveGhost(e.clientX, e.clientY);
  cellEl.classList.add('dragging-src');

  const onMove = ev => moveGhost(ev.clientX, ev.clientY);
  const onUp = ev => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    if (ghostEl) { ghostEl.remove(); ghostEl = null; }
    document.querySelectorAll('.cell').forEach(c => c.classList.remove('dragging-src', 'drag-over'));
    const target = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.cell');
    const toIdx = target ? Number(target.dataset.idx) : -1;
    if (toIdx >= 0 && toIdx !== dragIdx) dropOnCell(dragIdx, toIdx);
    dragIdx = null;
  };
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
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
  if (!b) { state.cells[to] = a; state.cells[from] = null; audioEngine.sfxClick(); saveGame(); renderAll(); return; }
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
  } else { state.cells[to] = a; state.cells[from] = b; audioEngine.sfxClick(); saveGame(); renderAll(); }
}

function setPaused(val) { isPaused = val; }

function runDroneStep() {
  if (state.droneLvl <= 0) return;
  const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);
  const byLvl = {};
  state.cells.forEach((c, i) => { if (c && c.lvl < maxAllowed) (byLvl[c.lvl] = byLvl[c.lvl] || []).push(i); });
  for (const lvlStr of Object.keys(byLvl).sort((a, b) => Number(b) - Number(a))) {
    if (byLvl[lvlStr].length >= 2) { dropOnCell(byLvl[lvlStr][0], byLvl[lvlStr][1]); return; }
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
      state.energy++; state.lastEnergyTs = Date.now(); renderEnergyOnly();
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
  requestAnimationFrame(gameLoop);
}
function renderEnergyOnly() {
  const fill = document.getElementById('conveyor-fill');
  if (fill) fill.style.width = Math.min(100, (state.energy / state.maxEnergy) * 100) + '%';
  const btnBox = document.getElementById('btn-fast-box');
  if (btnBox) btnBox.textContent = `+1 (${state.energy}/${state.maxEnergy})`;
}

function setText(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }

function renderAll() {
  if (!state.storyId) return;
  if (state.cells.length < 16) state.cells = [...state.cells, ...Array(16 - state.cells.length).fill(null)];
  const story = STORIES[state.storyId] || STORIES.car;
  const tier = PVZ_TIERS[state.pvzLevel] || PVZ_TIERS[1];
  const nextTier = PVZ_TIERS[state.pvzLevel + 1];

  const bgLayer = document.getElementById('bg-layer');
  if (bgLayer) bgLayer.className = 'bg-lvl-' + state.pvzLevel;

  setText('coins-val', state.coins.toLocaleString('ru-RU'));
  setText('pvz-location-name', `${t('ПВЗ УР.', 'HUB LV.')}${state.pvzLevel}: ${tierName(tier).toUpperCase()}`);
  const nextCoins = nextTier ? nextTier.costCoins : tier.costCoins;
  setText('rep-val', `${state.stars} ⭐`);
  const repFill = document.getElementById('rep-fill');
  if (repFill) repFill.style.width = (nextTier ? Math.min(100, (state.coins / nextCoins) * 100) : 100) + '%';

  const btnPvz = document.getElementById('btn-pvz-upgrade');
  if (btnPvz) {
    if (!nextTier) { btnPvz.textContent = '🏢 MAX'; btnPvz.disabled = true; }
    else { btnPvz.textContent = '🏢 ' + nextTier.costCoins + '🪙'; btnPvz.disabled = state.coins < nextTier.costCoins; }
  }

  setText('quest-title', `${t('Контракт', 'Contract')} • ${t('Смена', 'Shift')}`);
  setText('quest-count', `${state.dailyDone} / ${state.dailyGoal}`);
  const qFill = document.getElementById('quest-progress-fill');
  if (qFill) qFill.style.width = Math.min(100, (state.dailyDone / state.dailyGoal) * 100) + '%';
  const btnQuest = document.getElementById('btn-quest-claim');
  if (btnQuest) {
    const bonusCoins = 80 * state.pvzLevel + state.stageIndex * 25;
    btnQuest.textContent = `+${bonusCoins} 💰`;
    btnQuest.disabled = state.dailyDone < state.dailyGoal;
  }

  const done = state.stageIndex >= story.stages.length;
  const curStage = done ? story.stages[story.stages.length - 1] : story.stages[state.stageIndex];
  const dreamPrev = document.getElementById('dream-side-preview');
  if (dreamPrev) dreamPrev.innerHTML = `<img src="${curStage.img}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:10px;" />`;
  setText('dream-title', done ? t('Мечта исполнена!', 'Dream Achieved!') : `${t('Этап', 'Stage')} ${state.stageIndex + 1}/12: ${stageTitle(curStage)}`);
  const btnDream = document.getElementById('btn-dream-action');
  if (btnDream) {
    if (done) { btnDream.textContent = '🏆 MAX'; btnDream.disabled = true; }
    else { btnDream.textContent = `${curStage.stars} ⭐`; btnDream.disabled = state.stars < curStage.stars; }
  }

  renderCustomers();

  const grid = document.getElementById('warehouse-grid');
  if (grid) {
    grid.innerHTML = '';
    for (let i = 0; i < 16; i++) {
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

  const upgShelf = document.getElementById('upgrades-list');
  if (upgShelf) {
    const upgs = [
      { id: 'gen', icon: '📦', name: t('Конвейер', 'Conveyor'), lvl: state.genLvl },
      { id: 'price', icon: '💰', name: t('Наценка', 'Price +'), lvl: state.priceLvl },
      { id: 'speed', icon: '⏱️', name: t('Сервис', 'Patience'), lvl: state.speedLvl },
      { id: 'drone', icon: '🤖', name: t('Авто-дрон', 'Auto-Drone'), lvl: state.droneLvl }
    ];
    upgShelf.innerHTML = upgs.map(u => {
      const cost = getUpgradeCost(u.id);
      const canBuy = state.coins >= cost;
      return `<button id="upg-${u.id}" class="upg-card" ${canBuy ? '' : 'disabled'}>
        <div class="upg-top"><span>${u.icon} <b>${u.name}</b></span><span class="upg-lvl">${t('Ур.', 'Lv.')}${u.lvl}</span></div>
        <div class="upg-cost">${cost.toLocaleString('ru-RU')} 🪙</div>
      </button>`;
    }).join('');
    upgs.forEach(u => bindClick('upg-' + u.id, () => buyUpgrade(u.id)));
  }
}
function renderCustomers() {
  const box = document.getElementById('clients-row');
  if (!box) return;
  box.innerHTML = state.customers.map(c => `
    <div class="customer-card client-card ${c.isVip ? 'vip' : ''}" data-cid="${c.id}">
      ${c.isVip ? '<span class="vip-tag">VIP</span>' : ''}
      <img src="${c.avatar}" class="customer-avatar client-avatar" alt="" />
      <div class="customer-want client-want">${getItemSvgHtml(c.itemLvl, true)}<span>Ур.${c.itemLvl}</span></div>
      <div class="patience-bar"><div class="patience-fill" style="width:${Math.max(0, (c.patience / c.maxPatience) * 100)}%"></div></div>
    </div>`).join('');
}

function updateCustomerBars() {
  state.customers.forEach(c => {
    const fill = document.querySelector(`[data-cid="${c.id}"] .patience-fill`);
    if (fill) fill.style.width = Math.max(0, (c.patience / c.maxPatience) * 100) + '%';
  });
}

let selectedStoryChoice = 'car';

function startStoryGame(storyId = selectedStoryChoice, customNick = null) {
  if (!STORIES[storyId]) storyId = 'car';
  const nickInputEl = document.getElementById('input-nickname');
  const nickErrEl = document.getElementById('nick-error');
  const rawNick = (customNick !== null ? customNick : (nickInputEl?.value || state.playerNick || '')).trim();
  if (rawNick.length > 0 && rawNick.length < 3) {
    if (nickErrEl) nickErrEl.textContent = t('Минимум 3 символа', 'Minimum 3 characters');
    audioEngine.sfxError();
    return;
  }
  if (nickErrEl) nickErrEl.textContent = '';

  const nickToUse = rawNick || (t('Менеджер_', 'Manager_') + Math.floor(1000 + Math.random() * 9000));
  state = {
    storyId, playerNick: nickToUse, stageIndex: 0, coins: 60, stars: 0, pvzLevel: 1,
    cells: [{ lvl: 1 }, { lvl: 1 }, ...Array(14).fill(null)],
    genLvl: 1, priceLvl: 1, speedLvl: 1, energy: 15, maxEnergy: 15, energyRegenMs: 2500, lastEnergyTs: Date.now(),
    droneLvl: 0, droneTimer: 0, dailyGoal: 3, dailyDone: 0, customers: [], orders: [], vipSpawnTimer: 0,
    soundOn: state.soundOn, lastSaveTs: Date.now()
  };
  spawnCustomer(); spawnCustomer(); refillOrders();
  document.getElementById('home-screen')?.classList.remove('open');
  setPaused(false); saveGame(); renderAll();
  showToast('🎯 ' + nickToUse + ' — ' + storyName(STORIES[storyId]));
  playPvzStory(1);
}

function renderStartStories() {
  const map = { 'pick-story-car': 'car', 'pick-story-flat': 'flat', 'pick-story-estate': 'estate' };
  Object.entries(map).forEach(([elId, storyId]) => {
    const card = document.getElementById(elId);
    if (!card) return;
    card.onclick = () => {
      selectedStoryChoice = storyId;
      document.querySelectorAll('.story-card').forEach(c => c.classList.remove('selected-story'));
      card.classList.add('selected-story');
      audioEngine.sfxClick();
    };
  });
}

function openLeaderboardModal() {
  const list = [
    { name: 'Алексей К.', score: 48200 }, { name: 'Марина ПВЗ', score: 31500 },
    { name: state.playerNick || t('Вы', 'You'), score: state.stars * 100 + state.coins, me: true },
    { name: 'Дмитрий В.', score: 4900 }
  ].sort((a, b) => b.score - a.score);
  const lbEl = document.getElementById('leaderboard-list');
  if (lbEl) lbEl.innerHTML = list.map((r, i) => `<div class="lb-row ${r.me ? 'me' : ''}"><span>#${i + 1} ${r.name}</span><span>${r.score.toLocaleString('ru-RU')} ⭐</span></div>`).join('');
  document.getElementById('leaderboard-modal')?.classList.add('open');
}

function toggleGameLang() {
  currentLang = currentLang === 'ru' ? 'en' : 'ru';
  localStorage.setItem('pvz_lang', currentLang);
  const langBtn = document.getElementById('btn-lang-toggle');
  if (langBtn) langBtn.textContent = currentLang.toUpperCase();
  renderAll();
}

bindClick('btn-start-game', () => startStoryGame(selectedStoryChoice));
bindClick('btn-continue-saved', () => { document.getElementById('home-screen')?.classList.remove('open'); setPaused(false); renderAll(); });
bindClick('btn-fast-box', generateBox);
bindClick('btn-hud-plus', () => { state.coins += 1; audioEngine.sfxClick(); saveGame(); renderAll(); });
bindClick('btn-quest-claim', () => { checkDailyQuest(); saveGame(); renderAll(); });
bindClick('btn-pvz-upgrade', buyNextPvzLevel);
bindClick('btn-dream-action', upgradeDreamStage);
bindClick('btn-ad-x2', () => { state.coins += 50; audioEngine.sfxCoin(); showToast('⚡ +50🪙 Бонус!'); saveGame(); renderAll(); });
bindClick('btn-ad-drone', () => { if (state.droneLvl === 0) state.droneLvl = 1; runDroneStep(); audioEngine.sfxCoin(); showToast('🤖 Авто-дрон запущен!'); saveGame(); renderAll(); });
bindClick('btn-hud-gift', () => { setPaused(true); document.getElementById('gift-modal')?.classList.add('open'); });
bindClick('btn-lang-toggle', toggleGameLang);
bindClick('btn-game-settings', () => document.getElementById('settings-modal')?.classList.add('open'));
bindClick('btn-open-settings', () => document.getElementById('settings-modal')?.classList.add('open'));
bindClick('btn-close-settings', () => document.getElementById('settings-modal')?.classList.remove('open'));
bindClick('btn-hud-leaderboard', openLeaderboardModal);
bindClick('btn-open-leaderboard', openLeaderboardModal);
bindClick('btn-close-lb', () => document.getElementById('leaderboard-modal')?.classList.remove('open'));
bindClick('btn-reset-save', () => { localStorage.removeItem(SAVE_KEY); location.reload(); });
bindClick('btn-close-gift', () => { document.getElementById('gift-modal')?.classList.remove('open'); setPaused(false); });
bindClick('btn-claim-gift', () => { state.coins += 100; audioEngine.sfxCoin(); document.getElementById('gift-modal')?.classList.remove('open'); setPaused(false); saveGame(); renderAll(); });

const storyBox = document.querySelector('.story-comic-box');
if (storyBox) storyBox.addEventListener('click', advanceStory);
bindClick('btn-skip-story', e => { e.stopPropagation(); closeStoryModal(); });
window.addEventListener('keydown', e => { if (e.code === 'Space' && activeStory) { e.preventDefault(); advanceStory(); } });

(async function bootstrap() {
  await initYandexSDK();
  renderStartStories();
  const homeScreen = document.getElementById('home-screen');
  const langBtn = document.getElementById('btn-lang-toggle');
  if (langBtn) langBtn.textContent = currentLang.toUpperCase();
  if (loadGame()) {
    const nickInput = document.getElementById('input-nickname');
    if (nickInput && state.playerNick) nickInput.value = state.playerNick;
    const btnContinue = document.getElementById('btn-continue-saved');
    if (btnContinue) btnContinue.style.display = 'block';
    if (!state.customers.length) { spawnCustomer(); spawnCustomer(); }
    if (!state.orders.length) refillOrders();
    renderAll();
  }
  if (homeScreen) homeScreen.classList.add('open');
  requestAnimationFrame(gameLoop);
})();

