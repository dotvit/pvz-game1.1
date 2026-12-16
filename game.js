const SAVE_KEY = 'pvz_tycoon_save_v10';
let currentLang = localStorage.getItem('pvz_lang') || 'ru';
const t = (ru, en) => (currentLang === 'en' ? en : ru);

const bindClick = (id, fn) => { const el = document.getElementById(id); if (el) el.onclick = fn; };

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

let ysdk = null, player = null, lb = null;
(async function initYandexSDK() {
  try {
    if (window.YaGames && typeof window.YaGames.init === 'function') {
      ysdk = await window.YaGames.init();
      const envLang = ysdk.environment && ysdk.environment.i18n && ysdk.environment.i18n.lang;
      if (envLang && !localStorage.getItem('pvz_lang')) {
        applyLanguage(envLang === 'ru' || envLang === 'be' || envLang === 'kk' || envLang === 'uk' ? 'ru' : 'en');
      }
      if (ysdk.features && ysdk.features.LoadingAPI) ysdk.features.LoadingAPI.ready();
      try { player = await ysdk.getPlayer({ scopes: false }); } catch (e) {}
      try { lb = await ysdk.getLeaderboards(); } catch (e) {}
    }
  } catch (e) {}
})();
function submitScoreToLeaderboard() {
  if (lb && typeof lb.setLeaderboardScore === 'function') {
    try { lb.setLeaderboardScore('pvz_richest_players', Math.floor(state.stats.totalCoinsEarned || 0)); } catch (e) {}
  }
}

const UI_ICONS = {
  coin: '<img src="icon_coin.webp" alt="" class="ui-inline-icon" onerror="this.outerHTML=\'💰\'" />',
  star: '<img src="icon_star.webp" alt="" class="ui-inline-icon" onerror="this.outerHTML=\'⭐\'" />',
  fire: '<img src="icon_fire.webp" alt="" class="ui-inline-icon" onerror="this.outerHTML=\'🔥\'" />'
};

const AVATARS = [
  { img: 'avatar_1.webp', emoji: '🧑' }, { img: 'avatar_2.webp', emoji: '👩' },
  { img: 'avatar_3.webp', emoji: '🧔' }, { img: 'avatar_4.webp', emoji: '👵' },
  { img: 'avatar_5.webp', emoji: '🧑‍💻' }, { img: 'avatar_6.webp', emoji: '👱‍♀️' },
  { img: 'avatar_7.webp', emoji: '🧢' }, { img: 'avatar_8.webp', emoji: '👩‍💼' },
  { img: 'avatar_9.webp', emoji: '🎧' }, { img: 'avatar_10.webp', emoji: '👴' },
  { img: 'avatar_11.webp', emoji: '👩‍👧' }, { img: 'avatar_12.webp', emoji: '☕' }
];
const VIP_AVATARS = [
  { img: 'avatar_vip.webp', emoji: '👑' }, { img: 'avatar_vip_2.webp', emoji: '🕶️' }
];
const DREAM_PARTNERS = {
  car: { img: 'avatar_dream_car.webp', boxImg: 'dream_box_car.webp', emoji: '🧑‍🔧', boxEmoji: '🧰' },
  flat: { img: 'avatar_dream_flat.webp', boxImg: 'dream_box_flat.webp', emoji: '👩‍🎨', boxEmoji: '🔑' },
  estate: { img: 'avatar_dream_estate.webp', boxImg: 'dream_box_estate.webp', emoji: '👷', boxEmoji: '🏡' }
};

[...AVATARS, ...VIP_AVATARS].forEach(a => { if (a && a.img) { const img = new Image(); img.src = a.img; } });
Object.values(DREAM_PARTNERS).forEach(p => { const i1 = new Image(); i1.src = p.img; const i2 = new Image(); i2.src = p.boxImg; });
for (let i = 1; i <= 8; i++) { const img = new Image(); img.src = 'item_' + i + '.webp'; }
function renderAvatarHtml(avatarData) {
  if (!avatarData) return '🧑';
  if (typeof avatarData === 'string') return avatarData;
  return '<img src="' + avatarData.img + '" alt="" class="client-avatar-img" onerror="this.outerHTML=\'' + avatarData.emoji + '\'" />';
}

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
  { lvl: 2, name: 'Подвал', nameEn: 'Basement', maxItemLvl: 3, bonus: 0.15, reqRep: 0, costCoins: 2400 },
  { lvl: 3, name: 'У метро', nameEn: 'Subway Hub', maxItemLvl: 4, bonus: 0.30, reqRep: 0, costCoins: 16500 },
  { lvl: 4, name: 'Точка в ЖК', nameEn: 'City Point', maxItemLvl: 5, bonus: 0.50, reqRep: 0, costCoins: 95000 },
  { lvl: 5, name: 'Флагман ТЦ', nameEn: 'Mall Flagship', maxItemLvl: 6, bonus: 0.75, reqRep: 0, costCoins: 480000 },
  { lvl: 6, name: 'Мега-хаб', nameEn: 'Mega Hub', maxItemLvl: 8, bonus: 1.10, reqRep: 0, costCoins: 2200000 }
];


const DREAM_STORY_LINES = {
  car: {
    1: { ru: 'Слышал про твою задумку с ретро-спорткаром! С такого гаража и начинаются легенды на колёсах — главное, не сбавляй обороты!', en: 'Heard about your classic sports car dream! Legends on wheels start in garages just like this — keep up the pace!' },
    3: { ru: 'С такой выручкой у метро скоро не только кузов заблестит, но и мотор V6 зарычит как новенький!', en: 'With subway-level profits, that V6 engine will be roaring like brand new in no time!' },
    6: { ru: 'От старого гаража до Мега-хаба! Твой ретро-кабриолет уже ждёт выезда на солнечное побережье — ты настоящий магнат!', en: 'From an old garage to a Mega Hub! Your retro convertible is practically ready for the coastal highway!' }
  },
  flat: {
    1: { ru: 'Говорят, копишь на собственную квартиру? Отличная цель! Каждая выданная посылка — это кирпичик в твои будущие панорамные окна.', en: 'Saving up for your own apartment? Awesome goal! Every delivered parcel is another brick toward those panoramic windows.' },
    3: { ru: 'Поток у метро мощный — такими темпами скоро будем выбирать дубовый паркет и дизайнерский диван в гостиную!', en: 'Subway foot traffic is huge — at this rate we will soon be picking out oak parquet and a designer sofa!' },
    6: { ru: 'Из старого гаража в главный хаб страны! С таким размахом новоселье с видом на город станет лучшим праздником года!', en: 'From an old garage to the premier hub! Your city-view housewarming is going to be legendary!' }
  },
  estate: {
    1: { ru: 'Мечтаешь о своей усадьбе у соснового леса? Дело благородное! Начнём с малого здесь, а закончим баней и террасой на свежем воздухе.', en: 'Dreaming of a country estate by the pine forest? Noble goal! We start small here and end with a timber house and sauna!' },
    3: { ru: 'Вот это размах у метро! С такими заказами сруб из клеёного бруса и каминный зал вырастут как на дрожжах!', en: 'Now that is subway-scale hustle! With orders like these, your timber walls and fireplace hall will rise fast!' },
    6: { ru: 'От тесного гаража до логистического гиганта! Твоя загородная усадьба с бассейном и соснами — настоящая награда за золотые руки!', en: 'From a cramped garage to a logistics giant! Your country estate with a pool and pines is a true reward for golden hands!' }
  }
};

const PVZ_STORIES = {
 function getMentorName(mood = '') {
  const names = { ru: 'Степаныч', en: 'Uncle Gus', de: 'Onkel Hannes', pt: 'Seu Chico', fr: 'Tonton Marcel' };
  const base = names[currentLang] || names.ru;
  return mood ? base + ' ' + mood : base;
}

const DREAM_STORY_LINES = {
  car: {
    1: { stageHint: 1, ru: 'Видел во дворе твой будущий ретро-спорткар! Знаешь, я ведь в молодости тоже мечтал собрать такую ласточку... Да всё чужие посылки разгребал. Хоть за тебя порадуюсь!', en: 'Saw your future retro car outside! Truth is, I dreamed of restoring one when I was young... but spent my life sorting other people’s parcels. Let me live that dream through you!' },
    2: { stageHint: 3, ru: 'Держи термос с чаем, напарник. С выручкой нашего подвала мотор V6 скоро задышит! Главное — не откладывай жизнь на потом, как это делал я.', en: 'Here, brought you hot tea, partner. With basement profits, that V6 will roar soon! Just don’t put life on hold like I did.' },
    3: { stageHint: 5, ru: 'В этой суете у метро легко забыть, зачем мы вообще бежим. Вспомни про свою мечту — каждый закрученный болт делает тебя свободнее.', en: 'In this subway rush, it’s easy to forget why we run. Remember your dream — every bolt you tighten brings real freedom.' },
    4: { stageHint: 7, ru: 'Я сегодня без рабочей куртки — спина совсем сдаёт. Смотрю на блеск твоей машины и понимаю: ученик давно превзошёл старого мастера.', en: 'No work jacket today — my back is finally giving up. Looking at your car shine, I know the student has far surpassed the old master.' },
    5: { stageHint: 9, ru: 'Когда я открывал тот сырой гараж тридцать лет назад, я и мечтать не мог, что моё скромное дело вырастет в такой дворец. Спасибо, что не подвёл.', en: 'When I opened that damp garage thirty years ago, I never dared dream it would grow into a palace like this. Thank you for making me proud.' },
    6: { stageHint: 12, ru: 'Постой... Что это за ключи от старого катера в моём конверте?.. Ты... ты запомнил мой рассказ? Я думал, это я учу тебя жить, а ты научил меня снова верить в чудеса...', en: 'Wait... What are these boat keys in my envelope?.. You... you remembered my story? I thought I was teaching you how to work, yet you taught me to believe in miracles again...' }
  },
  flat: {
    1: { stageHint: 1, ru: 'Копишь на свой угол с панорамными окнами? Правильно... Мы с моей старушкой полжизни по съёмным углам мыкались. Пусть у тебя всё сложится иначе!', en: 'Saving for your own place with panoramic windows? Good... My wife and I spent half our lives in cramped rentals. Make sure your story goes differently!' },
    2: { stageHint: 3, ru: 'Заварил тебе чаю с чабрецом. В подвале дело пошло — скоро хватит и на стяжку, и на светлые окна. Не откладывай счастье на потом, как делал я.', en: 'Brewed some thyme tea for you. Basement orders are booming — soon enough for bright windows. Never postpone happiness like I did.' },
    3: { stageHint: 5, ru: 'У метро поток бешеный, не выгори в этой гонке. Помни: ты собираешь не просто монеты, ты строишь место, куда всегда захочется возвращаться.', en: 'Subway traffic is wild — don’t burn out. Remember: you’re not just stacking coins, you’re building a home you’ll always love coming back to.' },
    4: { stageHint: 7, ru: 'Пришёл сегодня просто проведать, с тросточкой. Смотрю, как растёт твой дом — и на душе так тепло, будто это моя собственная квартира.', en: 'Just stopped by with my cane today. Watching your home take shape warms my heart as if it were my very own.' },
    5: { stageHint: 9, ru: 'Тридцать лет я выдавал людям чужие радости в тесном гараже. А глядя на тебя в этом торговом центре, я впервые чувствую, что прожил жизнь не зря.', en: 'For thirty years I handed out other people’s joy in a cramped garage. Watching you here, I finally feel my life’s work meant something.' },
    6: { stageHint: 12, ru: 'Погоди... Что это за путёвка на море для нас с женой в конверте?.. Ты запомнил?.. Я думал, это я передал тебе дело, а ты подарил мне вторую молодость...', en: 'Hold on... Are these seaside tickets for me and my wife?.. You remembered?.. I thought I passed a business to you, yet you gave me a second youth...' }
  },
  estate: {
    1: { stageHint: 1, ru: 'Свой дом у соснового леса... Знаешь, я ведь тоже всю жизнь мечтал о тихой веранде у воды, да всё некогда было. Хоть за тебя душой порадуюсь!', en: 'A house by the pine forest... Truth is, I always dreamed of a quiet porch by the water, never found the time. Let me rejoice in your dream!' },
    2: { stageHint: 3, ru: 'Захватил тебе горячего чаю. В подвале заказы пошли — скоро и фундамент зальём. Не откладывай мечту в долгий ящик, как это делал старый Степаныч.', en: 'Brought you hot tea. Basement business is rolling — soon we’ll pour that foundation. Don’t lock your dream away like old Uncle Gus did.' },
    3: { stageHint: 5, ru: 'В этой суете у метро легко потерять себя. Остановись на секунду, вдохни — ты строишь родовое гнездо, которое переживёт всех нас.', en: 'It’s easy to lose yourself in this subway rush. Take a breath — you are building a family sanctuary that will outlive us all.' },
    4: { stageHint: 7, ru: 'Спина совсем не пускает за прилавок, зашёл просто обнять. Какой же светлый дом у тебя выходит — словно из моей старой тетрадки с набросками.', en: 'My back won’t let me behind the counter anymore, just came for a hug. What a bright home you’re building — straight out of my old sketchbook.' },
    5: { stageHint: 9, ru: 'Смотрю на эту золотую вывеску в торговом центре и не верю глазам. Из моего ржавого гаража выросла целая империя. Горжусь тобой до слёз.', en: 'Looking at this golden sign in the mall, I can barely believe my eyes. A whole empire grew from my rusty garage. Proud of you beyond words.' },
    6: { stageHint: 12, ru: 'Что это за ключи от домика у озера в этом конверте?.. Ты... ты построил его для нас?.. Я думал, это я учил тебя работать, а ты научил меня верить в добро...', en: 'What are these lake-cabin keys in this envelope?.. You... you built it for us?.. I thought I taught you how to work, yet you taught me to believe in kindness...' }
  }
};

const PVZ_STORIES = {
  1: { img: 'story_pvz_1.webp', chapterRu: 'ГЛАВА 1 • СТАРЫЙ ГАРАЖ', chapterEn: 'CHAPTER 1 • OLD GARAGE', slides: [
    { moodRu: '(наставник)', moodEn: '(Mentor)', textRu: 'Вот ключи от моего старого гаража. Тридцать лет я тут посылки выдавал, да спина совсем сдала. Принимай хозяйство, напарник — не дай огоньку погаснуть!', textEn: 'Here are the keys to my old garage. Thirty years I handed out parcels here, till my back gave out. Take the reins, partner — don’t let the spark fade!' },
    { dreamHook: 1 }
  ]},
  2: { img: 'story_pvz_2.webp', chapterRu: 'ГЛАВА 2 • УЮТНЫЙ ПОДВАЛ', chapterEn: 'CHAPTER 2 • COZY BASEMENT', slides: [
    { textRu: 'Светло-то как стало! А я ведь в этом подвале когда-то от дождя прятался. У тебя талант превращать старые стены в место, куда людям приятно зайти.', textEn: 'Look how bright it is! I used to shelter from the rain in this very basement. You have a gift for turning old walls into a warm home.' },
    { dreamHook: 2 }
  ]},
  3: { img: 'story_pvz_3.webp', chapterRu: 'ГЛАВА 3 • ПАВИЛЬОН У МЕТРО', chapterEn: 'CHAPTER 3 • SUBWAY HUB', slides: [
    { textRu: 'Красная линия у метро — тут характер закаляется! Только пообещай старику: за цифрами и выручкой не забывай улыбаться каждому, кто заходит в дверь.', textEn: 'Subway rush — this is where character is forged! Just promise an old man: behind all the numbers, never forget to smile at everyone who walks in.' },
    { dreamHook: 3 }
  ]},
  4: { img: 'story_pvz_4.webp', chapterRu: 'ГЛАВА 4 • ТОЧКА В НОВОМ ЖК', chapterEn: 'CHAPTER 4 • CITY POINT', slides: [
    { textRu: 'Видел, как бабушка из третьего подъезда тебя благодарила? Вот ради таких минут я и любил эту работу. Теперь это полностью твоя история.', textEn: 'Saw how that elderly neighbor thanked you? Moments like that are why I loved this job. Now this story is completely yours.' },
    { dreamHook: 4 }
  ]},
  5: { img: 'story_pvz_5.webp', chapterRu: 'ГЛАВА 5 • ФЛАГМАН В ТЦ', chapterEn: 'CHAPTER 5 • MALL FLAGSHIP', slides: [
    { textRu: 'Пора мне на покой, напарник. Смотрю на этот зал в торговом центре — и сердце поёт. Ты сделал то, на что у меня за всю жизнь смелости не хватило.', textEn: 'Time for me to retire, partner. Looking at this mall flagship makes my heart sing. You achieved what I never had the courage to try.' },
    { dreamHook: 5 }
  ]},
  6: { img: 'story_pvz_6.webp', chapterRu: 'ГЛАВА 6 • ЛОГИСТИЧЕСКИЙ МЕГА-ХАБ', chapterEn: 'CHAPTER 6 • MEGA HUB', slides: [
    { textRu: 'Пришёл попрощаться перед отъездом... Из старого гаража вырос главный хаб страны. Береги себя и своё большое сердце, легенда.', textEn: 'Came to say goodbye before leaving... The country’s greatest hub grew from one old garage. Take care of yourself and that big heart, legend.' },
    { moodRu: '(со слезами)', moodEn: '(teary-eyed)', dreamHook: 6 }
  ]}
};

const STORIES = {
  car: { id: 'car', name: 'Ретро-машина мечты', nameEn: 'Dream Retro Car', icon: '🚗', stages: [
    { title: '1. Купить кузов под восстановление', titleEn: '1. Buy Classic Body Shell', cost: 400, waitSec: 15, bonus: 0.08 },
    { title: '2. Заварить днище и пороги', titleEn: '2. Weld Floor & Sills', cost: 1100, waitSec: 25, bonus: 0.16 },
    { title: '3. Откапиталить двигатель V6', titleEn: '3. Rebuild V6 Engine', cost: 2800, waitSec: 35, bonus: 0.25 },
    { title: '4. Перебрать коробку передач', titleEn: '4. Overhaul Gearbox', cost: 6500, waitSec: 45, bonus: 0.36 },
    { title: '5. Спортивная подвеска и тормоза', titleEn: '5. Sport Suspension & Brakes', cost: 14500, waitSec: 60, bonus: 0.48 },
    { title: '6. Кованые диски и слики', titleEn: '6. Forged Wheels & Tires', cost: 31000, waitSec: 75, bonus: 0.62 },
    { title: '7. Новая проводка и оптика', titleEn: '7. Wiring & Retro Headlights', cost: 64000, waitSec: 90, bonus: 0.78 },
    { title: '8. Грунтовка и покраска металлик', titleEn: '8. Metallic Red Paintjob', cost: 130000, waitSec: 110, bonus: 0.96 },
    { title: '9. Перетяжка салона кожей', titleEn: '9. Leather Interior Trim', cost: 260000, waitSec: 130, bonus: 1.16 },
    { title: '10. Деревянный руль и приборы', titleEn: '10. Wood Steering & Gauges', cost: 510000, waitSec: 150, bonus: 1.40 },
    { title: '11. Хромированные бамперы', titleEn: '11. Chrome Bumpers & Grill', cost: 980000, waitSec: 170, bonus: 1.70 },
    { title: '12. Выезд на побережье!', titleEn: '12. Coastal Sunset Drive!', cost: 1900000, waitSec: 200, bonus: 2.20 }
  ]},
  flat: { id: 'flat', name: 'Квартира мечты', nameEn: 'Dream Apartment', icon: '🏢', stages: [
    { title: '1. Первый взнос за студию', titleEn: '1. Studio Down Payment', cost: 400, waitSec: 15, bonus: 0.08 },
    { title: '2. Стяжка пола и проводка', titleEn: '2. Floor Screed & Wiring', cost: 1100, waitSec: 25, bonus: 0.16 },
    { title: '3. Панорамные окна в пол', titleEn: '3. Panoramic Windows', cost: 2800, waitSec: 35, bonus: 0.25 },
    { title: '4. Дизайнерский санузел', titleEn: '4. Designer Bathroom', cost: 6500, waitSec: 45, bonus: 0.36 },
    { title: '5. Дубовый паркет ёлочкой', titleEn: '5. Oak Herringbone Parquet', cost: 14500, waitSec: 60, bonus: 0.48 },
    { title: '6. Кухня с каменным островом', titleEn: '6. Stone Island Kitchen', cost: 31000, waitSec: 75, bonus: 0.62 },
    { title: '7. Встроенная техника премиум', titleEn: '7. Built-in Appliances', cost: 64000, waitSec: 90, bonus: 0.78 },
    { title: '8. Большой велюровый диван', titleEn: '8. Velvet Lounge Sofa', cost: 130000, waitSec: 110, bonus: 0.96 },
    { title: '9. Умный дом и трековый свет', titleEn: '9. Smart Home & Lighting', cost: 260000, waitSec: 130, bonus: 1.16 },
    { title: '10. Гардеробная и спальня', titleEn: '10. Master Bedroom Suite', cost: 510000, waitSec: 150, bonus: 1.40 },
    { title: '11. Лаунж-зона на балконе', titleEn: '11. Balcony Lounge Zone', cost: 980000, waitSec: 170, bonus: 1.70 },
    { title: '12. Новоселье с видом на город!', titleEn: '12. City View Housewarming!', cost: 1900000, waitSec: 200, bonus: 2.20 }
  ]}
  ,
  estate: { id: 'estate', name: 'Загородная усадьба', nameEn: 'Country Estate', icon: '🏡', stages: [
    { title: '1. Участок 15 соток у леса', titleEn: '1. Forest Edge Land Plot', cost: 400, waitSec: 15, bonus: 0.08 },
    { title: '2. Скважина и монолитный фундамент', titleEn: '2. Water Well & Foundation', cost: 1100, waitSec: 25, bonus: 0.16 },
    { title: '3. Сруб из клеёного бруса', titleEn: '3. Glulam Timber Walls', cost: 2800, waitSec: 35, bonus: 0.25 },
    { title: '4. Фальцевая кровля и мансарда', titleEn: '4. Standing Seam Roof', cost: 6500, waitSec: 45, bonus: 0.36 },
    { title: '5. Тёплые полы и панорама', titleEn: '5. Heated Floors & Glass', cost: 14500, waitSec: 60, bonus: 0.48 },
    { title: '6. Каминный зал и гостиная', titleEn: '6. Fireplace Living Hall', cost: 31000, waitSec: 75, bonus: 0.62 },
    { title: '7. Просторная терраса с барбекю', titleEn: '7. BBQ Wooden Terrace', cost: 64000, waitSec: 90, bonus: 0.78 },
    { title: '8. Русская баня на дровах', titleEn: '8. Wood-Fired Sauna', cost: 130000, waitSec: 110, bonus: 0.96 },
    { title: '9. Подогреваемый бассейн во дворе', titleEn: '9. Heated Outdoor Pool', cost: 260000, waitSec: 130, bonus: 1.16 },
    { title: '10. Ландшафтный парк и сосны', titleEn: '10. Pine Landscape Park', cost: 510000, waitSec: 150, bonus: 1.40 },
    { title: '11. Беседка и кованые ворота', titleEn: '11. Gazebo & Wrought Gates', cost: 980000, waitSec: 170, bonus: 1.70 },
    { title: '12. Семейный уикенд в усадьбе!', titleEn: '12. Grand Family Weekend!', cost: 1900000, waitSec: 200, bonus: 2.20 }
  ]}
};

const UPG_I18N = {
  speed: { ru: 'Скорость ленты', en: 'Belt Speed', img: 'upg_speed.webp', emoji: '⚡' },
  cells: { ru: 'Расширить склад', en: 'Expand Grid', img: 'upg_cells.webp', emoji: '📦' },
  margin: { ru: 'Чаевые', en: 'Order Tips', img: 'upg_margin.webp', emoji: '💰' },
  scanner: { ru: 'Авто-сканер', en: 'Auto-Scanner', img: 'upg_scanner.webp', emoji: '🤖' },
  offline: { ru: 'Оффлайн-доход', en: 'Offline Income', img: 'upg_offline.webp', emoji: '⏳' }
};
function getCurrentPowerOrderValue(pvzLvl = 1) {
  const maxAllowed = getMaxAllowedItemLvl(pvzLvl);
  const base = ITEMS_CONFIG[maxAllowed].basePrice;
  const pvzBonus = 1 + ((PVZ_TIERS[Math.min(PVZ_TIERS.length - 1, pvzLvl)] || {}).bonus || 0);
  let dreamBonus = 1, marginLvl = 1;
  try {
    if (state && state.dreamStage > 0) dreamBonus = 1 + (STORIES[state.storyId] || STORIES.car).stages[Math.min(11, state.dreamStage - 1)].bonus;
    if (state && state.upgrades && state.upgrades.margin) marginLvl = state.upgrades.margin.lvl;
  } catch (e) {}
  const marginMult = (1 + (marginLvl - 1) * 0.18) * Math.pow(1.45, Math.floor((marginLvl - 1) / 10));
  return Math.round(base * pvzBonus * dreamBonus * marginMult);
}

function generateQuest(questNumber = 1, pvzLvl = 1) {
  const maxAllowed = getMaxAllowedItemLvl(pvzLvl);
  const powerVal = getCurrentPowerOrderValue(pvzLvl);
  const questScale = 1 + (questNumber - 1) * 0.07;
  const types = ['serve_any', 'merge', 'serve_item'];
  if (questNumber >= 3 && pvzLvl >= 2) types.push('vip');
  const type = types[(questNumber - 1) % types.length];

  if (type === 'merge') {
    const target = Math.min(45, Math.max(8, Math.round(7 + questNumber * 1.6)));
    return { num: questNumber, type, target, progress: 0, titleRu: 'Сделать слияний: ' + target, titleEn: 'Make merges: ' + target, rewardCoins: Math.round(powerVal * 2.5 * questScale), rewardXp: 0 };
  }
  if (type === 'vip') {
    const target = Math.min(5, Math.max(1, Math.floor(questNumber / 4) + 1));
    return { num: questNumber, type, target, progress: 0, titleRu: 'Обслужить VIP-клиентов: ' + target, titleEn: 'Serve VIP clients: ' + target, rewardCoins: Math.round(powerVal * 4.2 * questScale), rewardXp: 0 };
  }
  if (type === 'serve_item') {
    const reqLvl = Math.min(maxAllowed, Math.max(1, 1 + (questNumber % maxAllowed)));
    const cfg = ITEMS_CONFIG[reqLvl];
    const target = Math.max(3, Math.round(6 - reqLvl * 0.35 + questNumber * 0.35));
    return { num: questNumber, type, reqLvl, target, progress: 0, titleRu: 'Выдать ' + cfg.name + ': ' + target + ' шт.', titleEn: 'Deliver ' + cfg.nameEn + ': ' + target, rewardCoins: Math.round(powerVal * 3.0 * questScale), rewardXp: 0 };
  }
  const target = Math.min(35, Math.max(6, Math.round(5 + questNumber * 1.4)));
  return { num: questNumber, type: 'serve_any', target, progress: 0, titleRu: 'Выдать любых заказов: ' + target, titleEn: 'Complete orders: ' + target, rewardCoins: Math.round(powerVal * 2.6 * questScale), rewardXp: 0 };
}

const BGM_TRACKS = {
  menu: 'bgm_menu.mp3',
  game: ['bgm_game_1.mp3', 'bgm_game_2.mp3', 'bgm_game_3.mp3']
};

const audioEngine = {
  ctx: null, musicTimer: null, step: 0,
  bgmAudio: null, currentMode: null, gameTrackIdx: 0, useFallbackSynth: false,

  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },

  playTone(freq, type, dur, vol, slideTo = null) {
    if (!state.settings.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    const v = Math.max(0.001, (state.settings.sfxVolume / 100) * vol);
    gain.gain.setValueAtTime(v, now); gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(now); osc.stop(now + dur);
  },

    sfxBuffers: {},

  playSfxFile(fileName, volScale = 1.0, rate = 1.0, fallbackFn = null) {
    if (!state.settings.sfxEnabled) return;
    const baseVol = Math.min(1, Math.max(0, (state.settings.sfxVolume / 100) * volScale));
    if (baseVol <= 0.001) return;

    if (!this.sfxBuffers[fileName]) {
      const a = new Audio(fileName);
      a.preload = 'auto';
      a.onerror = () => { this.sfxBuffers[fileName] = 'missing'; if (fallbackFn) fallbackFn(); };
      this.sfxBuffers[fileName] = a;
    }

    const cached = this.sfxBuffers[fileName];
    if (cached === 'missing') {
      if (fallbackFn) fallbackFn();
      return;
    }

    try {
      const snd = cached.cloneNode(true);
      snd.volume = baseVol;
      snd.playbackRate = rate;
      snd.play().catch(() => { if (fallbackFn) fallbackFn(); });
    } catch (e) {
      if (fallbackFn) fallbackFn();
    }
  },

  sfxClick() {
    this.playSfxFile('sfx_click.mp3', 0.65, 1.0, () => this.playTone(520, 'sine', 0.05, 0.14));
  },
  sfxBox() {
    this.playSfxFile('sfx_box.mp3', 0.55, 0.95 + Math.random() * 0.12, () => this.playTone(190, 'triangle', 0.06, 0.12));
  },
  sfxBell() {
    this.playSfxFile('sfx_bell.mp3', 0.6, 1.0, () => this.playTone(1174, 'sine', 0.18, 0.15));
  },
  sfxMerge(lvl) {
    const pitchRate = Math.min(1.38, 0.96 + (lvl - 1) * 0.06);
    this.playSfxFile('sfx_merge.mp3', 0.85, pitchRate, () => this.playTone(280 + lvl * 55, 'triangle', 0.16, 0.25, 420 + lvl * 75));
  },
  sfxCoin() {
    this.playSfxFile('sfx_coin.mp3', 0.85, 1.0, () => {
      this.playTone(987, 'sine', 0.09, 0.2);
      setTimeout(() => this.playTone(1318, 'sine', 0.16, 0.22), 65);
    });
  },
  sfxVip() {
    this.playSfxFile('sfx_win.mp3', 0.9, 1.0, () => {
      [523, 659, 783, 1046].forEach((n, i) => setTimeout(() => this.playTone(n, 'triangle', 0.18, 0.22), i * 70));
    });
  },

   syncMusicVolume() {
    if (!this.bgmAudio) return;
    const shouldPause = !state.settings.musicEnabled || Boolean(activeStory) || (isPaused && this.currentMode !== 'menu');
    if (shouldPause) {
      this.bgmAudio.pause();
    } else {
      this.bgmAudio.volume = Math.min(1, Math.max(0, (state.settings.musicVolume / 100) * 0.45));
      if (this.bgmAudio.paused) this.bgmAudio.play().catch(() => {});
    }
  },


  playTrack(src, loopSingle = false) {
    if (this.bgmAudio) { this.bgmAudio.pause(); this.bgmAudio = null; }
    const audio = new Audio(src);
    audio.loop = loopSingle;
    audio.volume = Math.min(1, Math.max(0, (state.settings.musicVolume / 100) * 0.45));
    audio.onerror = () => { this.useFallbackSynth = true; this.startFallbackSynth(); };
    if (!loopSingle) {
      audio.onended = () => {
        if (this.currentMode !== 'game') return;
        this.gameTrackIdx = (this.gameTrackIdx + 1) % BGM_TRACKS.game.length;
        this.playTrack(BGM_TRACKS.game[this.gameTrackIdx], false);
      };
    }
    this.bgmAudio = audio;
    this.syncMusicVolume();
  },

  setMusicMode(mode) {
    if (this.currentMode === mode && this.bgmAudio && !this.useFallbackSynth) {
      this.syncMusicVolume();
      return;
    }
    this.currentMode = mode;
    if (this.useFallbackSynth) { this.startFallbackSynth(); return; }
    if (mode === 'menu') this.playTrack(BGM_TRACKS.menu, true);
    else this.playTrack(BGM_TRACKS.game[this.gameTrackIdx % BGM_TRACKS.game.length], false);
  },

  startFallbackSynth() {
    if (this.musicTimer) return;
    const notes = [261.6, 329.6, 392.0, 493.8, 392.0, 329.6, 293.6, 349.2];
    this.musicTimer = setInterval(() => {
      if (!state.settings.musicEnabled || isPaused || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(notes[this.step % notes.length], now);
      const v = Math.max(0.0005, (state.settings.musicVolume / 100) * 0.04);
      gain.gain.setValueAtTime(v, now); gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.35);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.36);
      this.step++;
    }, 450);
  },

  startMusic() { this.setMusicMode(this.currentMode || 'game'); }
};

function getItemSvgHtml(lvl, isMini = false) {
  const wrapCls = isMini ? 'svg-mini-wrap' : 'svg-item-wrap';
  const emojis = ['', '✉️', '📦', '🫖', '🖥️', '📱', '🛴', '🎮', '🎬'];
  return '<div class="' + wrapCls + '"><img src="item_' + lvl + '.webp" alt="" onerror="this.outerHTML=\'<span style=\\\'font-size:' + (isMini ? '20' : '32') + 'px;\\\'>' + emojis[lvl] + '</span>\'" /></div>';
}

function getDreamVisualSvg(storyId, stageIndex) {
  const maxStages = 12, currentLvl = Math.min(maxStages, Math.max(1, stageIndex));
  let layersHtml = '<img src="' + storyId + '_1.webp" alt="" class="dream-layer-img" onerror="this.style.display=\'none\'" />';
  for (let i = 2; i <= currentLvl; i++) layersHtml += '<img src="' + storyId + '_' + i + '.webp" alt="" class="dream-layer-img" onerror="this.style.display=\'none\'" />';
  let dotsHtml = '<div class="dream-dots-bar">';
  for (let d = 0; d < maxStages; d++) {
    const cls = d < stageIndex ? 'dream-dot done' : (d === stageIndex ? 'dream-dot current' : 'dream-dot');
    dotsHtml += '<span class="' + cls + '"></span>';
  }
  return '<div class="dream-layered-scene">' + layersHtml + dotsHtml + '</div></div>';
}

const defaultState = (storyId = null, nickname = '') => ({
  nickname, storyId, coins: 50, rep: 0, rating: 4.80, pvzLevel: 1, unlockedCells: 8,
  monthStats: { month: 1, day: 1, dayTimer: 0, coins: 0, served: 0, fastServed: 0, lost: 0 },
  scannerEnabled: true, grid: Array(16).fill(null), selectedIdx: null, clients: [null, null, null],
  conveyorTimer: 0, comboEnergy: 0, scannerCooldown: 0, droneCooldown: 0,
  lastInterstitialTime: 0, lastSeenTime: Date.now(), nextGiftTime: Date.now() + 180000,
  dreamStage: 0, dreamDelivering: false, dreamTimeLeft: 0, dreamTotalTime: 0,
  quest: generateQuest(1, 1), boosts: { x2Until: 0, droneUntil: 0 },
  upgrades: {
    speed: { name: 'Скорость ленты', lvl: 1, max: 50, baseCost: 65 }, cells: { name: 'Расширить склад', lvl: 0, max: 8, baseCost: 250 },
    margin: { name: 'Чаевые', lvl: 1, max: 50, baseCost: 120 }, scanner: { name: 'Авто-сканер', lvl: 0, max: 40, baseCost: 600 },
    offline: { name: 'Оффлайн-доход', lvl: 0, max: 30, baseCost: 350 }
  },
  settings: { musicEnabled: true, musicVolume: 50, sfxEnabled: true, sfxVolume: 80 },
  stats: { playTimeSec: 0, totalCoinsEarned: 50, totalServed: 0, vipServed: 0, totalMerges: 0, questsCompleted: 0, itemsDelivered: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 } }
});
let state = defaultState(null, '');
let isPaused = true;

function getMaxAllowedItemLvl(pvzLvl) { return (PVZ_TIERS[Math.min(PVZ_TIERS.length - 1, pvzLvl)] || PVZ_TIERS[1]).maxItemLvl; }
function getCurrentPvzTier() { return PVZ_TIERS[Math.min(PVZ_TIERS.length - 1, state.pvzLevel)] || PVZ_TIERS[1]; }
function getNextPvzTier() { return state.pvzLevel < PVZ_TIERS.length - 1 ? PVZ_TIERS[state.pvzLevel + 1] : null; }
function getStoryConfig() { return STORIES[state.storyId] || STORIES.car; }
function getDreamBonus() {
  if (state.dreamStage <= 0) return 0;
  const story = getStoryConfig();
  return story.stages[Math.min(story.stages.length - 1, state.dreamStage - 1)].bonus;
}
function itemName(cfg) { return currentLang === 'en' ? (cfg.nameEn || cfg.name) : cfg.name; }
function tierName(tier) { return currentLang === 'en' ? (tier.nameEn || tier.name) : tier.name; }
function storyName(st) { return currentLang === 'en' ? (st.nameEn || st.name) : st.name; }
function stageTitle(stg) { return currentLang === 'en' ? (stg.titleEn || stg.title) : stg.title; }

let activeStory = null, activeSlideIdx = 0;

function renderStorySlide() {
  if (!activeStory) return;
  const slide = activeStory.slides[activeSlideIdx];
  const imgEl = document.getElementById('story-comic-img');
  const badgeEl = document.getElementById('story-chapter-badge');
  const spkEl = document.getElementById('story-speaker-name');
  const txtEl = document.getElementById('story-dialog-text');
  const dotsEl = document.getElementById('story-comic-dots');
  const nextBtn = document.getElementById('btn-story-next');

  const storyKey = state.storyId || 'car';
  const hookPool = slide.dreamHook ? (DREAM_STORY_LINES[storyKey] || DREAM_STORY_LINES.car)[slide.dreamHook] : null;

  if (imgEl) {
    imgEl.style.display = 'block';
    if (hookPool) {
      const visualStage = Math.min(12, Math.max(hookPool.stageHint, state.dreamStage || 1));
      imgEl.src = storyKey + '_' + visualStage + '.webp';
    } else {
      imgEl.src = activeStory.img;
    }
  }
  if (badgeEl) {
    const chTitle = currentLang === 'en' ? activeStory.chapterEn : activeStory.chapterRu;
    badgeEl.textContent = hookPool ? (getStoryConfig().icon + ' ' + storyName(getStoryConfig()).toUpperCase()) : chTitle;
  }
  if (spkEl) {
    const mood = currentLang === 'en' ? (slide.moodEn || '') : (slide.moodRu || '');
    spkEl.textContent = getMentorName(mood);
  }
  if (txtEl) txtEl.textContent = hookPool ? (currentLang === 'en' ? hookPool.en : hookPool.ru) : (currentLang === 'en' ? slide.textEn : slide.textRu);
  if (nextBtn) {
    const isLast = activeSlideIdx >= activeStory.slides.length - 1;
    nextBtn.textContent = isLast ? t('В работу! 🚀', 'Let’s Work! 🚀') : t('Далее ▶', 'Next ▶');
  }
  if (dotsEl) dotsEl.innerHTML = activeStory.slides.map((_, idx) => '<span class="story-dot' + (idx === activeSlideIdx ? ' active' : '') + '"></span>').join('');
}


function playPvzStory(pvzLvl) {
  const st = PVZ_STORIES[pvzLvl];
  if (!st) return;
  activeStory = st; activeSlideIdx = 0;
  setPaused(true); renderStorySlide();
  const modal = document.getElementById('story-modal');
  if (modal) modal.classList.add('open');
}

function closeStoryModal() {
  activeStory = null;
  const modal = document.getElementById('story-modal');
  if (modal) modal.classList.remove('open');
  if (!document.getElementById('home-screen').classList.contains('open') && state.storyId) setPaused(false);
  audioEngine.syncMusicVolume();
}


function advanceStory() {
  if (!activeStory) return;
  audioEngine.sfxClick();
  if (activeSlideIdx < activeStory.slides.length - 1) { activeSlideIdx++; renderStorySlide(); }
  else closeStoryModal();
}

function validateNickname(raw) {
  const nick = (raw || '').trim();
  if (nick.length < 3 || nick.length > 16) return { ok: false, msg: t('Никнейм от 3 до 16 символов', 'Nickname must be 3-16 chars') };
  if (!/^[a-zA-Zа-яА-ЯёЁ0-9_-]+$/.test(nick)) return { ok: false, msg: t('Только буквы, цифры, _ и -', 'Letters, digits, _ and - only') };
  return { ok: true, nick };
}
function advanceQuest(type, amount = 1, itemLvl = null) {
  const q = state.quest;
  if (!q || q.progress >= q.target) return;
  let matched = false;
  if (q.type === type) matched = (type === 'serve_item') ? (q.reqLvl === itemLvl) : true;
  if (matched) {
    q.progress = Math.min(q.target, q.progress + amount);
    if (q.progress >= q.target) showToast(t('🎯 Контракт выполнен! Забери награду!', '🎯 Contract done! Claim reward!'));
  }
}

function saveGame() {
  if (!state.storyId) return;
  state.lastSeenTime = Date.now();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.storyId) return false;
    state = { ...defaultState(parsed.storyId, parsed.nickname || 'Player'), ...parsed };
    if (typeof state.rating !== 'number') state.rating = 4.80;
    if (typeof state.scannerEnabled !== 'boolean') state.scannerEnabled = true;
    if (!state.monthStats) state.monthStats = { month: 1, day: 1, dayTimer: 0, coins: 0, served: 0, fastServed: 0, lost: 0 };
    state.upgrades = { ...defaultState().upgrades, ...(parsed.upgrades || {}) };
    state.stats = { ...defaultState().stats, ...(parsed.stats || {}) };
    state.stats.itemsDelivered = { ...defaultState().stats.itemsDelivered, ...((parsed.stats && parsed.stats.itemsDelivered) || {}) };
    state.selectedIdx = null;
    return true;
  } catch (e) { return false; }
}

function setPaused(paused) { isPaused = paused; if (paused) saveGame(); if (typeof audioEngine !== 'undefined') audioEngine.syncMusicVolume(); }

function formatPlayTime(totalSec) {
  const sec = Math.max(0, Math.floor(totalSec || 0));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return h + t(' ч ', 'h ') + m + t(' м', 'm');
  if (m > 0) return m + t(' м ', 'm ') + s + t(' с', 's');
  return s + t(' сек', 's');
}

function renderInlineStats() {
  const s = state.stats, story = getStoryConfig();
  const sumEl = document.getElementById('stats-summary'), listEl = document.getElementById('stats-items-list');
  if (!sumEl || !listEl) return;

  sumEl.innerHTML =
    '<div class="stat-card-mini"><span>' + t('Игрок', 'Player') + '</span><strong>' + (state.nickname || 'Guest') + '</strong></div>' +
    '<div class="stat-card-mini"><span>' + t('Рейтинг ПВЗ', 'Point Rating') + '</span><strong style="color:#b45309;">' + (state.rating || 4.8).toFixed(2) + ' ⭐</strong></div>' +
    '<div class="stat-card-mini"><span>' + t('Заработано', 'Total Earned') + '</span><strong>' + s.totalCoinsEarned.toLocaleString() + ' ' + UI_ICONS.coin + '</strong></div>' +
    '<div class="stat-card-mini"><span>' + t('Заказов выдано', 'Orders Served') + '</span><strong>' + s.totalServed + '</strong></div>' +
    '<div class="stat-card-mini"><span>' + t('Время в игре', 'Time Played') + '</span><strong>⏱️ ' + formatPlayTime(s.playTimeSec) + '</strong></div>' +
    '<div class="stat-card-mini"><span>' + storyName(story) + '</span><strong>' + state.dreamStage + ' / ' + story.stages.length + '</strong></div>';

  let itemsHtml = '';
  for (let lvl = 1; lvl <= 8; lvl++) {
    itemsHtml +=
      '<div class="stat-item-tile">' +
        '<div style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;">' + getItemSvgHtml(lvl, false) + '</div>' +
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
  const hintEl = document.getElementById('pause-hint-text'), actionsEl = document.getElementById('ingame-settings-actions');
  const statsSec = document.getElementById('inline-stats-section'), titleEl = document.getElementById('settings-modal-title');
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
  const homeOpen = document.getElementById('home-screen').classList.contains('open');
  const dreamOpen = document.getElementById('dream-modal').classList.contains('open');
  const lbOpen = document.getElementById('leaderboard-modal').classList.contains('open');
  const giftOpen = document.getElementById('gift-modal').classList.contains('open');
  if (!homeOpen && !dreamOpen && !lbOpen && !giftOpen && state.storyId) {
    setPaused(false);
    collectOfflineEarnings();
  }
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
  if (state.coins < nextTier.costCoins) { showToast(t('Нужно монет: ', 'Need coins: ') + nextTier.costCoins.toLocaleString() + ' 💰'); return; }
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
      state.dreamTimeLeft = Math.max(0, state.dreamTimeLeft - 90);
      showToast(t('⚡ Доставка ускорена на 90 сек!', '⚡ Delivery sped up by 90s!'));
      if (state.dreamTimeLeft <= 0) completeDreamDelivery();
      renderDreamModal(); renderAll();
    });
    return;
  }
  const stage = story.stages[state.dreamStage];
  if (state.coins < stage.cost) { showToast(t('Нужно монет: ', 'Need coins: ') + stage.cost.toLocaleString() + ' 💰'); return; }
  audioEngine.sfxCoin();
  state.coins -= stage.cost;
  const fullWait = stage.waitSec * 3;
  state.dreamDelivering = true; state.dreamTotalTime = fullWait; state.dreamTimeLeft = fullWait;
  showToast(t('🚚 Этап оплачен! Доставка ', '🚚 Ordered! Delivery ') + fullWait + 's');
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
function getRatingBonus() { return (state.rating || 4.8) >= 4.85 ? 0.15 : 0; }
function getUpgradeCost(key) {
  const u = state.upgrades[key];
  const lvl = (key === 'scanner' || key === 'offline') ? u.lvl + 1 : u.lvl;
  const rates = { speed: 1.32, cells: 1.85, margin: 1.34, scanner: 1.36, offline: 1.33 };
  const bases = { speed: 65, cells: 250, margin: 120, scanner: 600, offline: 350 };
  const rate = rates[key] || 1.32, base = bases[key] || u.baseCost;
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
  return offLvl <= 0 ? 0 : Math.round(offLvl * 35 * Math.pow(1.06, offLvl - 1) * (1 + getCurrentPvzTier().bonus) * (1 + getDreamBonus()));
}

let pendingOfflineCoins = 0;

function collectOfflineEarnings() {
  if (!state.storyId || !state.lastSeenTime) return;
  const perMin = getOfflineCoinsPerMin();
  if (perMin <= 0) return;
  const awaySec = Math.min(8 * 3600, Math.max(0, (Date.now() - state.lastSeenTime) / 1000));
  if (awaySec < 45) return;
  const earned = Math.floor((awaySec / 60) * perMin);
  if (earned <= 0) return;

  pendingOfflineCoins = earned;
  state.lastSeenTime = Date.now();
  setPaused(true);

  const ribbon = document.getElementById('offline-ribbon-title');
  if (ribbon) ribbon.textContent = t('💤 Смена без вас', '💤 While You Were Away');

  const contentEl = document.getElementById('offline-modal-content');
  if (contentEl) {
    contentEl.innerHTML =
      '<div class="offline-away-time">' + t('ПВЗ работал автономно: ', 'Point worked autonomously: ') + '<strong>' + formatPlayTime(awaySec) + '</strong></div>' +
      '<div class="offline-amount-hero">' +
        '<div class="offline-amount-label">' + t('Накопленная выручка', 'Accumulated Earnings') + '</div>' +
        '<div class="offline-amount-val">+' + earned.toLocaleString() + ' ' + UI_ICONS.coin + '</div>' +
        '<div class="offline-rate-sub">' + perMin.toLocaleString() + ' ' + UI_ICONS.coin + t(' / мин', ' / min') + '</div>' +
      '</div>';
  }

  const btn1 = document.getElementById('btn-offline-claim');
  const btn2 = document.getElementById('btn-offline-x2');
  if (btn1) btn1.innerHTML = t('Забрать ', 'Claim ') + earned.toLocaleString() + ' ' + UI_ICONS.coin;
  if (btn2) btn2.innerHTML = '📺 ' + (earned * 2).toLocaleString() + ' ' + UI_ICONS.coin + ' (×2)';

  bindClick('btn-offline-claim', () => finalizeOfflineClaim(1));
  bindClick('btn-offline-x2', () => showRewardedAd(() => finalizeOfflineClaim(2)));

  const modal = document.getElementById('offline-modal');
  if (modal) modal.classList.add('open');
}

function finalizeOfflineClaim(mult = 1) {
  const modalBox = document.querySelector('#offline-modal .modal-box');
  const rect = modalBox ? modalBox.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
  const total = Math.round(pendingOfflineCoins * mult);
  pendingOfflineCoins = 0;

  if (total > 0) {
    state.coins += total;
    state.stats.totalCoinsEarned += total;
    state.monthStats.coins += total;
    submitScoreToLeaderboard();
    saveGame();
  }

  document.getElementById('offline-modal').classList.remove('open');
  setPaused(false);
  renderClients(); renderGrid(); renderUpgrades();

  if (total > 0) {
    flyCoinsToWallet(rect.left + rect.width / 2, rect.top + rect.height / 2, mult > 1 ? 7 : 4, () => {
      audioEngine.sfxCoin();
      renderHeader();
    });
  } else {
    renderHeader();
  }
}
function getItemReward(lvl, isVip = false) {
  const base = ITEMS_CONFIG[lvl].basePrice;
  const mult = (1 + getCurrentPvzTier().bonus) * (1 + getDreamBonus()) * (1 + getRatingBonus()) * getMarginMultiplier()
    * (Date.now() < state.boosts.x2Until ? 2 : 1) * getComboMultiplier() * (isVip ? 2.5 : 1);
  return Math.round(base * mult);
}

let dragState = { active: false, fromIdx: null, startX: 0, startY: 0, moved: false };

function claimQuestReward() {
  const q = state.quest;
  if (!q || q.progress < q.target) return;
  audioEngine.sfxCoin();
  state.coins += q.rewardCoins; state.stats.totalCoinsEarned += q.rewardCoins;
  state.monthStats.coins += q.rewardCoins;
  state.stats.questsCompleted++;
  submitScoreToLeaderboard();
  showToast(t('💰 Контракт сдан: +', '💰 Contract done: +') + q.rewardCoins.toLocaleString() + ' 💰');
  state.quest = generateQuest(q.num + 1, state.pvzLevel);
  saveGame(); renderAll();
}
function spawnBox() {
  const emptyIndices = [];
  for (let i = 0; i < state.unlockedCells; i++) if (state.grid[i] === null) emptyIndices.push(i);
  if (emptyIndices.length === 0) return false;
  const targetIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);
  const isDreamBox = state.dreamDelivering && Math.random() < 0.24;

  if (isDreamBox) {
    state.grid[targetIdx] = { lvl: 1, isDreamBox: true, goldenUntil: 0 };
    showToast(t('📦 Пришла спец-посылка для Мечты! Объедини 2 шт.', '📦 Dream parcel arrived! Merge 2 pcs'));
  } else {
    const spawnLvl = (state.pvzLevel >= 3 && maxAllowed >= 2 && Math.random() < 0.25) ? 2 : 1;
    const isGolden = Math.random() < 0.18;
    state.grid[targetIdx] = { lvl: spawnLvl, goldenUntil: isGolden ? Date.now() + 10000 : 0 };
    if (isGolden) showToast(t('🎁 Золотая посылка! Объедини за 10с', '🎁 Golden box! Merge within 10s'));
  }
  audioEngine.sfxBox();

  if (!dragState.active) { renderGrid(); renderClients(); }
  return true;
}

function spawnClient() {
  const slot = state.clients.findIndex(c => c === null);
  if (slot === -1) return;
  const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);
  const hasTopOrderInQueue = state.clients.some(c => c && c.reqLvl === maxAllowed);
  const effectiveMax = (hasTopOrderInQueue && maxAllowed > 1) ? maxAllowed - 1 : maxAllowed;
  const hasPartnerInQueue = state.clients.some(c => c && c.isDreamPartner);
  const isDreamPartner = !hasPartnerInQueue && Math.random() < 0.10;
  const isVip = !isDreamPartner && state.pvzLevel >= 2 && !hasTopOrderInQueue && Math.random() < 0.18;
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
  const partnerCfg = DREAM_PARTNERS[state.storyId] || DREAM_PARTNERS.car;
  let chosenAvatar;
  if (isDreamPartner) {
    chosenAvatar = { img: partnerCfg.img, emoji: partnerCfg.emoji };
  } else {
    const activeImgs = state.clients.filter(Boolean).map(c => c.avatar && c.avatar.img);
    const pool = isVip ? VIP_AVATARS : AVATARS;
    const available = pool.filter(a => !activeImgs.includes(a.img));
    const finalPool = available.length > 0 ? available : pool;
    chosenAvatar = finalPool[Math.floor(Math.random() * finalPool.length)];
  }
  state.clients[slot] = { avatar: chosenAvatar, reqLvl, isVip, isDreamPartner, maxPatience: patience, patience };
 if (isVip || isDreamPartner) audioEngine.sfxVip();


  renderClients();
}
function flyCoinsToWallet(startX, startY, count = 4, onArrive = null) {
  const walletEl = document.querySelector('.coin-pill-icon') || document.getElementById('coins-val');
  if (!walletEl) { if (onArrive) onArrive(); return; }
  const wRect = walletEl.getBoundingClientRect();
  const targetX = wRect.left + wRect.width / 2, targetY = wRect.top + wRect.height / 2;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const coin = document.createElement('div');
      coin.className = 'flying-coin-orb';
      coin.innerHTML = UI_ICONS.coin;
      coin.style.left = (startX + (Math.random() - 0.5) * 34) + 'px';
      coin.style.top = (startY + (Math.random() - 0.5) * 24) + 'px';
      document.body.appendChild(coin);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          coin.style.left = targetX + 'px';
          coin.style.top = targetY + 'px';
          coin.style.transform = 'translate(-50%, -50%) scale(0.65)';
        });
      });
      setTimeout(() => { coin.remove(); if (i === 0 && onArrive) onArrive(); }, 480);
    }, i * 65);
  }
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
    coinPop.textContent = '+' + rewardAmount.toLocaleString() + ' 💰';
    document.body.appendChild(coinPop);
    setTimeout(() => coinPop.remove(), 750);
    flyCoinsToWallet(endX, endY, 4);
  }, 340);
}

function fulfillClient(slotIdx, preferredItemIdx = null) {
  const client = state.clients[slotIdx];
  if (!client) return false;
  let itemIdx = (preferredItemIdx !== null && preferredItemIdx < state.unlockedCells && state.grid[preferredItemIdx] && !state.grid[preferredItemIdx].isDreamBox && state.grid[preferredItemIdx].lvl === client.reqLvl)
    ? preferredItemIdx : state.grid.findIndex((cellObj, i) => i < state.unlockedCells && cellObj && !cellObj.isDreamBox && cellObj.lvl === client.reqLvl);
  if (itemIdx === -1) { showToast(t('Нужен товар: ', 'Need item: ') + itemName(ITEMS_CONFIG[client.reqLvl])); return false; }

  const reward = getItemReward(client.reqLvl, client.isVip);
  const speedRatio = client.patience / client.maxPatience;
  let ratingDelta = speedRatio >= 0.65 ? (client.isVip ? 0.04 : 0.02) : (speedRatio >= 0.25 ? (client.isVip ? 0.02 : 0.01) : 0);
  if (speedRatio >= 0.65) state.monthStats.fastServed++;
  state.rating = Math.min(5.0, Math.max(1.0, +(state.rating + ratingDelta).toFixed(2)));
  state.monthStats.coins += reward;
  state.monthStats.served++;

  animateItemFlight(itemIdx, slotIdx, client.reqLvl, reward);
  audioEngine.sfxCoin();
  if (state.selectedIdx === itemIdx) state.selectedIdx = null;
  state.grid[itemIdx] = null;
  state.comboEnergy = Math.min(100, state.comboEnergy + 28);
  state.coins += reward;
  state.stats.totalServed++; state.stats.totalCoinsEarned += reward;
  state.stats.itemsDelivered[client.reqLvl] = (state.stats.itemsDelivered[client.reqLvl] || 0) + 1;
  advanceQuest('serve_any', 1); advanceQuest('serve_item', 1, client.reqLvl);
  if (client.isVip) { state.stats.vipServed++; advanceQuest('vip', 1); showToast(t('👑 VIP-заказ выполнен! +', '👑 VIP Order done! +') + reward.toLocaleString() + ' 💰'); }
  if (client.isDreamPartner) {
    if (state.dreamDelivering) {
      state.dreamTimeLeft = Math.max(0, state.dreamTimeLeft - 90);
      showToast(t('⚡ Подрядчик ускорил Мечту на -90с!', '⚡ Partner sped up Dream by -15s!'));
      if (state.dreamTimeLeft <= 0) completeDreamDelivery();
    } else {
      const partnerBonus = Math.round(reward * 0.5);
      state.coins += partnerBonus; state.stats.totalCoinsEarned += partnerBonus; state.monthStats.coins += partnerBonus;
      showToast(t('🤝 Бонус от подрядчика: +', '🤝 Partner bonus: +') + partnerBonus.toLocaleString() + ' 💰');
    }
  }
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
  } else if (Boolean(fromObj.isDreamBox) !== Boolean(toObj.isDreamBox)) {
    state.grid[toIdx] = fromObj; state.grid[fromIdx] = toObj;
  } else if (fromObj.isDreamBox && toObj.isDreamBox && fromObj.lvl === toObj.lvl) {
    if (fromObj.lvl >= 2) { state.selectedIdx = null; renderGrid(); return; }
    audioEngine.sfxVip();
    state.grid[toIdx] = { lvl: 2, isDreamBox: true, goldenUntil: 0, justMerged: true };
    state.grid[fromIdx] = null;
    state.stats.totalMerges++;
    showToast(t('✨ Комплект для Мечты готов! Нажми, чтобы отправить!', '✨ Dream kit ready! Tap to send!'));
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
      state.coins += bonus; state.stats.totalCoinsEarned += bonus; state.monthStats.coins += bonus;
      showToast(t('⚡ Золотой бонус! +', '⚡ Golden bonus! +') + bonus + ' 💰');
    }
  } else { state.grid[toIdx] = fromObj; state.grid[fromIdx] = toObj; }
  state.selectedIdx = null; saveGame(); renderAll();
}
function handleCellClick(idx) {
  if (idx >= state.unlockedCells) return;
  const cellObj = state.grid[idx];

  if (state.selectedIdx === null && cellObj && cellObj.isDreamBox && cellObj.lvl >= 2) {
    audioEngine.sfxVip();
    state.grid[idx] = null;
    if (state.dreamDelivering) {
      state.dreamTimeLeft = Math.max(0, state.dreamTimeLeft - 25);
      showToast(t('🚀 Комплект доставлен! Этап ускорен на -25с!', '🚀 Kit delivered! Stage sped up by -25s!'));
      if (state.dreamTimeLeft <= 0) completeDreamDelivery();
    } else {
      const kitCash = Math.round(getCurrentPowerOrderValue(state.pvzLevel) * 2.5);
      state.coins += kitCash; state.stats.totalCoinsEarned += kitCash; state.monthStats.coins += kitCash;
      showToast(t('📦 Комплект в фонд Мечты: +', '📦 Dream kit bonus: +') + kitCash.toLocaleString() + ' 💰');
    }
    saveGame(); renderAll();
    return;
  }

  if (state.selectedIdx === null && cellObj && !cellObj.isDreamBox) {
    let bestSlot = -1, bestScore = Infinity;
    state.clients.forEach((c, slotIdx) => {
      if (!c || c.reqLvl !== cellObj.lvl) return;
      const score = (c.isVip ? -10000 : 0) + (c.isDreamPartner ? -5000 : 0) + c.patience;
      if (score < bestScore) { bestScore = score; bestSlot = slotIdx; }
    });
    if (bestSlot !== -1) { fulfillClient(bestSlot, idx); return; }
  }

  if (state.selectedIdx === null) {
    if (cellObj !== null) { audioEngine.sfxClick(); state.selectedIdx = idx; renderGrid(); }
  } else if (state.selectedIdx === idx) { state.selectedIdx = null; renderGrid(); }
  else moveOrMerge(state.selectedIdx, idx);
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
    if (cellObj.isDreamBox) {
      const pCfg = DREAM_PARTNERS[state.storyId] || DREAM_PARTNERS.car;
      ghostEl.innerHTML = '<div class="svg-item-wrap"><img src="' + pCfg.boxImg + '" alt="" onerror="this.outerHTML=\'<span style=\\\'font-size:32px;\\\'>' + pCfg.boxEmoji + '</span>\'" /></div>';
    } else ghostEl.innerHTML = getItemSvgHtml(cellObj.lvl, false);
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

async function openLeaderboardModal(inGame = false) {
  if (inGame) setPaused(true);
  const listEl = document.getElementById('leaderboard-list');
  listEl.innerHTML = '<div style="padding:12px;font-size:12px;color:var(--text-muted);">' + t('Загрузка...', 'Loading...') + '</div>';
  document.getElementById('leaderboard-modal').classList.add('open');

  let rows = [
    { name: 'MaxDelivery', score: 1250000 }, { name: 'PVZ_King', score: 540000 },
    { name: 'Anna_Shop', score: 185000 }, { name: 'BoxMaster', score: 42000 }
  ];
  const myScore = Math.floor(state.stats.totalCoinsEarned || 0);
  if (state.nickname) rows.push({ name: state.nickname + ' (' + t('Вы', 'You') + ')', score: myScore, isMe: true });

  if (lb && typeof lb.getLeaderboardEntries === 'function') {
    try {
      const res = await lb.getLeaderboardEntries('pvz_richest_players', { quantityTop: 10, includeUser: true });
      if (res && Array.isArray(res.entries) && res.entries.length > 0) {
        rows = res.entries.map(e => ({ name: (e.player && e.player.publicName) || t('Игрок', 'Player'), score: e.score || 0, isMe: player && e.player && player.getUniqueID() === e.player.getUniqueID() }));
      }
    } catch (e) {}
  }
    rows.sort((a, b) => b.score - a.score);
  const medals = ['🥇', '🥈', '🥉'];
  const rankClasses = ['rank-1', 'rank-2', 'rank-3'];
  listEl.innerHTML = rows.slice(0, 10).map((r, i) => {
    const rCls = rankClasses[i] || 'rank-other';
    const meCls = r.isMe ? ' is-me' : '';
    return (
      '<div class="lb-row ' + rCls + meCls + '">' +
        '<div class="lb-rank-badge">' + (medals[i] || '#' + (i + 1)) + '</div>' +
        '<div class="lb-player-name">' + r.name + '</div>' +
        '<div class="lb-score-pill">' + r.score.toLocaleString() + ' ' + UI_ICONS.coin + '</div>' +
      '</div>'
    );
  }).join('');
}


function getSupplierGiftCoins() {
  const powerVal = getCurrentPowerOrderValue(state.pvzLevel);
  const totalUpgrades = Object.values(state.upgrades || {}).reduce((sum, u) => sum + (u.lvl || 0), 0);
  return Math.max(110, Math.round(powerVal * 3.5 * (1 + totalUpgrades * 0.04)));
}

function grantSupplierGift(mult = 1, goldenCount = 2, extraCombo = 0) {
  const coinsBonus = Math.round(getSupplierGiftCoins() * mult);
  state.coins += coinsBonus; state.stats.totalCoinsEarned += coinsBonus; state.monthStats.coins += coinsBonus;
  if (mult === 1) state.nextGiftTime = Date.now() + 180000;
  if (extraCombo > 0) state.comboEnergy = Math.min(100, state.comboEnergy + extraCombo);

  let spawnedGolden = 0;
  for (let i = 0; i < state.unlockedCells && spawnedGolden < goldenCount; i++) {
    if (state.grid[i] === null) { state.grid[i] = { lvl: 1, goldenUntil: Date.now() + 14000 }; spawnedGolden++; }
  }
  audioEngine.sfxVip(); submitScoreToLeaderboard(); saveGame();
  showToast(t('🎁 Получено: +', '🎁 Claimed: +') + coinsBonus.toLocaleString() + ' 💰' + (spawnedGolden > 0 ? t(' и золотые посылки!', ' & golden boxes!') : ''));
  document.getElementById('gift-modal').classList.remove('open');
  setPaused(false); renderAll();
}
function openGiftModal() {
  setPaused(true);
  const now = Date.now(), isReady = now >= (state.nextGiftTime || 0), baseCoins = getSupplierGiftCoins();
  const modalBox = document.querySelector('#gift-modal .modal-box');
  if (!modalBox) return;

  const secLeft = Math.max(0, Math.ceil((state.nextGiftTime - now) / 1000));
  const pack2Unlocked = state.pvzLevel >= 2, pack3Unlocked = state.pvzLevel >= 4;

  modalBox.className = 'modal-box shop-popup-box';
  modalBox.innerHTML =
    '<div class="shop-ribbon"><span>' + t('Центр поставок', 'Supply Center') + '</span></div>' +
    '<button id="btn-close-gift" class="shop-close-btn">✕</button>' +
    '<div class="shop-cards-row">' +
      '<div class="cargo-card">' +
        '<div class="cargo-cap blue"><span class="cargo-cap-gloss"></span>' + t('СТАНДАРТ', 'STANDARD') + '</div>' +
        '<div class="cargo-art">' + getItemSvgHtml(2, false) + '</div>' +
        '<div class="cargo-tag-pill">' + UI_ICONS.coin + ' ' + baseCoins.toLocaleString() + '</div>' +
        '<div class="cargo-desc">' + (isReady ? t('Бесплатная машина на складе!', 'Free delivery ready!') : t('Через ', 'In ') + secLeft + t(' сек. или за рекламу', 's or via Ad')) + '</div>' +
        '<button id="btn-pack-1" class="shop-action-btn ' + (isReady ? 'green' : 'gold') + '">' + (isReady ? t('Бесплатно', 'Free') : '📺 ' + t('Открыть', 'Open')) + '</button>' +
      '</div>' +
      '<div class="cargo-card ' + (pack2Unlocked ? '' : 'locked') + '">' +
        '<div class="cargo-cap purple"><span class="cargo-cap-gloss"></span>' + t('КРУПНЫЙ ОПТ', 'BULK SUPPLY') + '</div>' +
        '<div class="cargo-art">' + getItemSvgHtml(3, false) + '</div>' +
        '<div class="cargo-tag-pill">' + UI_ICONS.coin + ' ' + Math.round(baseCoins * 2.5).toLocaleString() + '</div>' +
        '<div class="cargo-desc">' + t('Крупный опт + 3★ за рекламу!', 'Bulk supply + 3★ for Ad!') + '</div>' +
        '<button id="btn-pack-2" class="shop-action-btn ' + (pack2Unlocked ? 'green' : 'gray') + '" ' + (pack2Unlocked ? '' : 'disabled') + '>' + (pack2Unlocked ? '📺 ' + t('Забрать', 'Claim') : '🔒 ' + t('ПВЗ Ур. 2', 'Point Lv. 2')) + '</button>' +
      '</div>' +
      '<div class="cargo-card ' + (pack3Unlocked ? '' : 'locked') + '">' +
        '<div class="cargo-cap gold"><span class="cargo-cap-gloss"></span>👑 ' + t('VIP-ПАРТИЯ', 'VIP CARGO') + '</div>' +
        '<div class="cargo-art">' + getItemSvgHtml(5, false) + '</div>' +
        '<div class="cargo-tag-pill">' + UI_ICONS.coin + ' ' + Math.round(baseCoins * 5.5).toLocaleString() + '</div>' +
        '<div class="cargo-desc">' + t('VIP-груз + 4★ + Комбо за рекламу!', 'VIP cargo + 4★ + Combo!') + '</div>' +
        '<button id="btn-pack-3" class="shop-action-btn ' + (pack3Unlocked ? 'green' : 'gray') + '" ' + (pack3Unlocked ? '' : 'disabled') + '>' + (pack3Unlocked ? '📺 ' + t('Забрать', 'Claim') : '🔒 ' + t('ПВЗ Ур. 4', 'Point Lv. 4')) + '</button>' +
      '</div></div>';
  bindClick('btn-close-gift', () => { document.getElementById('gift-modal').classList.remove('open'); setPaused(false); });
  bindClick('btn-offline-claim', () => finalizeOfflineClaim(1));
  bindClick('btn-offline-x2', () => showRewardedAd(() => finalizeOfflineClaim(2)));

  bindClick('btn-pack-1', () => isReady ? grantSupplierGift(1, 2, 0) : showRewardedAd(() => grantSupplierGift(1, 2, 0)));
  if (pack2Unlocked) bindClick('btn-pack-2', () => showRewardedAd(() => grantSupplierGift(2.5, 3, 25)));
  if (pack3Unlocked) bindClick('btn-pack-3', () => showRewardedAd(() => grantSupplierGift(5.5, 4, 60)));
  document.getElementById('gift-modal').classList.add('open');
}

let pendingMonthBonus = 0;

function openMonthReportModal() {
  setPaused(true); audioEngine.sfxVip();
  const m = state.monthStats, rVal = +(state.rating || 4.8).toFixed(2), rStr = rVal.toFixed(2);
  let bonusPct = 0, statusText = t('Для премии нужен рейтинг от 4.70 ⭐', 'Reach 4.70 ⭐ for a monthly bonus');
  if (rVal >= 4.95) { bonusPct = 0.35; statusText = t('🏆 Легенда сервиса! Премия +35% от выручки', '🏆 Service Legend! +35% revenue bonus'); }
  else if (rVal >= 4.85) { bonusPct = 0.22; statusText = t('⭐ Образцовый ПВЗ! Премия +22% от выручки', '⭐ Top Rated Point! +22% revenue bonus'); }
  else if (rVal >= 4.70) { bonusPct = 0.12; statusText = t('✅ Надёжная точка! Премия +12% от выручки', '✅ Reliable Point! +12% revenue bonus'); }

  const speedBonus = (m.fastServed || 0) * 5 * state.pvzLevel;
  const bonusCoins = bonusPct > 0 ? Math.max(50, Math.round(m.coins * bonusPct + speedBonus)) : 0;
  pendingMonthBonus = bonusCoins;
  if (bonusCoins > 0) { state.coins += bonusCoins; state.stats.totalCoinsEarned += bonusCoins; }

  const contentEl = document.getElementById('month-report-content');
  if (contentEl) {
    contentEl.innerHTML =
      '<div class="report-subtitle">' + t('Отчёт за Месяц #', 'Report for Month #') + m.month + '</div>' +
      '<div class="report-rating-hero"><div class="report-rating-score">' + rStr + ' ⭐</div><div class="report-rating-status">' + statusText + '</div></div>' +
      '<div class="report-grid">' +
        '<div class="report-tile"><span>' + t('Выручка за месяц', 'Monthly Income') + '</span><strong>+' + m.coins.toLocaleString() + ' ' + UI_ICONS.coin + '</strong></div>' +
        '<div class="report-tile"><span>' + t('Выдано заказов', 'Orders Served') + '</span><strong>' + m.served + ' ' + t('шт.', 'pcs') + '</strong></div>' +
        '<div class="report-tile"><span>' + t('Молниеносно', 'Fast Service') + '</span><strong style="color:#15803d;">' + m.fastServed + ' ⚡</strong></div>' +
        '<div class="report-tile"><span>' + t('Ушло клиентов', 'Clients Lost') + '</span><strong style="color:' + (m.lost > 0 ? '#b91c1c' : '#15803d') + ';">' + m.lost + '</strong></div>' +
      '</div>' +
      (bonusCoins > 0 ? '<div class="report-bonus-banner">🎁 ' + t('Премия по итогам месяца: +', 'Monthly Bonus: +') + bonusCoins.toLocaleString() + ' ' + UI_ICONS.coin + '</div>' : '<div class="report-bonus-banner" style="background:#fee2e2;border-color:#f87171;color:#b91c1c;">⚠️ ' + t('Премия не начислена (рейтинг ниже 4.70 ⭐)', 'No bonus (rating below 4.70 ⭐)') + '</div>');
  }
  document.getElementById('month-report-modal').classList.add('open');
}
function openDreamModal() { setPaused(true); renderDreamModal(); document.getElementById('dream-modal').classList.add('open'); }

function renderDreamModal() {
  const story = getStoryConfig(), done = state.dreamStage >= story.stages.length;
  document.getElementById('dream-modal-title').textContent = story.icon + ' ' + storyName(story);
  document.getElementById('dream-modal-coins').innerHTML = state.coins.toLocaleString() + ' ' + UI_ICONS.coin;
  document.getElementById('dream-visual-box').innerHTML = getDreamVisualSvg(story.id, state.dreamStage);
  const btn = document.getElementById('btn-dream-modal-action');
  if (done) {
    document.getElementById('dream-step-badge').textContent = t('МЕЧТА ИСПОЛНЕНА!', 'DREAM COMPLETED!');
    document.getElementById('dream-step-name').textContent = t('Все 12 этапов завершены', 'All 12 stages completed');
    document.getElementById('dream-step-bonus').textContent = t('Бонус: +220%', 'Bonus: +220%');
    btn.style.display = 'none';
  } else {
    const stage = story.stages[state.dreamStage];
    btn.style.display = 'inline-block';
    document.getElementById('dream-step-badge').textContent = t('ЭТАП ', 'STAGE ') + (state.dreamStage + 1) + t(' ИЗ 12', ' OF 12');
    document.getElementById('dream-step-name').textContent = stageTitle(stage);
    document.getElementById('dream-step-bonus').textContent = t('Бонус: +', 'Bonus: +') + Math.round(stage.bonus * 100) + '%';
    if (state.dreamDelivering) { btn.disabled = false; btn.textContent = '📺 -90s (' + Math.ceil(state.dreamTimeLeft) + 's)'; }
    else { btn.disabled = state.coins < stage.cost; btn.innerHTML = stage.cost.toLocaleString() + ' ' + UI_ICONS.coin; }
  }
}

let displayedCoins = 0, coinAnimFrame = null;

function animateCoinCounter(targetVal) {
  const coinsEl = document.getElementById('coins-val');
  if (!coinsEl) return;
  if (displayedCoins === 0 && targetVal > 0) { displayedCoins = targetVal; coinsEl.textContent = displayedCoins.toLocaleString(); return; }
  if (displayedCoins === targetVal) { coinsEl.textContent = targetVal.toLocaleString(); return; }
  coinsEl.classList.remove('coin-bump'); void coinsEl.offsetWidth; coinsEl.classList.add('coin-bump');
  if (coinAnimFrame) cancelAnimationFrame(coinAnimFrame);
  const startVal = displayedCoins, startTime = performance.now(), duration = 420;
  function step(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const ease = 1 - Math.pow(1 - progress, 3);
    displayedCoins = Math.round(startVal + (targetVal - startVal) * ease);
    coinsEl.textContent = displayedCoins.toLocaleString();
    if (progress < 1) coinAnimFrame = requestAnimationFrame(step);
    else { displayedCoins = targetVal; coinsEl.textContent = targetVal.toLocaleString(); coinsEl.classList.remove('coin-bump'); }
  }
  coinAnimFrame = requestAnimationFrame(step);
}

function renderHeader() {
  animateCoinCounter(state.coins);
  const curTier = getCurrentPvzTier(), nextTier = getNextPvzTier();
  const bgLayer = document.getElementById('bg-layer');
  if (bgLayer) bgLayer.className = 'bg-lvl-' + curTier.lvl;
  document.getElementById('pvz-location-name').textContent = t('ПВЗ УР.', 'POINT LV.') + curTier.lvl + ': ' + tierName(curTier).toUpperCase();

  const ratingVal = (state.rating || 4.8).toFixed(2);
  const ratingColor = state.rating >= 4.85 ? '#4ade80' : (state.rating >= 4.2 ? '#fde047' : '#f87171');
  const m = state.monthStats || { month: 1, day: 1 };
  document.getElementById('rep-val').innerHTML =
    '<span style="color:#cbd5e1;margin-right:6px;">' + t('Мес.', 'Mo.') + m.month + ' • ' + t('День ', 'Day ') + Math.min(30, m.day) + '/30</span>' +
    '<span style="color:' + ratingColor + ';">' + ratingVal + ' ⭐</span>';
  const repFill = document.getElementById('rep-fill');
  if (repFill) repFill.style.width = Math.min(100, ((Math.min(30, m.day) - 1) / 30) * 100) + '%';

  const btnPvz = document.getElementById('btn-pvz-upgrade');
  if (!nextTier) {
    if (btnPvz) { btnPvz.disabled = true; btnPvz.className = 'btn-pvz-up'; btnPvz.textContent = t('Макс. ПВЗ', 'Max Point'); }
  } else {
    const canBuy = state.coins >= nextTier.costCoins;
    if (btnPvz) { btnPvz.disabled = !canBuy; btnPvz.className = 'btn-pvz-up' + (canBuy ? ' ready' : ''); btnPvz.innerHTML = t('Ур.', 'Lv.') + nextTier.lvl + ': ' + nextTier.costCoins.toLocaleString() + ' ' + UI_ICONS.coin; }
  }
  const giftBtn = document.getElementById('btn-hud-gift');
  if (giftBtn) giftBtn.classList.toggle('gift-ready', Date.now() >= (state.nextGiftTime || 0));

  const q = state.quest, qDone = q.progress >= q.target;
  document.getElementById('quest-banner').className = 'quest-banner' + (qDone ? ' completed' : '');
  document.getElementById('quest-title').textContent = t('Контракт #', 'Contract #') + q.num + ': ' + (currentLang === 'en' ? (q.titleEn || q.titleRu) : q.titleRu);
  document.getElementById('quest-count').textContent = q.progress + ' / ' + q.target;
  document.getElementById('quest-progress-fill').style.width = Math.min(100, (q.progress / q.target) * 100) + '%';
  const btnQuest = document.getElementById('btn-quest-claim');
  btnQuest.disabled = !qDone; btnQuest.className = 'btn-quest-claim' + (qDone ? ' ready' : '');
  btnQuest.innerHTML = '+' + q.rewardCoins.toLocaleString() + ' ' + UI_ICONS.coin;

  const story = getStoryConfig(), dreamDone = state.dreamStage >= story.stages.length;
  document.getElementById('dream-title').textContent = t('Мечта ', 'Dream ') + state.dreamStage + '/12';
  const sidePreview = document.getElementById('dream-side-preview');
  if (sidePreview) {
    const curImg = Math.max(1, Math.min(12, state.dreamStage || 1));
    sidePreview.innerHTML = '<img src="' + story.id + '_' + curImg + '.webp" alt="" class="dream-preview-img" onerror="this.outerHTML=\'' + story.icon + '\'" />';
  }
  const btnDream = document.getElementById('btn-dream-action');
  if (dreamDone) { btnDream.disabled = true; btnDream.textContent = '100%'; }
  else {
    const stage = story.stages[state.dreamStage];
    btnDream.disabled = false;
    btnDream.innerHTML = state.dreamDelivering ? '📺 ' + Math.ceil(state.dreamTimeLeft) + 's' : stage.cost.toLocaleString() + ' ' + UI_ICONS.coin;
  }

  document.getElementById('combo-label').innerHTML = UI_ICONS.fire + ' x' + getComboMultiplier().toFixed(1);
  const now = Date.now(), bList = [];
  if (now < state.boosts.x2Until) bList.push('x2:' + Math.ceil((state.boosts.x2Until - now) / 1000) + 's');
  if (now < state.boosts.droneUntil) bList.push('🤖:' + Math.ceil((state.boosts.droneUntil - now) / 1000) + 's');
  document.getElementById('boost-indicator').textContent = bList.join(' ');
}
const missingDoorImgs = new Set();

function renderClients() {
  const row = document.getElementById('clients-row');
  row.innerHTML = '';
  state.clients.forEach((client, idx) => {
    const card = document.createElement('div');
    card.dataset.clientIdx = idx;
    if (!client) {
      const safeLvl = Math.min(6, Math.max(1, state.pvzLevel || 1));
      const targetFile = 'door_pvz_' + safeLvl + '.webp';
      const finalSrc = missingDoorImgs.has(targetFile) ? 'door_pvz_1.webp' : targetFile;
      card.className = 'client-card';
      card.innerHTML =
        '<div class="client-portrait door-portrait">' +
          '<img src="' + finalSrc + '" alt="" class="door-waiting-img" onerror="missingDoorImgs.add(\'' + targetFile + '\');this.onerror=null;this.src=\'door_pvz_1.webp\';" />' +
        '</div>';
      row.appendChild(card); return;
    }
    const hasItem = state.grid.some((cellObj, i) => i < state.unlockedCells && cellObj && !cellObj.isDreamBox && cellObj.lvl === client.reqLvl);
    const pct = Math.max(0, (client.patience / client.maxPatience) * 100);
    const partnerBadgeText = state.dreamDelivering ? ' -15с' : ' +50% 💰';
    card.className = 'client-card' + (client.isVip ? ' vip' : '') + (client.isDreamPartner ? ' dream-partner' : '') + (hasItem ? ' ready' : '');
    card.onpointerdown = e => { e.preventDefault(); if (!isPaused) fulfillClient(idx); };
    card.innerHTML =
      (client.isVip ? '<span class="vip-badge">VIP</span>' : '') +
      (client.isDreamPartner ? '<span class="dream-partner-badge">' + getStoryConfig().icon + partnerBadgeText + '</span>' : '') +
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
  const now = Date.now(), activeIdx = dragState.active ? dragState.fromIdx : state.selectedIdx;
  const activeObj = activeIdx !== null ? state.grid[activeIdx] : null, maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);

  for (let i = 0; i < 16; i++) {
    const cell = document.createElement('div');
    const isLocked = i >= state.unlockedCells, isSelected = state.selectedIdx === i, cellObj = state.grid[i];
    const isMergeHint = Boolean(activeObj && i !== activeIdx && !isLocked && cellObj && Boolean(activeObj.isDreamBox) === Boolean(cellObj.isDreamBox) && cellObj.lvl === activeObj.lvl && (activeObj.isDreamBox ? activeObj.lvl < 2 : activeObj.lvl < maxAllowed));

    cell.className = 'cell' + (isLocked ? ' locked' : '') + (isSelected ? ' selected' : '') + (isMergeHint ? ' merge-hint' : '');
    cell.dataset.idx = i;
    if (isLocked) { cell.innerHTML = ''; gridEl.appendChild(cell); continue; }
    cell.onpointerdown = e => {
      e.preventDefault(); if (isPaused) return;
      if (state.grid[i] !== null) { dragState.active = true; dragState.fromIdx = i; dragState.startX = e.clientX; dragState.startY = e.clientY; dragState.moved = false; renderGrid(); }
      else if (state.selectedIdx !== null) handleCellClick(i);
    };
    if (cellObj !== null) {
      const isGolden = cellObj.goldenUntil > now, isMerged = Boolean(cellObj.justMerged);
      if (cellObj.justMerged) cellObj.justMerged = false;
      const item = document.createElement('div');
      if (cellObj.isDreamBox) {
        const pCfg = DREAM_PARTNERS[state.storyId] || DREAM_PARTNERS.car;
        item.className = 'item dream-box-item' + (cellObj.lvl >= 2 ? ' ready-kit' : '') + (isMerged ? ' just-merged' : '');
        item.innerHTML = '<span class="dream-box-tag">' + getStoryConfig().icon + '</span><div class="svg-item-wrap"><img src="' + pCfg.boxImg + '" alt="" onerror="this.outerHTML=\'<span style=\\\'font-size:32px;\\\'>' + pCfg.boxEmoji + '</span>\'" /></div><span class="item-lvl-pill" style="background:#0284c7;">' + (cellObj.lvl >= 2 ? t('ОТПРАВИТЬ!', 'SEND!') : t('Мечта 1/2', 'Dream 1/2')) + '</span>';
      } else {
        item.className = 'item' + (isGolden ? ' golden' : '') + (isMerged ? ' just-merged' : '');
        item.innerHTML = (isGolden ? '<span class="golden-tag">★</span>' : '') + getItemSvgHtml(cellObj.lvl, false) + '<span class="item-lvl-pill">' + t('Ур.', 'Lv.') + cellObj.lvl + '</span>';
      }
      cell.appendChild(item);
    }
    gridEl.appendChild(cell);
  }
}
function renderUpgrades() {
  const list = document.getElementById('upgrades-list');
  list.innerHTML = '';
  Object.keys(state.upgrades).forEach(key => {
    const u = state.upgrades[key], tr = UPG_I18N[key] || { ru: u.name, en: u.name, img: '', emoji: '🛠️' };
    const isMax = u.lvl >= u.max, cost = getUpgradeCost(key);
    const card = document.createElement('div');
    card.className = 'upg-card';
    let toggleHtml = (key === 'scanner' && u.lvl > 0) ? '<button class="btn-scanner-toggle ' + (state.scannerEnabled !== false ? 'on' : 'off') + '">' + (state.scannerEnabled !== false ? t('ВКЛ', 'ON') : t('ВЫКЛ', 'OFF')) + '</button>' : '';

    card.innerHTML =
      toggleHtml +
      '<div class="upg-card-icon" style="' + (key === 'scanner' && u.lvl > 0 && !state.scannerEnabled ? 'opacity:0.45;' : '') + '"><img src="' + tr.img + '" alt="" onerror="this.outerHTML=\'<span style=\\\'font-size:22px;\\\'>' + tr.emoji + '</span>\'" /></div>' +
      '<div class="upg-card-title">' + t(tr.ru, tr.en) + '</div>' +
      '<div class="upg-card-sub">' + u.lvl + '/' + u.max + (key === 'margin' ? ' (+' + Math.round((getMarginMultiplier() - 1) * 100) + '%)' : '') + '</div>' +
      '<button class="btn-upg-buy" ' + (isMax || state.coins < cost ? 'disabled' : '') + '>' + (isMax ? t('МАКС', 'MAX') : cost.toLocaleString() + ' ' + UI_ICONS.coin) + '</button>';

    const tBtn = card.querySelector('.btn-scanner-toggle');
    if (tBtn) tBtn.onclick = e => {
      e.stopPropagation(); state.scannerEnabled = !state.scannerEnabled; audioEngine.sfxClick();
      showToast(state.scannerEnabled ? t('🤖 Авто-сканер включён', '🤖 Auto-Scanner ON') : t('⏸ Авто-сканер на паузе', '⏸ Auto-Scanner OFF'));
      saveGame(); renderUpgrades();
    };
    const btn = card.querySelector('.btn-upg-buy');
    btn.onclick = () => {
      if (state.coins < cost || isMax) return;
      audioEngine.sfxCoin(); state.coins -= cost; u.lvl++;
      if (key === 'cells') state.unlockedCells = Math.min(16, 8 + u.lvl);
      if (key === 'scanner') { state.scannerEnabled = true; state.scannerCooldown = 0; }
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
    state.stats.playTimeSec += dt; state.monthStats.dayTimer += dt;
    if (state.monthStats.dayTimer >= 8.0) {
      state.monthStats.dayTimer -= 8.0; state.monthStats.day++;
      if (state.monthStats.day > 30) { openMonthReportModal(); return requestAnimationFrame(gameLoop); }
    }
    if (state.dreamDelivering) { state.dreamTimeLeft -= dt; if (state.dreamTimeLeft <= 0) completeDreamDelivery(); }
    if (state.comboEnergy > 0) state.comboEnergy = Math.max(0, state.comboEnergy - dt * 5.5);
    const nowMs = Date.now(); let goldenExpired = false;
    for (let i = 0; i < state.unlockedCells; i++) {
      const obj = state.grid[i];
      if (obj && obj.goldenUntil > 0 && obj.goldenUntil <= nowMs) { obj.goldenUntil = 0; goldenExpired = true; }
    }
    if (goldenExpired && !dragState.active) renderGrid();

    const spawnInt = getSpawnInterval(); state.conveyorTimer += dt;
    if (state.conveyorTimer >= spawnInt) state.conveyorTimer = spawnBox() ? 0 : spawnInt;
    clientSpawnTimer += dt; if (clientSpawnTimer >= 2.0) { clientSpawnTimer = 0; if (Math.random() < 0.7) spawnClient(); }
    let needClientRender = false;
    state.clients.forEach((c, idx) => {
      if (!c) return;
      c.patience -= dt;
      if (c.patience <= 0) {
        const drop = c.isVip ? 0.12 : 0.06;
        state.rating = Math.min(5.0, Math.max(1.0, +(state.rating - drop).toFixed(2)));
        state.monthStats.lost++; state.clients[idx] = null;
        showToast((c.isVip ? t('👑 VIP-клиент ушёл!', '👑 VIP client left!') : t('😠 Клиент ушёл!', '😠 Client left!')) + ' -' + drop.toFixed(2) + ' ⭐');
        needClientRender = true;
      }
    });
    if (needClientRender && !dragState.active) renderClients();

    if (state.upgrades.scanner.lvl > 0 && state.scannerEnabled !== false && !dragState.active) {
      if (state.scannerCooldown > 0) state.scannerCooldown -= dt;
      if (state.scannerCooldown <= 0) {
        const maxScan = getScannerMaxItemLvl();
        const readyIdx = state.clients.findIndex(c => c && c.reqLvl <= maxScan && state.grid.slice(0, state.unlockedCells).some(obj => obj && !obj.isDreamBox && obj.lvl === c.reqLvl));
        if (readyIdx !== -1 && fulfillClient(readyIdx)) state.scannerCooldown = getScannerInterval();
      }
    }

    const maxAllowed = getMaxAllowedItemLvl(state.pvzLevel);
    if (nowMs < state.boosts.droneUntil && !dragState.active) {
      if (state.droneCooldown > 0) state.droneCooldown -= dt;
      if (state.droneCooldown <= 0) {
        for (let i = 0; i < state.unlockedCells; i++) {
          const obj = state.grid[i];
          if (!obj || obj.isDreamBox || obj.lvl >= maxAllowed) continue;
          const pairIdx = state.grid.findIndex((other, j) => j > i && j < state.unlockedCells && other && !other.isDreamBox && other.lvl === obj.lvl);
          if (pairIdx !== -1) { moveOrMerge(i, pairIdx); state.droneCooldown = 1.0; break; }
        }
      }
    }
    updateSmoothBars(); uiSyncTimer += dt; if (uiSyncTimer >= 0.5) { uiSyncTimer = 0; renderHeader(); }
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
  setText('#lb-ribbon-title', '🏆 Рейтинг миллионеров', '🏆 Top Earners');
  setText('#lb-subtitle', 'Топ игроков по общей сумме заработанных монет', 'Top players by total coins earned');


  const settingLabels = document.querySelectorAll('#settings-modal .setting-row label');
  if (settingLabels[0] && settingLabels[0].lastChild) settingLabels[0].lastChild.textContent = isEn ? ' 🎵 Background Music' : ' 🎵 Фоновая музыка';
  if (settingLabels[1] && settingLabels[1].lastChild) settingLabels[1].lastChild.textContent = isEn ? ' 🔊 Sound Effects' : ' 🔊 Звуковые эффекты';
  const nickIn = document.getElementById('input-nickname');
  if (nickIn) nickIn.placeholder = isEn ? 'Enter nickname (3-16 chars)' : 'Придумай никнейм (3-16 симв.)';
  if (state && state.storyId) renderAll();
}
function openHomeScreen(allowContinue = false) {
  setPaused(true);
    audioEngine.setMusicMode('menu');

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
document.getElementById('chk-music').onchange = e => { state.settings.musicEnabled = e.target.checked; saveGame(); audioEngine.syncMusicVolume(); };
document.getElementById('rng-music').oninput = e => { state.settings.musicVolume = Number(e.target.value); saveGame(); audioEngine.syncMusicVolume(); };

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
bindClick('btn-close-month-report', () => {
  const modalBox = document.querySelector('#month-report-modal .modal-box');
  const rect = modalBox ? modalBox.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
  state.monthStats = { month: (state.monthStats.month || 1) + 1, day: 1, dayTimer: 0, coins: 0, served: 0, fastServed: 0, lost: 0 };
  document.getElementById('month-report-modal').classList.remove('open');
  saveGame(); setPaused(false); renderClients(); renderGrid(); renderUpgrades();
  if (pendingMonthBonus > 0) { pendingMonthBonus = 0; flyCoinsToWallet(rect.left + rect.width / 2, rect.top + rect.height / 2, 6, () => { audioEngine.sfxCoin(); renderHeader(); }); }
  else renderHeader();
});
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
window.addEventListener('pointerdown', () => {
  audioEngine.init();
  if (!audioEngine.currentMode) audioEngine.setMusicMode(document.getElementById('home-screen').classList.contains('open') ? 'menu' : 'game');
  else audioEngine.syncMusicVolume();
}, { once: true });




