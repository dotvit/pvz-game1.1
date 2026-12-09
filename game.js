const SAVE_KEY = 'pvz_story_empire_v1';
let currentLang = localStorage.getItem('pvz_lang') || (navigator.language && navigator.language.startsWith('ru') ? 'ru' : 'en');
function t(ru, en) { return currentLang === 'en' ? en : ru; }

const ITEM_CONFIG = [
  { lvl: 1, name: 'Пакет', nameEn: 'Pouch', basePrice: 8, img: 'item_1.webp' },
  { lvl: 2, name: 'Коробка', nameEn: 'Parcel', basePrice: 20, img: 'item_2.webp' },
  { lvl: 3, name: 'Кружка', nameEn: 'Mug', basePrice: 48, img: 'item_3.webp' },
  { lvl: 4, name: 'Фен', nameEn: 'Dryer', basePrice: 115, img: 'item_4.webp' },
  { lvl: 5, name: 'Чайник', nameEn: 'Kettle', basePrice: 275, img: 'item_5.webp' },
  { lvl: 6, name: 'Наушники', nameEn: 'Headphones', basePrice: 660, img: 'item_6.webp' },
  { lvl: 7, name: 'Пылесос', nameEn: 'Vacuum', basePrice: 1580, img: 'item_7.webp' },
  { lvl: 8, name: 'Монитор', nameEn: 'Monitor', basePrice: 3800, img: 'item_8.webp' },
  { lvl: 9, name: 'Кофемашина', nameEn: 'Espresso', basePrice: 9100, img: 'item_9.webp' },
  { lvl: 10, name: 'Смартфон', nameEn: 'Smartphone', basePrice: 21800, img: 'item_10.webp' },
  { lvl: 11, name: 'Ноутбук', nameEn: 'Laptop', basePrice: 52000, img: 'item_11.webp' },
  { lvl: 12, name: 'Самокат', nameEn: 'E-Scooter', basePrice: 125000, img: 'item_12.webp' },
  { lvl: 13, name: 'Игровой ПК', nameEn: 'Gaming PC', basePrice: 300000, img: 'item_13.webp' },
  { lvl: 14, name: 'Кинотеатр', nameEn: 'Cinema Set', basePrice: 720000, img: 'item_14.webp' }
];

const PVZ_TIERS = [
  { lvl: 1, name: 'ГАРАЖ', nameEn: 'GARAGE', cols: 4, rows: 3, maxItem: 4, reqXp: 90, upgradeCost: 350, bg: 'bg_pvz_1.webp' },
  { lvl: 2, name: 'ПОДВАЛ', nameEn: 'BASEMENT', cols: 5, rows: 3, maxItem: 6, reqXp: 280, upgradeCost: 1800, bg: 'bg_pvz_2.webp' },
  { lvl: 3, name: 'У МЕТРО', nameEn: 'SUBWAY HUB', cols: 5, rows: 4, maxItem: 8, reqXp: 750, upgradeCost: 9500, bg: 'bg_pvz_3.webp' },
  { lvl: 4, name: 'ТОЧКА В ЖК', nameEn: 'CITY POINT', cols: 6, rows: 4, maxItem: 10, reqXp: 1900, upgradeCost: 48000, bg: 'bg_pvz_4.webp' },
  { lvl: 5, name: 'ФЛАГМАН ТЦ', nameEn: 'MALL FLAGSHIP', cols: 6, rows: 5, maxItem: 12, reqXp: 4500, upgradeCost: 220000, bg: 'bg_pvz_5.webp' },
  { lvl: 6, name: 'МЕГА-ХАБ', nameEn: 'MEGA HUB', cols: 7, rows: 5, maxItem: 14, reqXp: 999999, upgradeCost: 0, bg: 'bg_pvz_6.webp' }
];
const PVZ_CUTSCENES = {
  1: {
    img: 'story_pvz_1.webp', fallback: 'bg_pvz_1.webp',
    badgeRu: 'ГЛАВА 1 • ГАРАЖ', badgeEn: 'CHAPTER 1 • GARAGE',
    lines: [
      { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Добро пожаловать в твой первый штаб! Пусть пока это старый гараж, но любая империя начинается с малого.', en: 'Welcome to your first HQ! It may be an old garage, but every empire starts small.' },
      { whoRu: 'Вы', whoEn: 'You', ru: 'Скромновато тут... Одна табуретка да пара полок. Точно получится накопить на мечту?', en: 'Pretty modest... Just one stool and a couple of shelves. Can we really save up for my dream?' },
      { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Не сомневайся! Объединяй одинаковые посылки на складе и выдавай заказы гостям. Первые коробки уже здесь!', en: 'No doubt about it! Merge matching parcels in storage and serve the guests. The first boxes are already here!' }
    ]
  },
  2: {
    img: 'story_pvz_2.webp', fallback: 'bg_pvz_2.webp',
    badgeRu: 'ГЛАВА 2 • ПОДВАЛ', badgeEn: 'CHAPTER 2 • BASEMENT',
    lines: [
      { whoRu: 'Вы', whoEn: 'You', ru: 'Степаныч, в гараже уже яблоку негде упасть! Гости стоят в очереди прямо на улице.', en: 'Gus, there is no room to breathe in the garage! Guests are lining up out on the street.' },
      { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Дело пошло в гору! Вот ключи от просторного цокольного помещения в соседнем доме — аренда уже оформлена.', en: 'Business is booming! Here are the keys to a spacious basement down the street — the lease is all set.' },
      { whoRu: 'Вы', whoEn: 'You', ru: 'Вот это простор! Крепкие стеллажи и тёплый свет — теперь можно принимать крупную технику.', en: 'Now that is spacious! Sturdy shelves and warm lighting — we can finally handle bigger appliances.' },
      { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Точно! Запускай конвейер — с этого момента открыты заказы на электрочайники!', en: 'Spot on! Fire up the conveyor — electric kettle orders are now unlocked!' }
    ]
  },
  3: {
    img: 'story_pvz_3.webp', fallback: 'bg_pvz_3.webp',
    badgeRu: 'ГЛАВА 3 • У МЕТРО', badgeEn: 'CHAPTER 3 • SUBWAY HUB',
    lines: [
      { whoRu: 'VIP-гость', whoEn: 'VIP Guest', ru: 'Безупречный сервис! Но спускаться в цоколь в дизайнерском костюме не слишком удобно.', en: 'Impeccable service! Though climbing down into a basement in a tailored suit is rather tricky.' },
      { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Слышишь? О твоём пункте выдачи уже говорят самые состоятельные люди района!', en: 'Hear that? The wealthiest folks in town are already talking about your pickup point!' },
      { whoRu: 'Вы', whoEn: 'You', ru: 'Выходим на свет! Новый павильон с панорамными окнами прямо у выхода из метро готов к работе.', en: 'Stepping into the light! Our new panoramic pavilion right by the subway entrance is ready.' },
      { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Теперь к нам потянутся VIP-клиенты с щедрыми чаевыми и заказы на мониторы!', en: 'Now VIP clients with generous tips will flood in, along with monitor orders!' }
    ]
  }
};
PVZ_CUTSCENES[4] = {
  img: 'story_pvz_4.webp', fallback: 'bg_pvz_4.webp',
  badgeRu: 'ГЛАВА 4 • ТОЧКА В ЖК', badgeEn: 'CHAPTER 4 • CITY POINT',
  lines: [
    { whoRu: 'Вы', whoEn: 'You', ru: 'Степаныч, через дорогу поставили автоматический постамат конкурентов! Хотят переманить наших гостей.', en: 'Gus, rivals installed an automated parcel locker across the street! They want to steal our guests.' },
    { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Пусть пытаются! Бездушная железка никогда не заменит твою скорость и душевный приём.', en: 'Let them try! A soulless metal box can never beat your speed and warm hospitality.' },
    { whoRu: 'Житель ЖК', whoEn: 'Resident', ru: 'Мы всем домом проголосовали за ваш ПВЗ! Добро пожаловать на первый этаж нашей башни!', en: 'Our entire residential tower voted for you! Welcome to the ground floor of our complex!' },
    { whoRu: 'Вы', whoEn: 'You', ru: 'Открываем дизайнерский филиал в элитном ЖК! Теперь выдаём новенькие смартфоны.', en: 'Opening a designer branch in the luxury complex! Brand-new smartphones are now unlocked.' }
  ]
};
PVZ_CUTSCENES[5] = {
  img: 'story_pvz_5.webp', fallback: 'bg_pvz_5.webp',
  badgeRu: 'ГЛАВА 5 • ФЛАГМАН ТЦ', badgeEn: 'CHAPTER 5 • MALL FLAGSHIP',
  lines: [
    { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Гляди на экран! Про твой пункт выдачи только что показали репортаж в главных новостях города!', en: 'Look at the screen! Your pickup point was just featured on the city’s evening news!' },
    { whoRu: 'Вы', whoEn: 'You', ru: 'Фантастика! Администрация крупнейшего торгового центра отдала нам весь центральный атриум.', en: 'Fantastic! The main shopping mall offered us their entire central atrium.' },
    { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Двухуровневые стеллажи и скоростные ленты — это уже настоящая логистическая империя!', en: 'Two-tier shelves and high-speed belts — this is a true logistics empire!' },
    { whoRu: 'Вы', whoEn: 'You', ru: 'Режем красную ленточку! С этого часа выдаём даже электросамокаты!', en: 'Cut the red ribbon! Starting right now, we even deliver electric scooters!' }
  ]
};
PVZ_CUTSCENES[6] = {
  img: 'story_pvz_6.webp', fallback: 'bg_pvz_6.webp',
  badgeRu: 'ГЛАВА 6 • МЕГА-ХАБ', badgeEn: 'CHAPTER 6 • MEGA HUB',
  lines: [
    { whoRu: 'Вы', whoEn: 'You', ru: 'Невероятный вид... Стеклянный купол, сотни дронов в небе и ни одной задержки!', en: 'What a view... A glass dome, hundreds of drones in the sky, and zero delays!' },
    { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Помнишь, как мы начинали с пары коробок в старом гараже? А теперь перед нами главный Мега-хаб страны!', en: 'Remember starting out with a couple of boxes in that old garage? Now we run the country’s grand Mega Hub!' },
    { whoRu: 'Вы', whoEn: 'You', ru: 'Без твоей поддержки ничего бы не вышло. Теперь любая заветная мечта нам по плечу!', en: 'None of this would have happened without you. Now any dream is within reach!' },
    { whoRu: 'Степаныч', whoEn: 'Old Gus', ru: 'Полный вперёд! Открыты все категории товаров — от игровых ПК до домашних кинотеатров!', en: 'Full speed ahead! All item categories are unlocked — from Gaming PCs to Home Cinemas!' }
  ]
};
const STORIES = {
  car: {
    id: 'car', title: 'Ретро-машина мечты', titleEn: 'Dream Retro Car',
    stages: [
      { cost: 80, label: '1. Выкуп ржавого кузова', labelEn: '1. Rusty Body', bonus: '+8% выручки' },
      { cost: 200, label: '2. Зачистка и грунтовка', labelEn: '2. Sanding & Primer', bonus: '+16% выручки' },
      { cost: 480, label: '3. Покраска в вишнёвый металлик', labelEn: '3. Cherry Paint', bonus: '+24% выручки' },
      { cost: 1100, label: '4. Переборка ретро-двигателя V8', labelEn: '4. V8 Engine Rebuild', bonus: '+32% выручки' },
      { cost: 2500, label: '5. Новая ходовая и тормоза', labelEn: '5. Suspension & Brakes', bonus: '+40% выручки' },
      { cost: 5500, label: '6. Литые диски и вайтволлы', labelEn: '6. Whitewall Tires', bonus: '+50% выручки' },
      { cost: 12000, label: '7. Хромированные бамперы', labelEn: '7. Chrome Bumpers', bonus: '+60% выручки' },
      { cost: 26000, label: '8. Салон из белой кожи', labelEn: '8. White Leather Cabin', bonus: '+72% выручки' },
      { cost: 55000, label: '9. Ретро-приборная панель', labelEn: '9. Classic Dashboard', bonus: '+84% выручки' },
      { cost: 115000, label: '10. Винтажная аудиосистема', labelEn: '10. Vintage Audio', bonus: '+96% выручки' },
      { cost: 240000, label: '11. Складной мягкий верх', labelEn: '11. Convertible Soft Top', bonus: '+110% выручки' },
      { cost: 500000, label: '12. Выезд на набережную!', labelEn: '12. Coastline Cruise!', bonus: '+125% выручки!' }
    ]
  },
  flat: {
    id: 'flat', title: 'Квартира мечты', titleEn: 'Dream Apartment',
    stages: [
      { cost: 100, label: '1. Черновые стены и стяжка', labelEn: '1. Concrete Walls', bonus: '+8% выручки' },
      { cost: 260, label: '2. Панорамные окна в пол', labelEn: '2. Panoramic Windows', bonus: '+16% выручки' },
      { cost: 620, label: '3. Тёплый дубовый паркет', labelEn: '3. Oak Parquet Floor', bonus: '+24% выручки' },
      { cost: 1450, label: '4. Дизайнерское освещение', labelEn: '4. Designer Lighting', bonus: '+32% выручки' },
      { cost: 3300, label: '5. Островная кухня с мрамором', labelEn: '5. Marble Island Kitchen', bonus: '+40% выручки' },
      { cost: 7400, label: '6. Мягкий велюровый диван', labelEn: '6. Velvet Sofa', bonus: '+50% выручки' },
      { cost: 16500, label: '7. Домашний кинотеатр 85"', labelEn: '7. 85" Home Cinema', bonus: '+60% выручки' },
      { cost: 36000, label: '8. Книжные стеллажи и камин', labelEn: '8. Bookshelves & Fireplace', bonus: '+72% выручки' },
      { cost: 78000, label: '9. Спальня с гардеробом', labelEn: '9. Master Bedroom', bonus: '+84% выручки' },
      { cost: 165000, label: '10. Кабинет с видом на город', labelEn: '10. Skyline Home Office', bonus: '+96% выручки' },
      { cost: 350000, label: '11. Лаунж-зона на лоджии', labelEn: '11. Balcony Lounge', bonus: '+110% выручки' },
      { cost: 750000, label: '12. Новоселье на закате!', labelEn: '12. Sunset Housewarming!', bonus: '+125% выручки!' }
    ]
  },
  estate: {
    id: 'estate', title: 'Загородная усадьба', titleEn: 'Country Estate',
    stages: [
      { cost: 120, label: '1. Участок у соснового леса', labelEn: '1. Pine Forest Plot', bonus: '+8% выручки' },
      { cost: 320, label: '2. Капитальный фундамент', labelEn: '2. Stone Foundation', bonus: '+16% выручки' },
      { cost: 780, label: '3. Сруб из золотистого бруса', labelEn: '3. Golden Timber Walls', bonus: '+24% выручки' },
      { cost: 1850, label: '4. Черепичная крыша и дымоход', labelEn: '4. Tiled Roof & Chimney', bonus: '+32% выручки' },
      { cost: 4300, label: '5. Панорамное остекление', labelEn: '5. Panoramic Windows', bonus: '+40% выручки' },
      { cost: 9800, label: '6. Деревянная терраса', labelEn: '6. Wooden Terrace', bonus: '+50% выручки' },
      { cost: 22000, label: '7. Рубленая баня на дровах', labelEn: '7. Wood-Fired Sauna', bonus: '+60% выручки' },
      { cost: 49000, label: '8. Барбекю-зона и беседкa', labelEn: '8. Stone BBQ Gazebo', bonus: '+72% выручки' },
      { cost: 108000, label: '9. Ландшафтный сад', labelEn: '9. Landscaped Garden', bonus: '+84% выручки' },
      { cost: 235000, label: '10. Бассейн во дворе', labelEn: '10. Heated Backyard Pool', bonus: '+96% выручки' },
      { cost: 510000, label: '11. Вечерняя подсветка усадьбы', labelEn: '11. Evening Yard Lights', bonus: '+110% выручки' },
      { cost: 1100000, label: '12. Семейный пикник в усадьбе!', labelEn: '12. Grand Estate Picnic!', bonus: '+125% выручки!' }
    ]
  }
};

const DAILY_REWARDS = [
  { day: 1, coins: 150, boxes: 2, label: '150 💰 + 2 📦' },
  { day: 2, coins: 350, boxes: 3, label: '350 💰 + 3 📦' },
  { day: 3, coins: 750, boxes: 4, label: '750 💰 + 4 📦' },
  { day: 4, coins: 1500, boxes: 5, label: '1.5K 💰 + 5 📦' },
  { day: 5, coins: 3200, boxes: 6, label: '3.2K 💰 + 6 📦' },
  { day: 6, coins: 6500, boxes: 8, label: '6.5K 💰 + 8 📦' },
  { day: 7, coins: 15000, boxes: 12, label: '15K 💰 + 12 📦' }
];
const CLIENT_EMOJIS = ['🧑', '👩', '🧔', '👵', '👨‍💼', '👩‍🎓', '🧑‍🔧', '👮', '👩‍⚕️', '🕵️'];

function makeDefaultNick() {
  const saved = localStorage.getItem('pvz_player_nick');
  if (saved) return saved;
  const gen = 'Manager_' + Math.floor(1000 + Math.random() * 9000);
  localStorage.setItem('pvz_player_nick', gen);
  return gen;
}

function defaultState(storyId = null, nickname = null) {
  return {
    storyId,
    nickname: nickname || makeDefaultNick(),
    playerUid: localStorage.getItem('pvz_uid') || ('guest_' + Date.now() + '_' + Math.floor(Math.random() * 10000)),
    coins: 50,
    pvzLevel: 1,
    pvzXp: 0,
    dreamStage: 0,
    comboCount: 0,
    comboTimer: 0,
    board: Array(12).fill(null),
    clients: [],
    upgrades: { spawnLvl: 1, autoLvl: 0, tipLvl: 0 },
    boosts: { x2Until: 0, droneUntil: 0 },
    spawnTimer: 0,
    clientTimer: 0,
    droneCooldown: 0,
    quest: { num: 1, type: 'serve', targetLvl: 2, count: 4, progress: 0, reward: 60 },
    daily: { day: 1, lastClaimDate: '' },
    stats: { totalCoinsEarned: 50, totalMerges: 0, totalServed: 0, vipServed: 0, adsWatched: 0, itemsSold: {}, playTimeSec: 0 },
    settings: { musicEnabled: true, musicVolume: 0.25, sfxEnabled: true, sfxVolume: 0.6 },
    lastSaveTime: Date.now()
  };
}

let state = defaultState(null);
let isPaused = false, dragSourceIndex = null, lastTick = performance.now(), renderTimer = 0, adCounter = 0;

function getTodayStr() { return new Date().toISOString().slice(0, 10); }

function validateNickname(raw) {
  const clean = (raw || '').trim().replace(/\s+/g, '_');
  if (clean.length < 3 || clean.length > 16) return { ok: false, msg: t('Ник должен быть от 3 до 16 символов!', 'Nickname must be 3-16 characters!') };
  if (!/^[a-zA-Zа-яА-ЯёЁ0-9_-]+$/.test(clean)) return { ok: false, msg: t('Только буквы, цифры, _ и -', 'Letters, numbers, _ and - only') };
  const bad = ['admin', 'moderator', 'fuck', 'shit', 'bitch', 'хуй', 'пизд', 'бля', 'еба', 'сука'];
  if (bad.some(w => clean.toLowerCase().includes(w))) return { ok: false, msg: t('Недопустимый никнейм', 'Invalid nickname') };
  return { ok: true, nick: clean };
}

function saveGame() {
  if (!state.storyId) return;
  state.lastSaveTime = Date.now();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const p = JSON.parse(raw);
    if (!p || !p.storyId) return false;
    state = { ...defaultState(p.storyId, p.nickname), ...p };
    state.upgrades = { spawnLvl: 1, autoLvl: 0, tipLvl: 0, ...(p.upgrades || {}) };
    state.boosts = { x2Until: 0, droneUntil: 0, ...(p.boosts || {}) };
    state.daily = { day: 1, lastClaimDate: '', ...(p.daily || {}) };
    state.stats = { ...defaultState().stats, ...(p.stats || {}), itemsSold: (p.stats && p.stats.itemsSold) || {} };
    state.settings = { ...defaultState().settings, ...(p.settings || {}) };
    const tTier = getPvzTier();
    const total = tTier.cols * tTier.rows;
    if (!Array.isArray(state.board) || state.board.length !== total) {
      const nb = Array(total).fill(null);
      if (Array.isArray(state.board)) state.board.slice(0, total).forEach((v, i) => nb[i] = v);
      state.board = nb;
    }
    return true;
  } catch (e) { return false; }
}
class AudioEngine {
  constructor() { this.ctx = null; this.musicStep = 0; this.musicInterval = null; }
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }
  playTone(freq, dur, type = 'sine', vol = 0.2, slide = null) {
    if (!state.settings.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), g = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, now);
    if (slide) osc.frequency.exponentialRampToValueAtTime(slide, now + dur);
    const v = Math.max(0.001, vol * state.settings.sfxVolume);
    g.gain.setValueAtTime(v, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g); g.connect(this.ctx.destination);
    osc.start(now); osc.stop(now + dur);
  }
  sfxSpawn() { this.playTone(300, 0.08, 'triangle', 0.16, 480); }
  sfxMerge(lvl) {
    const b = 330 + lvl * 35;
    this.playTone(b, 0.12, 'sine', 0.22, b * 1.3);
    setTimeout(() => this.playTone(b * 1.5, 0.15, 'triangle', 0.18), 55);
  }
  sfxServe() {
    this.playTone(620, 0.09, 'sine', 0.22);
    setTimeout(() => this.playTone(880, 0.16, 'sine', 0.22), 70);
  }
  sfxVip() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.playTone(f, 0.16, 'triangle', 0.22), i * 65)); }
  sfxClick() { this.playTone(460, 0.05, 'sine', 0.12); }
  startMusic() {
    if (this.musicInterval) return;
    const notes = [261.6, 329.6, 392.0, 523.3, 392.0, 329.6, 293.7, 349.2, 440.0, 587.3, 440.0, 349.2];
    this.musicInterval = setInterval(() => {
      if (isPaused || !state.storyId || !state.settings.musicEnabled || state.settings.musicVolume <= 0.01) return;
      this.init();
      if (!this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), g = this.ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(notes[this.musicStep % notes.length], now);
      this.musicStep++;
      const v = 0.08 * state.settings.musicVolume;
      g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(v, now + 0.04); g.gain.exponentialRampToValueAtTime(0.0008, now + 0.36);
      osc.connect(g); g.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.38);
    }, 420);
  }
}
const audioEngine = new AudioEngine();
function getItemVisualHtml(lvl) {
  const cfg = ITEM_CONFIG[lvl - 1] || ITEM_CONFIG[0];
  return `<div class="svg-item-wrap"><img src="${cfg.img}" alt="${cfg.name}" draggable="false" /></div>`;
}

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

let ysdk = null, yandexLeaderboards = null, yandexPlayer = null;
if (window.YaGames && typeof window.YaGames.init === 'function') {
  window.YaGames.init().then(_sdk => {
    ysdk = _sdk;
    if (ysdk.features && ysdk.features.LoadingAPI) ysdk.features.LoadingAPI.ready();
    if (ysdk.screen && ysdk.screen.orientation) ysdk.screen.orientation.set('landscape').catch(() => {});
    if (ysdk.getLeaderboards) ysdk.getLeaderboards().then(lb => { yandexLeaderboards = lb; }).catch(() => {});
    if (!localStorage.getItem('pvz_lang') && ysdk.environment && ysdk.environment.i18n) {
      applyLanguage(ysdk.environment.i18n.lang === 'ru' ? 'ru' : 'en');
    }
    if (ysdk.getPlayer) {
      ysdk.getPlayer({ scopes: false }).then(pl => {
        yandexPlayer = pl;
        const uid = pl.getUniqueID();
        if (uid) { state.playerUid = uid; localStorage.setItem('pvz_uid', uid); }
        const yaName = pl.getName();
        if (yaName && yaName.trim()) {
          const cleanYa = yaName.trim().slice(0, 16);
          state.nickname = cleanYa;
          localStorage.setItem('pvz_player_nick', cleanYa);
          const nickIn = document.getElementById('input-nickname');
          if (nickIn && !nickIn.value) nickIn.value = cleanYa;
        }
      }).catch(() => {});
    }
  }).catch(() => {});
}

function submitScoreToLeaderboard() {
  if (!yandexLeaderboards || !state.storyId) return;
  try { yandexLeaderboards.setLeaderboardScore('top_coins', Math.floor(state.stats.totalCoinsEarned)); } catch (e) {}
}
function tryShowInterstitial() {
  adCounter++;
  if (adCounter % 3 !== 0) return;
  if (ysdk && ysdk.adv && typeof ysdk.adv.showFullscreenAdv === 'function') {
    ysdk.adv.showFullscreenAdv({ callbacks: { onOpen: () => setPaused(true), onClose: () => setPaused(false), onError: () => setPaused(false) } });
  }
}

function showRewardedAd(onReward) {
  audioEngine.sfxClick();
  if (ysdk && ysdk.adv && typeof ysdk.adv.showRewardedVideo === 'function') {
    ysdk.adv.showRewardedVideo({
      callbacks: {
        onOpen: () => setPaused(true),
        onRewarded: () => { state.stats.adsWatched++; onReward(); saveGame(); },
        onClose: () => setPaused(false),
        onError: () => setPaused(false)
      }
    });
  } else {
    state.stats.adsWatched++; onReward(); saveGame();
  }
}

function fmt(n) {
  if (n < 1000) return Math.floor(n).toString();
  if (n < 1e6) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  if (n < 1e9) return (n / 1e6).toFixed(2).replace(/\.00$/, '') + 'M';
  return (n / 1e9).toFixed(2) + 'B';
}

function getPvzTier() { return PVZ_TIERS[state.pvzLevel - 1] || PVZ_TIERS[0]; }
function getSpawnInterval() { return Math.max(0.8, 3.0 - state.upgrades.autoLvl * 0.25); }
function getSpawnBoxUpgradeCost() { return Math.floor(50 * Math.pow(2.5, state.upgrades.spawnLvl - 1)); }
function getAutoUpgradeCost() { return Math.floor(75 * Math.pow(2.1, state.upgrades.autoLvl)); }
function getTipUpgradeCost() { return Math.floor(90 * Math.pow(2.2, state.upgrades.tipLvl)); }

function getComboMult() { return 1 + Math.min(1.5, (state.comboCount || 0) * 0.1); }

function getIncomeMultiplier() {
  const dreamMult = 1 + state.dreamStage * 0.08;
  const tipMult = 1 + state.upgrades.tipLvl * 0.12;
  const x2Mult = Date.now() < state.boosts.x2Until ? 2 : 1;
  return dreamMult * tipMult * x2Mult * getComboMult();
}

function getItemReward(lvl, isVip = false) {
  const base = ITEM_CONFIG[lvl - 1].basePrice;
  return Math.round(base * getIncomeMultiplier() * (isVip ? 2.5 : 1));
}

function getOfflineRatePerSec() { return (2 + state.pvzLevel * 3) * getIncomeMultiplier(); }

function showToast(text) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2100);
}

function spawnCoinFloat(x, y, text) {
  const el = document.createElement('div');
  el.className = 'floating-coin'; el.textContent = text;
  el.style.left = x + 'px'; el.style.top = y + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

function animateItemFlight(lvl, fromRect, toRect, onDone) {
  if (!fromRect || !toRect) { if (onDone) onDone(); return; }
  const ghost = document.createElement('div');
  ghost.className = 'flying-item';
  ghost.innerHTML = getItemVisualHtml(lvl);
  ghost.style.left = (fromRect.left + fromRect.width / 2) + 'px';
  ghost.style.top = (fromRect.top + fromRect.height / 2) + 'px';
  document.body.appendChild(ghost);
  requestAnimationFrame(() => {
    ghost.style.left = (toRect.left + toRect.width / 2) + 'px';
    ghost.style.top = (toRect.top + toRect.height / 2) + 'px';
    ghost.style.transform = 'translate(-50%, -50%) scale(0.45)';
    ghost.style.opacity = '0.2';
  });
  setTimeout(() => { ghost.remove(); if (onDone) onDone(); }, 360);
}
function spawnBox(lvlOverride = null) {
  const empty = [];
  state.board.forEach((v, i) => { if (v === null) empty.push(i); });
  if (empty.length === 0) return false;
  const idx = empty[Math.floor(Math.random() * empty.length)];
  const lvl = lvlOverride || Math.min(getPvzTier().maxItem, state.upgrades.spawnLvl);
  state.board[idx] = lvl;
  audioEngine.sfxSpawn();
  renderBoard();
  return true;
}

function spawnClient() {
  if (state.clients.length >= 3) return;
  const tier = getPvzTier();
  let maxPresent = 1;
  state.board.forEach(v => { if (v && v > maxPresent) maxPresent = v; });
  const maxAllowed = Math.min(tier.maxItem, Math.max(2, maxPresent + 1));
  const wantLvl = Math.max(1, Math.min(maxAllowed, Math.floor(Math.random() * maxAllowed) + 1));
  const isVip = state.pvzLevel >= 2 && Math.random() < 0.22;
  const patience = isVip ? 24 : 38;
  state.clients.push({
    id: Date.now() + Math.random(),
    emoji: isVip ? '🤵' : CLIENT_EMOJIS[Math.floor(Math.random() * CLIENT_EMOJIS.length)],
    wantLvl, isVip, patience, maxPatience: patience
  });
  renderClients();
}

function advanceQuest(type, lvl = 1) {
  if (state.quest.type === 'serve' && type === 'serve') {
    state.quest.progress = Math.min(state.quest.count, state.quest.progress + 1);
  } else if (state.quest.type === 'merge' && type === 'merge' && lvl >= state.quest.targetLvl) {
    state.quest.progress = Math.min(state.quest.count, state.quest.progress + 1);
  }
}

function claimQuestReward() {
  if (state.quest.progress < state.quest.count) return;
  const rew = state.quest.reward;
  state.coins += rew; state.stats.totalCoinsEarned += rew;
  audioEngine.sfxServe();
  const tier = getPvzTier();
  const nextNum = (state.quest.num || 1) + 1;
  const isMerge = nextNum % 2 === 0;
  const targetLvl = Math.min(tier.maxItem, Math.max(2, Math.min(tier.maxItem, 1 + Math.floor(nextNum / 2))));
  const count = isMerge ? (targetLvl >= 6 ? 1 : 2) : Math.min(8, 3 + Math.floor(nextNum / 2));
  state.quest = {
    num: nextNum,
    type: isMerge ? 'merge' : 'serve',
    targetLvl,
    count,
    progress: 0,
    reward: Math.round(ITEM_CONFIG[targetLvl - 1].basePrice * 1.6 * getIncomeMultiplier())
  };
  showToast('+' + fmt(rew) + ' 💰');
  saveGame(); renderAll();
}

function handleBoardDrop(fromIdx, toIdx) {
  if (fromIdx === null || fromIdx === toIdx) return;
  const a = state.board[fromIdx], b = state.board[toIdx];
  if (a === null) return;
  const maxLvl = getPvzTier().maxItem;
  if (b === null) {
    state.board[toIdx] = a; state.board[fromIdx] = null;
    audioEngine.sfxClick(); renderBoard();
  } else if (a === b && a < maxLvl) {
    const nextLvl = a + 1;
    state.board[toIdx] = nextLvl; state.board[fromIdx] = null;
    state.stats.totalMerges++;
    state.pvzXp = (state.pvzXp || 0) + nextLvl * 4;
    advanceQuest('merge', nextLvl);
    audioEngine.sfxMerge(nextLvl);
    renderBoard();
    const updated = document.querySelector(`.cell[data-idx="${toIdx}"] .item`);
    if (updated) updated.classList.add('merge-pop');
    renderHud(); renderQuest(); saveGame();
  } else {
    state.board[toIdx] = a; state.board[fromIdx] = b;
    audioEngine.sfxClick(); renderBoard();
  }
}

function runAutoDroneStep() {
  const tier = getPvzTier();
  const map = {};
  state.board.forEach((lvl, idx) => {
    if (lvl !== null && lvl < tier.maxItem) {
      if (!map[lvl]) map[lvl] = [];
      map[lvl].push(idx);
    }
  });
  for (const lvlStr of Object.keys(map)) {
    if (map[lvlStr].length >= 2) {
      handleBoardDrop(map[lvlStr][0], map[lvlStr][1]);
      return true;
    }
  }
  return false;
}
function serveClient(clientIndex, forcedBoardIdx = null) {
  const client = state.clients[clientIndex];
  if (!client) return false;
  const bIdx = forcedBoardIdx !== null ? forcedBoardIdx : state.board.findIndex(v => v === client.wantLvl);
  if (bIdx === -1 || state.board[bIdx] !== client.wantLvl) {
    showToast(t('Нужен товар уровня ', 'Need item level ') + client.wantLvl + '!');
    return false;
  }
  const fromCell = document.querySelector(`.cell[data-idx="${bIdx}"]`);
  const toCard = document.querySelector(`.client-card[data-cidx="${clientIndex}"]`);
  const fromRect = fromCell ? fromCell.getBoundingClientRect() : null;
  const toRect = toCard ? toCard.getBoundingClientRect() : null;

  const reward = getItemReward(client.wantLvl, client.isVip);
  const lvlSold = client.wantLvl;
  state.board[bIdx] = null;
  state.clients.splice(clientIndex, 1);

  state.coins += reward; state.stats.totalCoinsEarned += reward;
  state.stats.totalServed++;
  state.pvzXp = (state.pvzXp || 0) + lvlSold * 10;
  state.comboCount = Math.min(15, (state.comboCount || 0) + 1);
  state.comboTimer = 8;
  advanceQuest('serve', lvlSold);

  if (client.isVip) { state.stats.vipServed++; audioEngine.sfxVip(); } else { audioEngine.sfxServe(); }
  state.stats.itemsSold[lvlSold] = (state.stats.itemsSold[lvlSold] || 0) + 1;

  renderAll(); saveGame(); submitScoreToLeaderboard();
  animateItemFlight(lvlSold, fromRect, toRect, () => {
    if (toRect) spawnCoinFloat(toRect.left + toRect.width / 2, toRect.top + 12, '+' + fmt(reward) + ' 💰');
  });
  return true;
}

function buyNextPvzLevel() {
  const tier = getPvzTier();
  const nextTier = PVZ_TIERS[state.pvzLevel];
  if (!nextTier) return;
  if ((state.pvzXp || 0) < tier.reqXp) { showToast(t('Нужно больше опыта ПВЗ!', 'More Pickup Point XP needed!')); return; }
  if (state.coins < tier.upgradeCost) { showToast(t('Недостаточно монет!', 'Not enough coins!')); return; }

  state.coins -= tier.upgradeCost;
  state.pvzLevel = nextTier.lvl;
  state.pvzXp = 0;
  const newTotal = nextTier.cols * nextTier.rows;
  const newBoard = Array(newTotal).fill(null);
  state.board.forEach((v, i) => { if (i < newTotal) newBoard[i] = v; });
  state.board = newBoard;
  audioEngine.sfxVip();
  saveGame(); renderAll();
  playPvzCutscene(nextTier.lvl, () => tryShowInterstitial());
}

function handleDreamButtonClick() {
  const story = STORIES[state.storyId] || STORIES.car;
  if (state.dreamStage >= story.stages.length) return;
  const step = story.stages[state.dreamStage];
  if (state.coins < step.cost) { openDreamModal(); return; }
  state.coins -= step.cost;
  state.dreamStage++;
  audioEngine.sfxVip();
  showToast('✨ ' + (currentLang === 'en' ? step.labelEn : step.label));
  saveGame(); renderAll();
  if (document.getElementById('dream-modal').classList.contains('open')) openDreamModal();
  tryShowInterstitial();
}
function renderHud() {
  const coinEl = document.getElementById('coins-val');
  if (coinEl) coinEl.textContent = fmt(state.coins);

  const tier = getPvzTier();
  const nextTier = PVZ_TIERS[state.pvzLevel];
  const xpText = document.getElementById('pvz-xp-text');
  const xpFill = document.getElementById('pvz-xp-fill');
  const btnUpg = document.getElementById('btn-upgrade-pvz');

  if (xpText) {
    const tName = currentLang === 'en' ? tier.nameEn : tier.name;
    xpText.textContent = nextTier
      ? `${t('ПВЗ УР.', 'HUB LV.')}${tier.lvl}: ${tName} (${t('ДО УР.', 'TO LV.')}${nextTier.lvl}) ${state.pvzXp}/${tier.reqXp} ⭐`
      : `${t('ПВЗ УР.', 'HUB LV.')}${tier.lvl}: ${tName} MAX ⭐`;
  }
  if (xpFill) {
    const pct = nextTier ? Math.min(100, ((state.pvzXp || 0) / tier.reqXp) * 100) : 100;
    xpFill.style.width = pct + '%';
  }
  if (btnUpg) {
    if (!nextTier) {
      btnUpg.textContent = 'MAX';
      btnUpg.disabled = true;
    } else {
      btnUpg.textContent = `${t('Ур.', 'Lv.')}${nextTier.lvl}: ${fmt(tier.upgradeCost)} 💰`;
      btnUpg.disabled = (state.pvzXp || 0) < tier.reqXp || state.coins < tier.upgradeCost;
    }
  }

  const giftBtn = document.getElementById('btn-daily-gift');
  if (giftBtn) giftBtn.classList.toggle('gift-ready', state.daily.lastClaimDate !== getTodayStr());
}

function renderQuest() {
  const cfg = ITEM_CONFIG[(state.quest.targetLvl || 2) - 1] || ITEM_CONFIG[0];
  const itemName = currentLang === 'en' ? cfg.nameEn : cfg.name;
  const qText = document.getElementById('quest-text');
  if (qText) {
    if (state.quest.type === 'merge') {
      qText.textContent = currentLang === 'en'
        ? `Contract #${state.quest.num || 1}: Merge ${itemName} Lv.${cfg.lvl}`
        : `Контракт #${state.quest.num || 1}: Собрать ${itemName} ур.${cfg.lvl}`;
    } else {
      qText.textContent = currentLang === 'en'
        ? `Contract #${state.quest.num || 1}: Serve any orders: ${state.quest.count}`
        : `Контракт #${state.quest.num || 1}: Выдать любых заказов: ${state.quest.count}`;
    }
  }
  const qCnt = document.getElementById('quest-count');
  if (qCnt) qCnt.textContent = `${state.quest.progress} / ${state.quest.count}`;

  const qFill = document.getElementById('quest-fill');
  if (qFill) qFill.style.width = Math.min(100, (state.quest.progress / state.quest.count) * 100) + '%';

  const btn = document.getElementById('btn-quest-claim');
  if (btn) {
    const ready = state.quest.progress >= state.quest.count;
    btn.disabled = !ready;
    btn.textContent = '+' + fmt(state.quest.reward) + ' 💰';
  }
}

function renderClients() {
  const list = document.getElementById('clients-bar');
  if (!list) return;
  list.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const c = state.clients[i];
    const card = document.createElement('div');
    if (!c) {
      card.className = 'client-card empty-slot';
      card.textContent = t('Ожидание...', 'Waiting...');
      list.appendChild(card);
      continue;
    }
    const ready = state.board.includes(c.wantLvl);
    const rew = getItemReward(c.wantLvl, c.isVip);
    const pct = Math.max(0, Math.min(100, (c.patience / c.maxPatience) * 100));
    card.className = 'client-card' + (ready ? ' ready-order' : '') + (c.isVip ? ' vip-order' : '');
    card.dataset.cidx = i;
    card.innerHTML = `
      <div class="client-avatar-center">${c.emoji}</div>
      <div class="client-reward-corner">+${fmt(rew)} 💰</div>
      <div class="client-want-corner">${getItemVisualHtml(c.wantLvl)}</div>
      <div class="patience-bar"><div class="patience-fill" style="width:${pct}%"></div></div>
    `;
    card.onclick = () => serveClient(i);
    list.appendChild(card);
  }
}
function renderBoard() {
  const tier = getPvzTier();
  const grid = document.getElementById('grid');
  if (!grid) return;
  grid.style.gridTemplateColumns = `repeat(${tier.cols}, minmax(0, 1fr))`;
  grid.style.gridTemplateRows = `repeat(${tier.rows}, minmax(0, 1fr))`;
  grid.innerHTML = '';

  const stage = document.getElementById('app');
  if (stage) {
    stage.style.backgroundImage = `linear-gradient(rgba(22,12,5,0.32), rgba(22,12,5,0.45)), url('${tier.bg}')`;
    stage.style.backgroundSize = 'cover';
    stage.style.backgroundPosition = 'center';
  }

  state.board.forEach((lvl, idx) => {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.idx = idx;
    if (lvl !== null) {
      const item = document.createElement('div');
      item.className = 'item' + (lvl === tier.maxItem ? ' max-lvl-item' : '');
      item.innerHTML = `${getItemVisualHtml(lvl)}<span class="item-lvl-pill">${t('ур.', 'Lv.')}${lvl}</span>`;
      item.onpointerdown = e => startDragItem(e, idx, lvl);
      item.ondblclick = () => {
        const cIdx = state.clients.findIndex(c => c.wantLvl === lvl);
        if (cIdx !== -1) serveClient(cIdx, idx);
      };
      cell.appendChild(item);
    }
    grid.appendChild(cell);
  });
}

function startDragItem(e, idx, lvl) {
  if (isPaused) return;
  e.preventDefault();
  dragSourceIndex = idx;
  const ghost = document.getElementById('drag-ghost');
  if (ghost) {
    ghost.innerHTML = getItemVisualHtml(lvl);
    ghost.style.display = 'flex';
    ghost.style.left = e.clientX + 'px';
    ghost.style.top = e.clientY + 'px';
  }
  const srcCell = document.querySelector(`.cell[data-idx="${idx}"]`);
  if (srcCell) srcCell.classList.add('drag-source');

  const onMove = ev => {
    if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; }
    document.querySelectorAll('.cell.drag-over').forEach(el => el.classList.remove('drag-over'));
    const under = document.elementFromPoint(ev.clientX, ev.clientY);
    const cellEl = under ? under.closest('.cell') : null;
    if (cellEl && Number(cellEl.dataset.idx) !== dragSourceIndex) cellEl.classList.add('drag-over');
  };

  const onUp = ev => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    if (ghost) ghost.style.display = 'none';
    document.querySelectorAll('.cell').forEach(el => el.classList.remove('drag-source', 'drag-over'));

    const under = document.elementFromPoint(ev.clientX, ev.clientY);
    const clientEl = under ? under.closest('.client-card') : null;
    if (clientEl && clientEl.dataset.cidx !== undefined) {
      serveClient(Number(clientEl.dataset.cidx), dragSourceIndex);
      dragSourceIndex = null;
      return;
    }
    const cellEl = under ? under.closest('.cell') : null;
    if (cellEl && cellEl.dataset.idx !== undefined) {
      handleBoardDrop(dragSourceIndex, Number(cellEl.dataset.idx));
    }
    dragSourceIndex = null;
  };

  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
}
function renderRightPanelAndShelf() {
  const tier = getPvzTier();

  const genLvlEl = document.getElementById('gen-lvl');
  if (genLvlEl) genLvlEl.textContent = `${t('Ур.', 'Lv.')}${state.upgrades.spawnLvl} • ${getSpawnInterval().toFixed(1)}s`;

  const comboEl = document.getElementById('combo-badge');
  if (comboEl) comboEl.textContent = `🔥 x${getComboMult().toFixed(1)}`;

  const now = Date.now();
  const x2Left = Math.max(0, Math.ceil((state.boosts.x2Until - now) / 1000));
  const droneLeft = Math.max(0, Math.ceil((state.boosts.droneUntil - now) / 1000));
  const x2El = document.getElementById('x2-sub');
  const droneEl = document.getElementById('drone-sub');
  if (x2El) x2El.textContent = x2Left > 0 ? `(${x2Left}s)` : '(60с)';
  if (droneEl) droneEl.textContent = droneLeft > 0 ? `(${droneLeft}s)` : '(30с)';

  const story = STORIES[state.storyId] || STORIES.car;
  const dreamTitleEl = document.getElementById('dream-mini-title');
  if (dreamTitleEl) dreamTitleEl.textContent = `${currentLang === 'en' ? story.titleEn : story.title} (${state.dreamStage}/${story.stages.length})`;

  const dreamVisualMini = document.getElementById('dream-mini-visual');
  if (dreamVisualMini) {
    const previewSrc = state.dreamStage === 0 ? `${story.id}_base.webp` : `${story.id}_${state.dreamStage}.webp`;
    dreamVisualMini.innerHTML = `<img src="${previewSrc}" alt="" onerror="this.src='dream_${story.id}_final.webp'" />`;
  }

  const dreamBtn = document.getElementById('btn-dream-mini');
  if (dreamBtn) {
    if (state.dreamStage >= story.stages.length) {
      dreamBtn.textContent = t('Готово! 🎉', 'Done! 🎉');
      dreamBtn.classList.add('ready-dream');
    } else {
      const step = story.stages[state.dreamStage];
      const canBuy = state.coins >= step.cost;
      dreamBtn.textContent = fmt(step.cost) + ' 💰';
      dreamBtn.classList.toggle('ready-dream', canBuy);
    }
  }

  const spCost = getSpawnBoxUpgradeCost();
  const spMax = state.upgrades.spawnLvl >= tier.maxItem;
  const spSub = document.getElementById('upg-spawn-sub');
  const btnSp = document.getElementById('btn-upg-spawn');
  if (spSub) spSub.textContent = t('Ур. ', 'Lv. ') + state.upgrades.spawnLvl;
  if (btnSp) { btnSp.textContent = spMax ? 'MAX' : fmt(spCost) + ' 💰'; btnSp.disabled = spMax || state.coins < spCost; }

  const auCost = getAutoUpgradeCost();
  const auMax = state.upgrades.autoLvl >= 8;
  const auSub = document.getElementById('upg-auto-sub');
  const btnAu = document.getElementById('btn-upg-auto');
  if (auSub) auSub.textContent = getSpawnInterval().toFixed(1) + 's';
  if (btnAu) { btnAu.textContent = auMax ? 'MAX' : fmt(auCost) + ' 💰'; btnAu.disabled = auMax || state.coins < auCost; }

  const tipCost = getTipUpgradeCost();
  const tipSub = document.getElementById('upg-tip-sub');
  const btnTip = document.getElementById('btn-upg-tip');
  if (tipSub) tipSub.textContent = '+' + (state.upgrades.tipLvl * 12) + '%';
  if (btnTip) { btnTip.textContent = fmt(tipCost) + ' 💰'; btnTip.disabled = state.coins < tipCost; }
}

function renderAll() {
  if (!state.storyId) return;
  renderHud();
  renderQuest();
  renderClients();
  renderBoard();
  renderRightPanelAndShelf();
}
function openDreamModal() {
  setPaused(true);
  const story = STORIES[state.storyId] || STORIES.car;
  const titleEl = document.getElementById('dream-modal-title');
  if (titleEl) titleEl.textContent = `${currentLang === 'en' ? story.titleEn : story.title} (${state.dreamStage}/${story.stages.length})`;
  const coinsEl = document.getElementById('dream-modal-coins');
  if (coinsEl) coinsEl.textContent = fmt(state.coins);
  const visBox = document.getElementById('dream-visual-box');
  if (visBox) visBox.innerHTML = getDreamVisualSvg(story.id, state.dreamStage);

  const btn = document.getElementById('btn-dream-buy');
  if (state.dreamStage >= story.stages.length) {
    document.getElementById('dream-stage-badge').textContent = t('МЕЧТА ИСПОЛНЕНА!', 'DREAM COMPLETED!');
    document.getElementById('dream-stage-label').textContent = currentLang === 'en' ? story.stages[story.stages.length - 1].labelEn : story.stages[story.stages.length - 1].label;
    document.getElementById('dream-stage-bonus').textContent = t('Бонус выручки: +125%', 'Income bonus: +125%');
    if (btn) { btn.textContent = '🎉 MAX'; btn.disabled = true; }
  } else {
    const step = story.stages[state.dreamStage];
    document.getElementById('dream-stage-badge').textContent = `${t('ЭТАП', 'STAGE')} ${state.dreamStage + 1} ${t('ИЗ', 'OF')} ${story.stages.length}`;
    document.getElementById('dream-stage-label').textContent = currentLang === 'en' ? step.labelEn : step.label;
    document.getElementById('dream-stage-bonus').textContent = `${t('Бонус выручки:', 'Income bonus:')} ${step.bonus}`;
    if (btn) { btn.textContent = `${t('Заказать', 'Build')} ${fmt(step.cost)} 💰`; btn.disabled = state.coins < step.cost; }
  }
  document.getElementById('dream-modal').classList.add('open');
}

function openSettingsModal(fromGame = true) {
  setPaused(true);
  document.getElementById('chk-music').checked = state.settings.musicEnabled;
  document.getElementById('rng-music').value = state.settings.musicVolume;
  document.getElementById('chk-sfx').checked = state.settings.sfxEnabled;
  document.getElementById('rng-sfx').value = state.settings.sfxVolume;

  const statsBox = document.getElementById('settings-stats-box');
  const itemsGrid = document.getElementById('settings-items-stats');
  const btnNew = document.getElementById('btn-new-game');
  const btnRes = document.getElementById('btn-resume-settings');
  if (btnNew) btnNew.style.display = fromGame ? 'block' : 'none';
  if (btnRes) btnRes.textContent = fromGame ? t('▶ Продолжить смену', '▶ Resume Shift') : t('Готово', 'Done');

  if (statsBox) {
    const mins = Math.floor((state.stats.playTimeSec || 0) / 60);
    statsBox.innerHTML = `
      <div class="stat-card-mini"><span>${t('Заработано', 'Earned')}</span><strong>${fmt(state.stats.totalCoinsEarned)} 💰</strong></div>
      <div class="stat-card-mini"><span>${t('Объединений', 'Merges')}</span><strong>${state.stats.totalMerges}</strong></div>
      <div class="stat-card-mini"><span>${t('Выдано заказов', 'Served')}</span><strong>${state.stats.totalServed}</strong></div>
      <div class="stat-card-mini"><span>${t('VIP-гостей', 'VIP Served')}</span><strong>${state.stats.vipServed}</strong></div>
      <div class="stat-card-mini"><span>${t('Время в смене', 'Play Time')}</span><strong>${mins} ${t('мин', 'm')}</strong></div>
      <div class="stat-card-mini"><span>${t('Игрок', 'Player')}</span><strong>${state.nickname}</strong></div>
    `;
  }
  if (itemsGrid) {
    itemsGrid.innerHTML = ITEM_CONFIG.map(cfg => {
      const cnt = state.stats.itemsSold[cfg.lvl] || 0;
      return `<div class="stat-item-tile"><div class="svg-item-wrap" style="width:32px;height:32px;"><img src="${cfg.img}" alt="" /></div><span class="stat-item-tile-name">${currentLang === 'en' ? cfg.nameEn : cfg.name}</span><span class="stat-item-tile-val">${cnt}</span></div>`;
    }).join('');
  }
  document.getElementById('settings-modal').classList.add('open');
}

function closeSettingsModal() {
  document.getElementById('settings-modal').classList.remove('open');
  if (!document.getElementById('home-screen').classList.contains('open') && state.storyId) setPaused(false);
}
function openGiftModal() {
  setPaused(true);
  const grid = document.getElementById('gift-grid');
  const today = getTodayStr();
  const canClaim = state.daily.lastClaimDate !== today;
  const curDay = state.daily.day || 1;
  if (grid) {
    grid.innerHTML = DAILY_REWARDS.map(r => {
      const isCurrent = r.day === curDay && canClaim;
      const isDone = r.day < curDay || (r.day === curDay && !canClaim);
      return `<div class="stat-card-mini" style="border-color:${isCurrent ? '#16a34a' : '#b47b44'};background:${isCurrent ? '#dcfce7' : '#f2e3c6'};opacity:${isDone ? 0.65 : 1};">
        <span>${t('День', 'Day')} ${r.day}</span><strong>${r.label}</strong>
      </div>`;
    }).join('');
  }

  const btn = document.getElementById('btn-claim-daily');
  if (btn) {
    btn.disabled = !canClaim;
    btn.textContent = canClaim ? t('🎁 Забрать подарок!', '🎁 Claim Reward!') : t('✅ Награда получена сегодня', '✅ Claimed Today');
    btn.onclick = () => {
      if (state.daily.lastClaimDate === getTodayStr()) return;
      const rw = DAILY_REWARDS[curDay - 1] || DAILY_REWARDS[0];
      state.coins += rw.coins; state.stats.totalCoinsEarned += rw.coins;
      for (let i = 0; i < rw.boxes; i++) spawnBox();
      state.daily.lastClaimDate = getTodayStr();
      state.daily.day = curDay >= 7 ? 1 : curDay + 1;
      audioEngine.sfxVip();
      showToast(`+${fmt(rw.coins)} 💰 & +${rw.boxes} 📦`);
      saveGame(); renderAll(); openGiftModal();
    };
  }
  document.getElementById('gift-modal').classList.add('open');
}

function openLeaderboardModal() {
  setPaused(true);
  const list = document.getElementById('leaderboard-table');
  const myScore = Math.floor(state.stats.totalCoinsEarned || 0);
  const myUid = state.playerUid || 'me';

  const renderRows = rows => {
    if (!list) return;
    list.innerHTML = rows.map((row, idx) => `
      <div class="stat-item-row" style="${row.isMe ? 'border:2px solid #16a34a;background:#dcfce7;' : ''}">
        <span>#${row.rank || (idx + 1)} ${row.name}</span>
        <span style="color:#15803d;">${fmt(row.score)} 💰</span>
      </div>
    `).join('');
  };

  const fallbackRows = [
    { uid: 'b1', name: 'Logist_Pro', score: 1850000 },
    { uid: 'b2', name: 'Stepanych_Boss', score: 920000 },
    { uid: 'b3', name: 'MegaHub_King', score: 410000 },
    { uid: 'b4', name: 'ParcelQueen', score: 145000 },
    { uid: 'b5', name: 'FastBox_99', score: 38000 },
    { uid: myUid, name: state.nickname || makeDefaultNick(), score: myScore, isMe: true }
  ].sort((a, b) => b.score - a.score);

  renderRows(fallbackRows);
  document.getElementById('leaderboard-modal').classList.add('open');

  if (yandexLeaderboards && typeof yandexLeaderboards.getLeaderboardEntries === 'function') {
    yandexLeaderboards.getLeaderboardEntries('top_coins', { quantityTop: 10, includeUser: true }).then(res => {
      if (res && Array.isArray(res.entries) && res.entries.length > 0) {
        const yaRows = res.entries.map(e => ({
          uid: e.player.uniqueID,
          rank: e.rank,
          name: e.player.publicName || ('Manager_' + e.player.uniqueID.slice(0, 4)),
          score: e.score,
          isMe: e.player.uniqueID === myUid
        }));
        renderRows(yaRows);
      }
    }).catch(() => {});
  }
}

function collectOfflineEarnings() {
  const elapsedSec = Math.min(4 * 3600, Math.floor((Date.now() - (state.lastSaveTime || Date.now())) / 1000));
  if (elapsedSec < 45) return;
  const earned = Math.round(elapsedSec * getOfflineRatePerSec());
  if (earned <= 0) return;
  state.coins += earned; state.stats.totalCoinsEarned += earned;
  showToast(t('Пока вас не было: +', 'Offline income: +') + fmt(earned) + ' 💰');
  saveGame(); renderHud();
}
let activeCutscene = null;

function advanceCutsceneByClick() {
  if (!activeCutscene) return;
  audioEngine.sfxClick();
  if (activeCutscene.stepIdx < activeCutscene.scene.lines.length - 1) {
    activeCutscene.stepIdx++;
    renderCutsceneStep();
  } else {
    finishCutscene();
  }
}

function renderCutsceneStep() {
  if (!activeCutscene) return;
  const { scene, stepIdx } = activeCutscene;
  const line = scene.lines[stepIdx];
  const isLast = stepIdx >= scene.lines.length - 1;
  const imgEl = document.getElementById('cutscene-img');
  if (imgEl) {
    const stepImg = 'story_pvz_' + activeCutscene.pvzLvl + '_' + (stepIdx + 1) + '.webp';
    imgEl.onerror = () => { imgEl.onerror = () => { imgEl.src = scene.fallback; }; imgEl.src = scene.img; };
    imgEl.src = stepImg;
  }
  document.getElementById('cutscene-stage-badge').textContent = currentLang === 'en' ? scene.badgeEn : scene.badgeRu;
  document.getElementById('cutscene-speaker').textContent = currentLang === 'en' ? line.whoEn : line.whoRu;
  const textEl = document.getElementById('cutscene-text');
  textEl.textContent = currentLang === 'en' ? line.en : line.ru;
  textEl.classList.remove('line-anim'); void textEl.offsetWidth; textEl.classList.add('line-anim');
  document.getElementById('cutscene-dots').textContent = (stepIdx + 1) + ' / ' + scene.lines.length;
  document.getElementById('btn-cutscene-skip').textContent = t('Пропустить ⏭', 'Skip ⏭');
  document.getElementById('btn-cutscene-next').textContent = isLast ? t('В работу! 🚀', 'Let’s Go! 🚀') : t('Кликните, чтобы продолжить ▶', 'Click to continue ▶');
}

function finishCutscene() {
  const cb = activeCutscene ? activeCutscene.onDone : null;
  activeCutscene = null;
  document.getElementById('cutscene-modal').classList.remove('open');
  setPaused(false);
  if (typeof cb === 'function') cb();
}

function playPvzCutscene(pvzLvl, onDone = null) {
  const scene = PVZ_CUTSCENES[pvzLvl];
  if (!scene) { if (onDone) onDone(); return; }
  setPaused(true);
  activeCutscene = { pvzLvl, scene, stepIdx: 0, onDone };
  audioEngine.sfxVip();
  renderCutsceneStep();
  document.getElementById('cutscene-modal').classList.add('open');
}

function setPaused(val) {
  isPaused = val;
  if (!val) lastTick = performance.now();
}

function bindClick(id, fn) {
  const el = document.getElementById(id);
  if (el) el.onclick = fn;
}

function gameLoop(now) {
  const dt = Math.min(0.25, (now - lastTick) / 1000);
  lastTick = now;

  if (!isPaused && state.storyId) {
    state.stats.playTimeSec = (state.stats.playTimeSec || 0) + dt;
    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) state.comboCount = 0;
    }
    state.spawnTimer += dt;
    const interval = getSpawnInterval();
    const bar = document.getElementById('spawn-progress');
    if (bar) bar.style.width = Math.min(100, (state.spawnTimer / interval) * 100) + '%';
    if (state.spawnTimer >= interval) { state.spawnTimer = 0; spawnBox(); }

    state.clientTimer += dt;
    if (state.clients.length < 3 && state.clientTimer >= 3.2) { state.clientTimer = 0; spawnClient(); }

    let clientsChanged = false;
    for (let i = state.clients.length - 1; i >= 0; i--) {
      state.clients[i].patience -= dt;
      if (state.clients[i].patience <= 0) { state.clients.splice(i, 1); clientsChanged = true; }
    }
    if (Date.now() < state.boosts.droneUntil) {
      state.droneCooldown -= dt;
      if (state.droneCooldown <= 0) { state.droneCooldown = 0.85; runAutoDroneStep(); }
    }
    renderTimer += dt;
    if (clientsChanged || renderTimer >= 0.4) {
      renderTimer = 0; renderClients(); renderRightPanelAndShelf(); renderHud();
    }
  }
  requestAnimationFrame(gameLoop);
}
let selectedStoryOnHome = 'car';

function applyLanguage(lang) {
  currentLang = lang; localStorage.setItem('pvz_lang', lang);
  const isEn = lang === 'en';
  const btnRu = document.getElementById('btn-lang-ru');
  const btnEn = document.getElementById('btn-lang-en');
  if (btnRu) btnRu.classList.toggle('active', !isEn);
  if (btnEn) btnEn.classList.toggle('active', isEn);

  const setText = (sel, ru, en) => { const el = document.querySelector(sel); if (el) el.textContent = isEn ? en : ru; };
  setText('#home-badge', 'СИМУЛЯТОР ПВЗ', 'PICKUP POINT TYCOON');
  setText('#home-title', 'От гаража до мечты!', 'From a Garage to Your Dream!');
  setText('#home-subtitle', 'Наставник Степаныч помог открыть твой первый пункт выдачи заказов. Объединяй посылки, расти от гаража до Мега-хаба и накопи на главную цель своей жизни!', 'Mentor Old Gus helped you open your very first pickup point. Merge parcels, grow from a humble garage into a Mega Hub, and save up for your ultimate life goal!');
  setText('#choose-dream-label', '👇 Выбери мечту, ради которой откроешь ПВЗ:', '👇 Choose the dream you will build your Pickup Point for:');
  setText('#pick-story-car strong', 'Ретро-машина мечты', 'Dream Retro Car');
  setText('#pick-story-car span', 'Восстанови классический кабриолет по запчастям и выкати его на набережную', 'Restore a classic convertible part by part and park it by the sunny coast');
  setText('#pick-story-flat strong', 'Квартира мечты', 'Dream Apartment');
  setText('#pick-story-flat span', 'Накопи на просторную студию с панорамными окнами и сделай дизайнерский ремонт', 'Save for a bright panoramic studio and complete a designer renovation');
  setText('#pick-story-estate strong', 'Загородная усадьба', 'Country Estate');
  setText('#pick-story-estate span', 'Купи участок у соснового леса, построй тёплый сруб, террасу и баню', 'Buy pine forest land and build a timber house, terrace, and sauna');
  setText('#btn-start-game', '🚀 Открыть ПВЗ и начать путь', '🚀 Open Pickup Point & Start');
  setText('#btn-continue-saved', '▶ Продолжить текущую смену', '▶ Continue Current Shift');

  setText('#btn-fast-box', '+1 Коробка', '+1 Box');
  setText('#gen-title-label', 'Коробка', 'Box');
  setText('#boosts-header-label', 'Бусты', 'Boosts');
  setText('#btn-close-dream', '← Назад к игре', '← Back to Game');
  setText('#btn-resume-settings', '▶ Продолжить смену', '▶ Resume Shift');
  setText('#btn-new-game', '🏠 На главную / Сменить мечту', '🏠 Home / Change Dream');
  setText('#stats-items-heading', 'ВЫДАНО ПО ТОВАРАМ', 'ITEMS DELIVERED');
  setText('#pause-hint-text', 'Игра на паузе. Таймеры остановлены, прогресс сохранён.', 'Game is paused. Timers are stopped, progress saved.');
  setText('#leaderboard-modal h2', '🏆 Рейтинг миллионеров', '🏆 Top Earners');
  setText('#leaderboard-modal p', 'Топ игроков по общей сумме заработанных монет', 'Top players by total coins earned');

  const settingLabels = document.querySelectorAll('#settings-modal .setting-row label');
  if (settingLabels[0] && settingLabels[0].lastChild) settingLabels[0].lastChild.textContent = isEn ? ' 🎵 Background Music' : ' 🎵 Фоновая музыка';
  if (settingLabels[1] && settingLabels[1].lastChild) settingLabels[1].lastChild.textContent = isEn ? ' 🔊 Sound Effects' : ' 🔊 Звуковые эффекты';

  const nickIn = document.getElementById('input-nickname');
  if (nickIn) nickIn.placeholder = isEn ? 'Enter your nickname (3-16 chars)' : 'Введи свой никнейм (3-16 симв.)';
  if (activeCutscene) renderCutsceneStep();
  if (state && state.storyId) renderAll();
}

function openHomeScreen(allowContinue = false) {
  setPaused(true);
  const home = document.getElementById('home-screen');
  const nickInput = document.getElementById('input-nickname');
  const btnCont = document.getElementById('btn-continue-saved');
  if (nickInput && state.nickname) nickInput.value = state.nickname;
  if (btnCont) btnCont.style.display = allowContinue ? 'block' : 'none';
  if (home) home.classList.add('open');
}

function startStoryGame(storyId, customNick = null) {
  const savedSettings = { ...state.settings };
  const nickToUse = customNick || state.nickname || makeDefaultNick();
  localStorage.removeItem(SAVE_KEY);
  state = defaultState(storyId, nickToUse);
  state.settings = savedSettings;
  spawnBox();
  spawnBox();
  spawnClient();
  const home = document.getElementById('home-screen');
  if (home) home.classList.remove('open');
  audioEngine.init();
  audioEngine.startMusic();
  setPaused(false);
  saveGame();
  renderAll();
  playPvzCutscene(1);
}
['car', 'flat', 'estate'].forEach(id => {
  bindClick('pick-story-' + id, () => {
    selectedStoryOnHome = id;
    document.querySelectorAll('.story-card').forEach(c => c.classList.remove('selected-story'));
    const card = document.getElementById('pick-story-' + id);
    if (card) card.classList.add('selected-story');
  });
});

bindClick('btn-lang-ru', () => applyLanguage('ru'));
bindClick('btn-lang-en', () => applyLanguage('en'));

bindClick('btn-start-game', () => {
  const nickInput = document.getElementById('input-nickname');
  const rawVal = nickInput ? nickInput.value : '';
  const res = rawVal.trim() ? validateNickname(rawVal) : { ok: true, nick: makeDefaultNick() };
  const errEl = document.getElementById('nick-error');
  if (!res.ok) {
    if (errEl) { errEl.textContent = res.msg; errEl.style.display = 'block'; }
    return;
  }
  if (errEl) errEl.style.display = 'none';
  localStorage.setItem('pvz_player_nick', res.nick);
  startStoryGame(selectedStoryOnHome, res.nick);
});

bindClick('btn-continue-saved', () => {
  const home = document.getElementById('home-screen');
  if (home) home.classList.remove('open');
  if (!state.board.some(v => v !== null)) { spawnBox(); spawnBox(); }
  if (state.clients.length === 0) spawnClient();
  audioEngine.init();
  audioEngine.startMusic();
  setPaused(false);
  collectOfflineEarnings();
  renderAll();
});

bindClick('cutscene-modal', e => {
  if (e.target && e.target.id === 'btn-cutscene-skip') { finishCutscene(); return; }
  advanceCutsceneByClick();
});

bindClick('btn-open-settings', () => openSettingsModal(false));
bindClick('btn-settings', () => openSettingsModal(true));
bindClick('btn-close-settings', closeSettingsModal);
bindClick('btn-resume-settings', closeSettingsModal);

const chkMusic = document.getElementById('chk-music');
if (chkMusic) chkMusic.onchange = e => { state.settings.musicEnabled = e.target.checked; saveGame(); };
const rngMusic = document.getElementById('rng-music');
if (rngMusic) rngMusic.oninput = e => { state.settings.musicVolume = Number(e.target.value); saveGame(); };
const chkSfx = document.getElementById('chk-sfx');
if (chkSfx) chkSfx.onchange = e => { state.settings.sfxEnabled = e.target.checked; saveGame(); };
const rngSfx = document.getElementById('rng-sfx');
if (rngSfx) rngSfx.oninput = e => { state.settings.sfxVolume = Number(e.target.value); audioEngine.sfxClick(); saveGame(); };

bindClick('btn-open-leaderboard', openLeaderboardModal);
bindClick('btn-leaderboard', openLeaderboardModal);
bindClick('btn-close-leaderboard', () => {
  document.getElementById('leaderboard-modal').classList.remove('open');
  if (!document.getElementById('home-screen').classList.contains('open') && state.storyId) setPaused(false);
});

bindClick('btn-daily-gift', openGiftModal);
bindClick('btn-close-gift', () => { document.getElementById('gift-modal').classList.remove('open'); setPaused(false); });
bindClick('dream-mini-card', e => { if (!e.target || e.target.id !== 'btn-dream-mini') openDreamModal(); });
bindClick('btn-close-dream', () => { document.getElementById('dream-modal').classList.remove('open'); setPaused(false); });
bindClick('btn-dream-buy', handleDreamButtonClick);

bindClick('btn-upgrade-pvz', buyNextPvzLevel);
bindClick('btn-dream-mini', handleDreamButtonClick);
bindClick('btn-quest-claim', claimQuestReward);
bindClick('btn-fast-box', () => { if (!spawnBox()) showToast(t('Склад забит!', 'Storage is full!')); });
bindClick('btn-ad-coins', () => showRewardedAd(() => {
  const bonus = Math.max(100, Math.round(150 * getIncomeMultiplier()));
  state.coins += bonus; state.stats.totalCoinsEarned += bonus;
  showToast('+' + fmt(bonus) + ' 💰'); renderAll();
}));
bindClick('btn-ad-x2', () => showRewardedAd(() => { state.boosts.x2Until = Date.now() + 60000; showToast('x2 (60s)!'); renderAll(); }));
bindClick('btn-ad-drone', () => showRewardedAd(() => { state.boosts.droneUntil = Date.now() + 30000; state.droneCooldown = 0; showToast('🤖 (30s)!'); renderAll(); }));

bindClick('btn-upg-spawn', () => {
  const cost = getSpawnBoxUpgradeCost();
  if (state.coins < cost || state.upgrades.spawnLvl >= getPvzTier().maxItem) return;
  state.coins -= cost; state.upgrades.spawnLvl++;
  audioEngine.sfxClick(); saveGame(); renderAll();
});
bindClick('btn-upg-auto', () => {
  const cost = getAutoUpgradeCost();
  if (state.coins < cost || state.upgrades.autoLvl >= 8) return;
  state.coins -= cost; state.upgrades.autoLvl++;
  audioEngine.sfxClick(); saveGame(); renderAll();
});
bindClick('btn-upg-tip', () => {
  const cost = getTipUpgradeCost();
  if (state.coins < cost) return;
  state.coins -= cost; state.upgrades.tipLvl++;
  audioEngine.sfxClick(); saveGame(); renderAll();
});

bindClick('btn-new-game', () => {
  if (!confirm(t('Вернуться на главную и начать новую игру?', 'Return to Home and start a new game?'))) return;
  document.getElementById('settings-modal').classList.remove('open');
  openHomeScreen(false);
});

applyLanguage(currentLang);
if (loadGame()) { renderAll(); openHomeScreen(true); } else { openHomeScreen(false); }
requestAnimationFrame(gameLoop);
bindClick('btn-upg-drone-shelf', () => showRewardedAd(() => {
  state.boosts.droneUntil = Date.now() + 30000;
  state.droneCooldown = 0;
  showToast('🤖 (30s)!');
  renderAll();
}));
bindClick('btn-upg-dream-shelf', openDreamModal);

const _origRenderClients = renderClients;
renderClients = function() {
  _origRenderClients();
  document.querySelectorAll('#clients-bar .client-card').forEach(card => {
    if (card.classList.contains('ready-order')) card.classList.add('ready');
    if (card.classList.contains('vip-order')) card.classList.add('vip');
    const av = card.querySelector('.client-avatar-center');
    if (av) av.classList.add('client-portrait');
  });
  const bg = document.getElementById('bg-layer');
  if (bg) bg.className = 'bg-lvl-' + state.pvzLevel;
};
