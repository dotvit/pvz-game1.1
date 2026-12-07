import re

with open("style.css", "r", encoding="utf-8") as f:
    css = f.read()

visual_boost_css = """
/* Анимированная бегущая конвейерная лента и стеклянные блики клавиш */
@keyframes conveyorMove {
  0% { background-position: 0 0; }
  100% { background-position: 24px 0; }
}
.conveyor-fill {
  background: repeating-linear-gradient(
    -45deg,
    #8b5cf6,
    #8b5cf6 6px,
    #a78bfa 6px,
    #a78bfa 12px
  ) !important;
  background-size: 24px 24px !important;
  animation: conveyorMove 0.7s linear infinite;
}

@keyframes readyPulse {
  0%, 100% { box-shadow: 0 0 12px rgba(16, 185, 129, 0.35); }
  50% { box-shadow: 0 0 22px rgba(52, 211, 153, 0.75); }
}
.client-card.ready {
  animation: readyPulse 1.5s ease-in-out infinite;
}

.btn-pvz-upgrade, .btn-dream, .btn-spawn, .btn-ad, .btn-modal-primary, .upg-btn {
  position: relative;
  overflow: hidden;
}
.btn-pvz-upgrade::after, .btn-dream::after, .btn-spawn::after, .btn-ad::after, .btn-modal-primary::after {
  content: "";
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 45%;
  background: linear-gradient(180deg, rgba(255,255,255,0.28), rgba(255,255,255,0));
  pointer-events: none;
}

.dream-stages-list {
  max-height: 215px;
  overflow-y: auto;
  padding-right: 3px;
}
"""

if "conveyorMove" not in css:
    css += "\n" + visual_boost_css

with open("style.css", "w", encoding="utf-8") as f:
    f.write(css)
with open("game.js", "r", encoding="utf-8") as f:
    js = f.read()

stories_12 = """const STORIES = {
  car: {
    id: 'car',
    name: 'Ретро-машина мечты',
    nameEn: 'Dream Retro Car',
    icon: '🚗',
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
    id: 'flat',
    name: 'Квартира мечты',
    nameEn: 'Dream Apartment',
    icon: '🏢',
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
    id: 'estate',
    name: 'Загородная усадьба',
    nameEn: 'Country Estate',
    icon: '🏡',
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
  speed: { ru: 'Скорость ленты', en: 'Conveyor Speed', dRu: 'Ускоряет подачу коробок', dEn: 'Faster box delivery' },
  cells: { ru: 'Расширить склад', en: 'Expand Storage', dRu: '+1 ячейка хранения', dEn: '+1 storage slot' },
  margin: { ru: 'Чаевые', en: 'Tips Bonus', dRu: 'Растит ценность заказов', dEn: 'Increases order value' },
  scanner: { ru: 'Авто-сканер', en: 'Auto-Scanner', dRu: 'Автовыдача ур. 1-4', dEn: 'Auto-serves Lv.1-4' },
  offline: { ru: 'Оффлайн-доход', en: 'Offline Income', dRu: 'Прибыль пока игра закрыта', dEn: 'Earns coins while away' }
};"""

js = re.sub(r"const STORIES = \{[\s\S]*?const AVATARS =", stories_12 + "\n\nconst AVATARS =", js, count=1)
idle_addon_js = """
// --- Расширение кликер-прогрессии (50 ур.) и оффлайн-дохода ---
if (!state.upgrades.offline) {
  state.upgrades.offline = { lvl: 0, max: 50, baseCost: 300, name: 'Оффлайн-доход', desc: 'Доход вне игры' };
}
['speed', 'margin', 'scanner', 'offline'].forEach(k => {
  if (state.upgrades[k]) state.upgrades[k].max = 50;
});

const _origDefaultState = defaultState;
defaultState = function(storyId = null, nickname = '') {
  const s = _origDefaultState(storyId, nickname);
  s.lastSeenTime = Date.now();
  s.upgrades.speed.max = 50;
  s.upgrades.margin.max = 50;
  s.upgrades.scanner.max = 50;
  s.upgrades.offline = { lvl: 0, max: 50, baseCost: 300, name: 'Оффлайн-доход', desc: 'Доход вне игры' };
  return s;
};

const _origSaveGame = saveGame;
saveGame = function() {
  state.lastSeenTime = Date.now();
  _origSaveGame();
};

const _origLoadGame = loadGame;
loadGame = function() {
  const ok = _origLoadGame();
  if (!state.upgrades.offline) {
    state.upgrades.offline = { lvl: 0, max: 50, baseCost: 300, name: 'Оффлайн-доход', desc: 'Доход вне игры' };
  }
  ['speed', 'margin', 'scanner', 'offline'].forEach(k => {
    if (state.upgrades[k]) state.upgrades[k].max = 50;
  });
  return ok;
};

getUpgradeCost = function(key) {
  const u = state.upgrades[key];
  const lvl = (key === 'scanner' || key === 'offline') ? u.lvl + 1 : u.lvl;
  return Math.floor(u.baseCost * Math.pow(1.26, lvl - 1));
};

getSpawnInterval = function() {
  return Math.max(0.35, 4.0 * Math.pow(0.952, state.upgrades.speed.lvl - 1));
};

getScannerInterval = function() {
  return Math.max(0.4, 6.0 * Math.pow(0.945, Math.max(0, state.upgrades.scanner.lvl - 1)));
};

function getScannerMaxItemLvl() {
  const lvl = state.upgrades.scanner.lvl;
  if (lvl >= 36) return 4;
  if (lvl >= 20) return 3;
  return 2;
}

function getMarginMultiplier() {
  const lvl = state.upgrades.margin.lvl;
  const rankBonus = Math.pow(1.45, Math.floor((lvl - 1) / 10));
  return (1 + (lvl - 1) * 0.18) * rankBonus;
}

function getOfflineCoinsPerMin() {
  const offLvl = state.upgrades.offline ? state.upgrades.offline.lvl : 0;
  if (offLvl <= 0) return 0;
  const basePerMin = offLvl * 18 * Math.pow(1.06, offLvl - 1);
  return Math.round(basePerMin * (1 + getCurrentPvzTier().bonus) * (1 + getDreamBonus()));
}

function collectOfflineEarnings() {
  if (!state.storyId || !state.lastSeenTime) return;
  const perMin = getOfflineCoinsPerMin();
  if (perMin <= 0) return;
  const awaySec = Math.min(8 * 3600, Math.max(0, (Date.now() - state.lastSeenTime) / 1000));
  if (awaySec < 30) return;
  const earned = Math.floor((awaySec / 60) * perMin);
  if (earned > 0) {
    state.coins += earned;
    state.stats.totalCoinsEarned += earned;
    state.lastSeenTime = Date.now();
    submitScoreToLeaderboard();
    saveGame();
    showToast(t('💤 Оффлайн-доход ПВЗ: +', '💤 Offline PVZ income: +') + earned.toLocaleString() + ' 💰');
  }
}

getItemReward = function(lvl, isVip = false) {
  const base = ITEMS_CONFIG[lvl].basePrice;
  const mult = (1 + getCurrentPvzTier().bonus) * (1 + getDreamBonus()) * getMarginMultiplier()
    * (Date.now() < state.boosts.x2Until ? 2 : 1) * getComboMultiplier() * (isVip ? 2.5 : 1);
  return Math.round(base * mult);
};

function getUpgradeStatLabel(key, u) {
  if (key === 'speed') return getSpawnInterval().toFixed(2) + 's';
  if (key === 'cells') return state.unlockedCells + '/16';
  if (key === 'margin') return 'x' + getMarginMultiplier().toFixed(1);
  if (key === 'scanner') return u.lvl === 0 ? 'OFF' : getScannerInterval().toFixed(1) + 's (≤' + getScannerMaxItemLvl() + ')';
  if (key === 'offline') return u.lvl === 0 ? 'OFF' : getOfflineCoinsPerMin() + '/m';
  return '';
}

renderUpgrades = function() {
  const list = document.getElementById('upgrades-list');
  list.innerHTML = '';
  Object.keys(state.upgrades).forEach(key => {
    const u = state.upgrades[key];
    const tr = UPG_I18N[key] || { ru: u.name, en: u.name, dRu: u.desc, dEn: u.desc };
    const isMax = u.lvl >= u.max, cost = getUpgradeCost(key);
    const btn = document.createElement('button');
    btn.className = 'upg-btn'; btn.disabled = isMax || state.coins < cost;
    btn.innerHTML =
      '<div class="upg-title">' + t(tr.ru, tr.en) + ' <span style="color:#93c5fd;">[' + u.lvl + '/' + u.max + ']</span></div>' +
      '<div class="upg-desc">' + t(tr.dRu, tr.dEn) + ' • <b style="color:#34d399;">' + getUpgradeStatLabel(key, u) + '</b></div>' +
      '<div class="upg-cost">' + (isMax ? t('МАКС.', 'MAX') : cost.toLocaleString() + ' 💰') + '</div>';
    btn.onclick = () => {
      if (state.coins < cost || isMax) return;
      audioEngine.sfxCoin(); state.coins -= cost; u.lvl++;
      if (key === 'cells') state.unlockedCells = Math.min(16, 8 + u.lvl);
      if (key === 'scanner') state.scannerCooldown = 0;
      saveGame(); renderAll();
    };
    list.appendChild(btn);
  });
};

js_cont_hook = document.getElementById('btn-continue-saved');
if (js_cont_hook) {
  const prevOnClick = js_cont_hook.onclick;
  js_cont_hook.onclick = function() {
    if (prevOnClick) prevOnClick();
    collectOfflineEarnings();
    renderAll();
  };
}
"""

js = js.replace("c.reqLvl <= 2", "c.reqLvl <= getScannerMaxItemLvl()")

if "collectOfflineEarnings" not in js:
    js += "\n" + idle_addon_js

with open("game.js", "w", encoding="utf-8") as f:
    f.write(js)

print("SUCCESS: 12 dream stages, 50-level clicker upgrades, offline income & animated UI applied!")
