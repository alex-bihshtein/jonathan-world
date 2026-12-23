(function () {
const { soundEngine, SCENES, SUB_ITEMS, UI_TEXT, renderSceneSVG } = window.JW;

const DISH_KEYS = ['cup_blue', 'cup_pink', 'bowl_green', 'plate_big'];

const state = {
  lang: 'ru', // 'ru' | 'he'
  mode: 'explore', // 'explore' | 'find'
  sceneId: 'farm',
  muted: false,
  kidLocked: true,
  lockHoldStart: 0,
  lockHoldRaf: null,
  lockNoticeTimer: null,
  toggles: {
    lamp: true,
    door: false,
    closet: false,
    wardrobe: false,
    cabinet: false,
    fridge: false,
    sink: false,
    coffee: false,
    dishwasher: 'closed', // 'closed' | 'open_dirty' | 'washing' | 'unload' | 'empty_done'
    unloadedDishes: [],
    bed: 'messy', // 'messy' | 'making' | 'made'
    foldedClothes: 0, // 0..3
    laundryStage: 'idle', // 'idle' | 'unfolded' | 'folded' | 'done'
  },
  washTimer: null,
  bedTimer: null,
  // Active drag state for Dishwasher Unload & Clothes Folding games
  drag: null,
  // Find-It game state
  findQueue: [],
  targetItem: null,
  triesOnCurrent: 0,
  celebrating: false,
  hintTimer: null,
  nextRoundTimer: null,
  toastTimer: null,
  // Calm toddler audio throttling (prevents rapid-click voice spam & cutoffs)
  lastTapTime: 0,
  lastTapId: null,
  lastAudioTime: 0,
  lastShownItem: null,
};

const els = {
  appShell: document.getElementById('app'),
  appTitle: document.getElementById('appTitle'),
  btnExplore: document.getElementById('btnExplore'),
  btnFind: document.getElementById('btnFind'),
  lblExplore: document.getElementById('lblExplore'),
  lblFind: document.getElementById('lblFind'),
  btnLangRu: document.getElementById('btnLangRu'),
  btnLangHe: document.getElementById('btnLangHe'),
  btnMute: document.getElementById('btnMute'),
  btnLock: document.getElementById('btnLock'),
  lockRingProgress: document.getElementById('lockRingProgress'),
  lockIcon: document.getElementById('lockIcon'),
  lblLock: document.getElementById('lblLock'),
  btnQuitApp: document.getElementById('btnQuitApp'),
  lblQuit: document.getElementById('lblQuit'),
  lockNotice: document.getElementById('lockNotice'),
  stageCard: document.getElementById('stageCard'),
  sceneContainer: document.getElementById('sceneContainer'),
  promptBanner: document.getElementById('promptBanner'),
  btnReplayPrompt: document.getElementById('btnReplayPrompt'),
  promptText: document.getElementById('promptText'),
  promptHintEmoji: document.getElementById('promptHintEmoji'),
  fxLayer: document.getElementById('fxLayer'),
  wordToast: document.getElementById('wordToast'),
  toastEmoji: document.getElementById('toastEmoji'),
  toastWord: document.getElementById('toastWord'),
  toastSound: document.getElementById('toastSound'),
  sceneNav: document.getElementById('sceneNav'),
};

function getCurrentScene() {
  return SCENES.find((s) => s.id === state.sceneId) || SCENES[0];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function clearTimers() {
  if (state.hintTimer) clearTimeout(state.hintTimer);
  if (state.nextRoundTimer) clearTimeout(state.nextRoundTimer);
  state.hintTimer = null;
  state.nextRoundTimer = null;
}

function renderChrome() {
  const t = UI_TEXT[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'he' ? 'rtl' : 'ltr';

  els.appTitle.textContent = t.appTitle;
  els.lblExplore.textContent = t.exploreMode;
  els.lblFind.textContent = t.findMode;

  els.btnExplore.classList.toggle('active', state.mode === 'explore');
  els.btnFind.classList.toggle('active', state.mode === 'find');
  els.btnLangRu.classList.toggle('active', state.lang === 'ru');
  els.btnLangHe.classList.toggle('active', state.lang === 'he');
  els.btnMute.textContent = state.muted ? '🔇' : '🔊';

  els.appShell.classList.toggle('is-kid-locked', state.kidLocked);
  els.btnLock.classList.toggle('is-locked', state.kidLocked);
  els.btnLock.classList.toggle('is-unlocked', !state.kidLocked);
  els.lockIcon.textContent = state.kidLocked ? '🔒' : '🔓';
  els.lblLock.textContent = state.kidLocked ? t.lockHold : t.lockNow;
  if (els.lblQuit) els.lblQuit.textContent = t.quitApp;

  const isNativeMac = Boolean(
    window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.nativeLock
  );
  els.btnQuitApp.classList.toggle('hidden', state.kidLocked || !isNativeMac);

  els.sceneNav.innerHTML = SCENES.map((scene) => {
    const isActive = scene.id === state.sceneId;
    const catLabel = scene.category === 'animals' ? t.animalsCategory : t.homeCategory;
    return `
      <button
        type="button"
        class="scene-tab ${isActive ? 'active' : ''}"
        data-scene="${scene.id}"
        style="--tab-color: ${scene.themeColor}"
      >
        <span class="scene-tab-icon" aria-hidden="true">${scene.icon}</span>
        <span class="scene-tab-text">
          <span class="scene-tab-category">${catLabel}</span>
          <span class="scene-tab-title">${scene.title[state.lang]}</span>
        </span>
      </button>
    `;
  }).join('');

  if (state.lastShownItem && !els.wordToast.classList.contains('hidden')) {
    populateToast(state.lastShownItem);
  }
}

function renderStage() {
  const scene = getCurrentScene();
  els.sceneContainer.style.backgroundColor = scene.bgAccent;
  els.sceneContainer.innerHTML = renderSceneSVG(scene.id, state.toggles, state.lang);
}

function populateToast(item) {
  state.lastShownItem = item;
  els.toastEmoji.textContent = item.emoji;
  els.toastWord.textContent = state.lang === 'he' ? item.he : item.ru;
  els.toastSound.textContent = state.lang === 'he' ? item.soundHe : item.soundRu;
}

function showWordToast(item) {
  populateToast(item);
  els.wordToast.classList.remove('hidden', 'pop-in');
  void els.wordToast.offsetWidth;
  els.wordToast.classList.add('pop-in');

  if (state.toastTimer) clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    els.wordToast.classList.add('hidden');
  }, 4600);
}

function hideWordToast() {
  if (state.toastTimer) clearTimeout(state.toastTimer);
  els.wordToast.classList.add('hidden');
}

function spawnSparkles(clientX, clientY, { celebration = false, bubbles = false } = {}) {
  const rect = els.stageCard.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;

  const symbols = bubbles
    ? ['🫧', '💧', '✨', '🫧', '⭐', '🫧']
    : celebration
      ? ['🌟', '⭐', '✨', '🎉', '💛', '🎈', '💫']
      : ['✨', '⭐', '💛', '🌟'];
  const count = celebration ? 14 : bubbles ? 12 : 6;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'sparkle';
    el.textContent = symbols[i % symbols.length];

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = (celebration || bubbles ? 82 : 52) + Math.random() * (celebration ? 72 : 36);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - (bubbles ? 36 : celebration ? 18 : 8);
    const rot = `${Math.round((Math.random() - 0.5) * 140)}deg`;

    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    el.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    el.style.setProperty('--rot', rot);

    els.fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 860);
  }
}

function animateSceneItem(itemId, animClass) {
  const group = els.sceneContainer.querySelector(`.scene-item[data-id="${itemId}"]`);
  if (!group) return;
  const visual = group.querySelector('.item-visual');
  if (!visual) return;

  els.sceneContainer.querySelectorAll('.scene-item.is-active').forEach((node) => {
    node.classList.remove('is-active');
  });

  group.classList.add('is-active');
  visual.classList.remove(animClass);
  void visual.offsetWidth;
  visual.classList.add(animClass);

  setTimeout(() => {
    group.classList.remove('is-active');
    visual.classList.remove(animClass);
  }, 820);
}

function animateSubItem(subEl) {
  if (!subEl) return;
  subEl.classList.remove('subitem-pop');
  void subEl.offsetWidth;
  subEl.classList.add('subitem-pop');
  setTimeout(() => subEl.classList.remove('subitem-pop'), 650);
}

// Smooth flying ghost helper for tap-to-put-away on iPad
function flyGhostToTarget(emoji, fromClientX, fromClientY, targetSelector, onArrive) {
  const stageRect = els.stageCard.getBoundingClientRect();
  const targetEl = els.sceneContainer.querySelector(targetSelector);
  const tRect = targetEl
    ? targetEl.getBoundingClientRect()
    : { left: stageRect.left + stageRect.width * 0.5, top: stageRect.top + stageRect.height * 0.3, width: 40, height: 40 };

  const ghost = document.createElement('span');
  ghost.className = 'drag-ghost';
  ghost.textContent = emoji;
  ghost.style.left = `${fromClientX - stageRect.left}px`;
  ghost.style.top = `${fromClientY - stageRect.top}px`;
  els.fxLayer.appendChild(ghost);

  const destX = tRect.left + tRect.width / 2 - stageRect.left;
  const destY = tRect.top + tRect.height / 2 - stageRect.top;

  requestAnimationFrame(() => {
    ghost.style.left = `${destX}px`;
    ghost.style.top = `${destY}px`;
    ghost.style.transform = 'translate(-50%, -50%) scale(0.85)';
  });

  setTimeout(() => {
    ghost.remove();
    if (onArrive) onArrive(tRect.left + tRect.width / 2, tRect.top + tRect.height / 2);
  }, 350);
}

// ================= INTERACTIVE GAME 1: DISHWASHER WASH & OFFLOAD =================
function completeDishUnload(dishKey, dropClientX, dropClientY) {
  if (state.toggles.dishwasher !== 'unload') return;
  if (state.toggles.unloadedDishes.includes(dishKey)) return;

  state.toggles.unloadedDishes = [...state.toggles.unloadedDishes, dishKey];
  state.toggles.cabinet = true;

  const allDone = state.toggles.unloadedDishes.length >= DISH_KEYS.length;
  if (allDone) {
    state.toggles.dishwasher = 'empty_done';
  }
  renderStage();
  animateSceneItem('cabinet', 'anim-bounce');
  spawnSparkles(dropClientX, dropClientY, { celebration: allDone });

  if (allDone) {
    soundEngine.playRealSfx('dishwasher_dishes', {
      onEnd: () => {
        soundEngine.playCelebration();
        soundEngine.playVoiceClip('item_all_dishes_away', { delay: 160, protect: true });
      },
    });
    showWordToast(SUB_ITEMS.all_dishes_away);
  } else {
    soundEngine.playRealSfx('dishwasher_dishes');
    showWordToast({
      ...SUB_ITEMS.dish_in,
      soundRu: `В шкафу ${state.toggles.unloadedDishes.length} из ${DISH_KEYS.length}!`,
      soundHe: `בָּאָרוֹן ${state.toggles.unloadedDishes.length} מִתּוֹךְ ${DISH_KEYS.length}!`,
    });
  }
}

function handleDishwasherExploreTap(item, action, clientX, clientY) {
  const cur = state.toggles.dishwasher || 'closed';

  if (cur === 'washing') {
    spawnSparkles(clientX, clientY, { bubbles: true });
    return;
  }

  if (action === 'close' || cur === 'empty_done') {
    state.toggles.dishwasher = 'closed';
    state.toggles.unloadedDishes = [];
    renderStage();
    animateSceneItem('dishwasher', 'anim-wobble');
    soundEngine.playRealSfx('dishwasher_open');
    showWordToast(item);
    return;
  }

  if (cur === 'closed') {
    state.toggles.dishwasher = 'open_dirty';
    state.toggles.unloadedDishes = [];
    renderStage();
    animateSceneItem('dishwasher', 'anim-wobble');
    spawnSparkles(clientX, clientY, { celebration: false });
    soundEngine.playRealSfx('dishwasher_open', {
      onEnd: () => {
        soundEngine.playVoiceClip('item_dishwasher');
      },
    });
    showWordToast(item);
    return;
  }

  if (cur === 'open_dirty' || action === 'wash') {
    state.toggles.dishwasher = 'washing';
    renderStage();
    spawnSparkles(clientX, clientY, { bubbles: true });
    soundEngine.cancelSpeech();
    soundEngine.playRealSfx('dishwasher_wash');

    showWordToast({
      ...item,
      emoji: '🫧',
      soundRu: 'Моем с пузырьками!',
      soundHe: 'שׁוֹטְפִים עִם בּוּעוֹת!',
    });

    if (state.washTimer) clearTimeout(state.washTimer);
    state.washTimer = setTimeout(() => {
      state.washTimer = null;
      if (state.sceneId !== 'kitchen') return;
      state.toggles.dishwasher = 'unload';
      state.toggles.unloadedDishes = [];
      state.toggles.cabinet = true; // Automatically swing open the Kitchen Closet for offloading!
      renderStage();
      animateSceneItem('dishwasher', 'anim-bounce');
      const rect = els.stageCard.getBoundingClientRect();
      spawnSparkles(rect.left + rect.width * 0.36, rect.top + rect.height * 0.72, {
        celebration: true,
      });
      soundEngine.playSparkleClean();
      soundEngine.playVoiceClip('item_dishes_clean', { delay: 180, protect: true });
      showWordToast(SUB_ITEMS.dishes_clean);
    }, 1750);
    return;
  }

  if (cur === 'unload') {
    // Tapping the unload hint pill auto-offloads the next clean dish so even young toddlers never get stuck!
    const nextDish = DISH_KEYS.find((k) => !state.toggles.unloadedDishes.includes(k));
    if (nextDish) {
      const emojiMap = { cup_blue: '🥤', cup_pink: '☕', bowl_green: '🥣', plate_big: '🍽️' };
      flyGhostToTarget(emojiMap[nextDish] || '🍽️', clientX, clientY, '[data-drop-zone="cabinet"]', (dx, dy) => {
        completeDishUnload(nextDish, dx, dy);
      });
    }
  }
}

// ================= INTERACTIVE GAME 2: MAKE THE BED =================
function handleBedExploreTap(item, clientX, clientY) {
  const cur = state.toggles.bed || 'messy';

  if (cur === 'making') {
    spawnSparkles(clientX, clientY, { celebration: false });
    return;
  }

  if (cur === 'made') {
    state.toggles.bed = 'messy';
    renderStage();
    animateSceneItem('bed', 'anim-bounce');
    spawnSparkles(clientX, clientY, { celebration: false });
    soundEngine.playRealSfx('bed_make', {
      onEnd: () => {
        soundEngine.playVoiceClip('item_bed');
      },
    });
    showWordToast(item);
    return;
  }

  state.toggles.bed = 'making';
  renderStage();
  spawnSparkles(clientX, clientY, { celebration: false });
  soundEngine.cancelSpeech();
  soundEngine.playRealSfx('bed_make');

  showWordToast({
    ...item,
    soundRu: 'Заправляем кровать!',
    soundHe: 'מְסַדְּרִים אֶת הַמִּטָּה!',
  });

  if (state.bedTimer) clearTimeout(state.bedTimer);
  state.bedTimer = setTimeout(() => {
    state.bedTimer = null;
    if (state.sceneId !== 'home') return;
    state.toggles.bed = 'made';
    renderStage();
    animateSceneItem('bed', 'anim-bounce');
    const rect = els.stageCard.getBoundingClientRect();
    spawnSparkles(rect.left + rect.width * 0.58, rect.top + rect.height * 0.56, {
      celebration: true,
    });
    soundEngine.playSparkleClean();
    soundEngine.playVoiceClip('item_bed_made', { delay: 180, protect: true });
    showWordToast(SUB_ITEMS.bed_made);
  }, 1300);
}

// ================= INTERACTIVE GAME 3: STEP-BY-STEP FOLD CLOTHES & PUT IN CLOSET =================
function handleLaundryBasketTap(clientX, clientY) {
  const cur = Number(state.toggles.foldedClothes || 0);

  if (cur >= 3 || state.toggles.laundryStage === 'done') {
    // Refill basket for a brand-new folding game!
    state.toggles.foldedClothes = 0;
    state.toggles.laundryStage = 'unfolded';
    state.toggles.wardrobe = true;
    renderStage();
    spawnSparkles(clientX, clientY, { celebration: false });
    soundEngine.playRealSfx('cloth_fold', {
      onEnd: () => soundEngine.playVoiceClip('item_laundry'),
    });
    showWordToast(SUB_ITEMS.fold_one);
    return;
  }

  if (state.toggles.laundryStage === 'idle') {
    // Open Bedroom Closet & lay the first unfolded garment on the Folding Mat!
    state.toggles.wardrobe = true;
    state.toggles.laundryStage = 'unfolded';
    renderStage();
    const basket = els.sceneContainer.querySelector('.laundry-basket');
    if (basket) {
      basket.classList.add('basket-pop');
      setTimeout(() => basket.classList.remove('basket-pop'), 560);
    }
    spawnSparkles(clientX, clientY, { celebration: false });
    soundEngine.playRealSfx('cloth_fold', {
      onEnd: () => soundEngine.playVoiceClip('item_fold_one'),
    });
    showWordToast(SUB_ITEMS.fold_one);
  }
}

function foldCurrentGarment(clientX, clientY) {
  if (state.toggles.laundryStage !== 'unfolded') return;
  state.toggles.laundryStage = 'folded';
  state.toggles.wardrobe = true;
  renderStage();
  spawnSparkles(clientX, clientY, { celebration: false });
  soundEngine.playRealSfx('cloth_fold', {
    onEnd: () => soundEngine.playVoiceClip('item_put_in_closet'),
  });
  showWordToast(SUB_ITEMS.put_in_closet);
}

function placeFoldedGarmentInCloset(dropClientX, dropClientY) {
  if (state.toggles.laundryStage !== 'folded') return;

  state.toggles.wardrobe = true;
  state.toggles.foldedClothes = Math.min(3, Number(state.toggles.foldedClothes || 0) + 1);
  const allDone = state.toggles.foldedClothes >= 3;
  state.toggles.laundryStage = allDone ? 'done' : 'unfolded';
  renderStage();

  const stackEl = els.sceneContainer.querySelector('.closet-subitem[data-subid="clothes_folded"]');
  if (stackEl) animateSubItem(stackEl);
  spawnSparkles(dropClientX, dropClientY, { celebration: allDone });

  if (allDone) {
    soundEngine.playRealSfx('cloth_fold', {
      onEnd: () => {
        soundEngine.playCelebration();
        soundEngine.playVoiceClip('item_clothes_folded', { delay: 160, protect: true });
      },
    });
    showWordToast(SUB_ITEMS.clothes_folded);
  } else {
    soundEngine.playRealSfx('cloth_fold');
    showWordToast({
      ...SUB_ITEMS.fold_one,
      soundRu: `В шкафу ${state.toggles.foldedClothes} из 3!`,
      soundHe: `בָּאָרוֹן ${state.toggles.foldedClothes} מִתּוֹךְ 3!`,
    });
  }
}

// ================= INTERACTIVE DRAG-AND-DROP ENGINE (iPad Touch + Mouse) =================
function startGameDrag(kind, payload, emoji, startX, startY) {
  const stageRect = els.stageCard.getBoundingClientRect();
  const ghost = document.createElement('span');
  ghost.className = 'drag-ghost is-dragging';
  ghost.textContent = emoji;
  ghost.style.left = `${startX - stageRect.left}px`;
  ghost.style.top = `${startY - stageRect.top}px`;
  ghost.style.opacity = '0';
  els.fxLayer.appendChild(ghost);

  state.drag = {
    kind, // 'dish' | 'garment'
    payload,
    emoji,
    startX,
    startY,
    moved: false,
    ghost,
  };
}

function handleDragMove(e) {
  if (!state.drag) return;
  const dx = e.clientX - state.drag.startX;
  const dy = e.clientY - state.drag.startY;
  if (!state.drag.moved && Math.hypot(dx, dy) > 14) {
    state.drag.moved = true;
    state.drag.ghost.style.opacity = '1';
  }
  if (!state.drag.moved) return;

  const stageRect = els.stageCard.getBoundingClientRect();
  state.drag.ghost.style.left = `${e.clientX - stageRect.left}px`;
  state.drag.ghost.style.top = `${e.clientY - stageRect.top}px`;

  const zoneSelector = state.drag.kind === 'dish' ? '[data-drop-zone="cabinet"]' : '[data-drop-zone="wardrobe"]';
  const zone = els.sceneContainer.querySelector(zoneSelector);
  let over = false;
  if (zone) {
    const r = zone.getBoundingClientRect();
    const pad = 55; // Generous toddler drop forgiveness!
    over = e.clientX >= r.left - pad && e.clientX <= r.right + pad && e.clientY >= r.top - pad && e.clientY <= r.bottom + pad;
  }
  els.stageCard.classList.toggle('drop-active', over);
}

function handleDragEnd(e) {
  if (!state.drag) return;
  const d = state.drag;
  state.drag = null;
  els.stageCard.classList.remove('drop-active');
  d.ghost.remove();

  const zoneSelector = d.kind === 'dish' ? '[data-drop-zone="cabinet"]' : '[data-drop-zone="wardrobe"]';
  const zone = els.sceneContainer.querySelector(zoneSelector);

  if (!d.moved) {
    // Quick tap -> smoothly fly piece straight into the target closet!
    flyGhostToTarget(d.emoji, e.clientX, e.clientY, zoneSelector, (tx, ty) => {
      if (d.kind === 'dish') completeDishUnload(d.payload, tx, ty);
      else placeFoldedGarmentInCloset(tx, ty);
    });
    return;
  }

  // Dragged -> check generous drop zone around target closet!
  if (zone) {
    const r = zone.getBoundingClientRect();
    const pad = 80;
    const hit = e.clientX >= r.left - pad && e.clientX <= r.right + pad && e.clientY >= r.top - pad && e.clientY <= r.bottom + pad;
    if (hit) {
      if (d.kind === 'dish') completeDishUnload(d.payload, e.clientX, e.clientY);
      else placeFoldedGarmentInCloset(e.clientX, e.clientY);
      return;
    }
  }
  // If dragged partway toward target (at least 70px upward for dishes, or 70px left for clothes), help it finish!
  if (d.kind === 'dish' && e.clientY < d.startY - 70) {
    flyGhostToTarget(d.emoji, e.clientX, e.clientY, zoneSelector, (tx, ty) => completeDishUnload(d.payload, tx, ty));
  } else if (d.kind === 'garment' && e.clientX < d.startX - 70) {
    flyGhostToTarget(d.emoji, e.clientX, e.clientY, zoneSelector, (tx, ty) => placeFoldedGarmentInCloset(tx, ty));
  }
}

// ================= INTERACTIVE CLOSET / FRIDGE SUB-ITEMS =================
function handleSubItemTap(subId, subEl, clientX, clientY) {
  const now = performance.now();
  if (now - state.lastAudioTime < 420) return;
  state.lastAudioTime = now;

  const sub = SUB_ITEMS[subId];
  if (!sub) return;

  animateSubItem(subEl);
  spawnSparkles(clientX, clientY, { celebration: false });
  showWordToast(sub);
  if (soundEngine.isVoiceProtected()) return;
  soundEngine.cancelSpeech();
  soundEngine.playItemSound(sub.sfx || 'pop', {
    onEnd: () => {
      soundEngine.playVoiceClip(`item_${sub.id}`);
    },
  });
}

// ================= FIND-IT GENTLE GAME LOGIC =================
function clearHints() {
  els.promptHintEmoji.classList.add('hidden');
  els.sceneContainer.querySelectorAll('.scene-item.is-hinted').forEach((node) => {
    node.classList.remove('is-hinted');
  });
}

function revealGentleHint() {
  if (!state.targetItem || state.mode !== 'find') return;
  els.promptHintEmoji.textContent = state.targetItem.emoji;
  els.promptHintEmoji.classList.remove('hidden');

  const targetEl = els.sceneContainer.querySelector(
    `.scene-item[data-id="${state.targetItem.id}"]`
  );
  if (targetEl) {
    targetEl.classList.add('is-hinted');
  }
}

function scheduleHintTimer() {
  if (state.hintTimer) clearTimeout(state.hintTimer);
  state.hintTimer = setTimeout(() => {
    revealGentleHint();
  }, 6500);
}

function getPromptSentence(item) {
  const t = UI_TEXT[state.lang];
  const question = state.lang === 'he' ? item.promptHe : item.promptRu;
  return `${t.promptPrefix}${question}`;
}

function speakCurrentPrompt(delay = 120) {
  if (!state.targetItem) return;
  soundEngine.playVoiceClip(`find_${state.targetItem.id}`, { delay });
}

function startFindRound({ speak = true } = {}) {
  clearTimers();
  clearHints();
  state.celebrating = false;
  state.triesOnCurrent = 0;

  const scene = getCurrentScene();
  if (!state.findQueue.length) {
    state.findQueue = shuffle(scene.items.map((it) => it.id));
    if (state.targetItem && state.findQueue[0] === state.targetItem.id && state.findQueue.length > 1) {
      const first = state.findQueue.shift();
      state.findQueue.push(first);
    }
  }

  const nextId = state.findQueue.shift();
  state.targetItem = scene.items.find((it) => it.id === nextId) || scene.items[0];

  els.promptText.textContent = getPromptSentence(state.targetItem);
  els.promptBanner.classList.remove('hidden');

  if (speak) {
    speakCurrentPrompt(160);
  }
  scheduleHintTimer();
}

function handleItemTap(item, clientX, clientY, action = null) {
  const now = performance.now();
  // Prevent excited double/triple-tapping on the same item from cutting off its voice/sound!
  if (state.lastTapId === item.id && now - state.lastTapTime < 750) {
    return;
  }
  // Global calm audio throttle across rapid mashing
  if (now - state.lastAudioTime < 400 && item.interactiveType !== 'dishwasher') {
    return;
  }
  state.lastTapId = item.id;
  state.lastTapTime = now;
  state.lastAudioTime = now;

  if (state.celebrating) return;

  // Special multi-stage interactive Dishwasher & Bed in Explore Mode
  if (item.interactiveType === 'dishwasher' && state.mode === 'explore') {
    handleDishwasherExploreTap(item, action, clientX, clientY);
    return;
  }
  if (item.interactiveType === 'bed' && state.mode === 'explore') {
    handleBedExploreTap(item, clientX, clientY);
    return;
  }

  // Toggle interactive room props (Closets, Cabinets, Fridge, Sink, Coffee, Lamp, Door)
  const openableContainers = new Set(['closet', 'wardrobe', 'cabinet', 'fridge']);
  if (item.toggleState) {
    if (
      state.mode === 'explore' &&
      openableContainers.has(item.id) &&
      state.toggles[item.id] === true &&
      action !== 'close'
    ) {
      // Quietly keep open closets open when tapping interior background (no voice spam!)
      return;
    }
    state.toggles[item.id] = action === 'close' ? false : !state.toggles[item.id];
    renderStage();
    if (state.mode === 'find' && state.triesOnCurrent >= 1) {
      revealGentleHint();
    }
  } else if (item.interactiveType === 'dishwasher') {
    state.toggles.dishwasher = state.toggles.dishwasher === 'closed' ? 'open_dirty' : 'empty_done';
    renderStage();
  } else if (item.interactiveType === 'bed') {
    state.toggles.bed = 'made';
    renderStage();
  }

  animateSceneItem(item.id, item.anim);
  showWordToast(item);

  if (state.mode === 'explore') {
    spawnSparkles(clientX, clientY, { celebration: false });
    if (soundEngine.isVoiceProtected()) return;
    soundEngine.cancelSpeech();
    soundEngine.playItemSound(item.id, {
      onEnd: () => {
        soundEngine.playVoiceClip(`item_${item.id}`, { delay: 60 });
      },
    });
    return;
  }

  // ---- FIND-IT MODE ----
  if (!state.targetItem) {
    startFindRound({ speak: true });
    return;
  }

  if (item.id === state.targetItem.id) {
    state.celebrating = true;
    clearTimers();
    clearHints();
    spawnSparkles(clientX, clientY, { celebration: true });

    soundEngine.cancelSpeech({ force: true });
    soundEngine.playItemSound(item.id, {
      onEnd: () => {
        soundEngine.playCelebration();
        soundEngine.playVoiceClip(`praise_${item.id}`, {
          delay: 180,
          protect: true,
          onEnd: () => {
            state.nextRoundTimer = setTimeout(() => {
              if (state.mode === 'find') {
                startFindRound({ speak: true });
              }
            }, 850);
          },
        });
      },
    });
  } else {
    state.triesOnCurrent += 1;
    spawnSparkles(clientX, clientY, { celebration: false });
    revealGentleHint();
    scheduleHintTimer();

    if (soundEngine.isVoiceProtected()) return;
    soundEngine.cancelSpeech();
    soundEngine.playItemSound(item.id, {
      onEnd: () => {
        soundEngine.playVoiceSequence([`item_${item.id}`, `now_${state.targetItem.id}`], {
          delay: 90,
        });
      },
    });
  }
}

function hasNativeLockBridge() {
  return Boolean(
    window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.nativeLock
  );
}

function showLockNotice(msg) {
  if (!els.lockNotice) return;
  els.lockNotice.textContent = msg;
  els.lockNotice.classList.remove('hidden');
  if (state.lockNoticeTimer) clearTimeout(state.lockNoticeTimer);
  state.lockNoticeTimer = setTimeout(() => {
    els.lockNotice.classList.add('hidden');
  }, 2600);
}

function nudgeLockBadge() {
  els.btnLock.classList.remove('nudge-shake');
  void els.btnLock.offsetWidth;
  els.btnLock.classList.add('nudge-shake');
  showLockNotice(UI_TEXT[state.lang].lockNotice);
}

function setKidLocked(locked, { notifyNative = true, showBanner = true } = {}) {
  state.kidLocked = locked;
  els.lockRingProgress.style.strokeDashoffset = '97.4';
  renderChrome();

  if (notifyNative && hasNativeLockBridge()) {
    window.webkit.messageHandlers.nativeLock.postMessage({
      action: 'setLocked',
      locked,
    });
  } else if (!hasNativeLockBridge()) {
    if (locked && document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!locked && document.exitFullscreen && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }

  if (showBanner) {
    showLockNotice(locked ? UI_TEXT[state.lang].lockNotice : UI_TEXT[state.lang].unlockedNotice);
  }
}

window.JW.syncLockFromNative = function (locked) {
  setKidLocked(Boolean(locked), { notifyNative: false, showBanner: true });
};

// ================= EVENT LISTENERS =================
function bindEvents() {
  els.sceneContainer.addEventListener('pointerdown', (e) => {
    // 1. Dishwasher Unloading Game: drag or tap any clean dish out of the dishwasher!
    const dishEl = e.target.closest('.unload-dish');
    if (dishEl && state.mode === 'explore') {
      e.preventDefault();
      startGameDrag('dish', dishEl.dataset.dish, dishEl.dataset.emoji || '🍽️', e.clientX, e.clientY);
      return;
    }

    // 2. Step-by-Step Clothes Folding Mat: Step 1 (Fold!) or Step 2 (Drag/Tap into Closet!)
    const foldPiece = e.target.closest('.folding-piece');
    if (foldPiece && state.mode === 'explore') {
      e.preventDefault();
      const foldAction = foldPiece.dataset.foldAction;
      if (foldAction === 'fold') {
        foldCurrentGarment(e.clientX, e.clientY);
      } else if (foldAction === 'put_away') {
        startGameDrag('garment', 'garment', foldPiece.dataset.emoji || '👕', e.clientX, e.clientY);
      }
      return;
    }

    // 3. Laundry Basket: start or refill the folding game!
    const basketEl = e.target.closest('.laundry-basket');
    if (basketEl && state.mode === 'explore') {
      e.preventDefault();
      handleLaundryBasketTap(e.clientX, e.clientY);
      return;
    }

    // 4. Closet / Fridge / Cabinet sub-items
    const subEl = e.target.closest('.closet-subitem');
    if (subEl && state.mode === 'explore') {
      e.preventDefault();
      handleSubItemTap(subEl.dataset.subid, subEl, e.clientX, e.clientY);
      return;
    }

    // 5. Explicit action buttons (Wash, Close, Make Bed, etc.)
    const actionBtn = e.target.closest('.item-action-btn');
    const action = actionBtn ? actionBtn.dataset.action : null;

    const group = e.target.closest('.scene-item');
    if (!group) return;
    e.preventDefault();

    const itemId = group.dataset.id;
    const scene = getCurrentScene();
    const item = scene.items.find((it) => it.id === itemId);
    if (!item) return;

    handleItemTap(item, e.clientX, e.clientY, action);
  });

  window.addEventListener('pointermove', handleDragMove);
  window.addEventListener('pointerup', handleDragEnd);
  window.addEventListener('pointercancel', handleDragEnd);

  // Tapping the floating word card replays the item's sound & spoken word (throttled)
  els.wordToast.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const now = performance.now();
    if (now - state.lastAudioTime < 750) return;
    state.lastAudioTime = now;

    const item = state.lastShownItem;
    if (!item || soundEngine.isVoiceProtected()) return;
    if (item.anim) animateSceneItem(item.id, item.anim);
    soundEngine.cancelSpeech();
    soundEngine.playItemSound(item.sfx || item.id, {
      onEnd: () => {
        soundEngine.playVoiceClip(`item_${item.id}`, { delay: 60 });
      },
    });
  });

  els.btnReplayPrompt.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    revealGentleHint();
    speakCurrentPrompt(80);
  });

  // Bottom World Navigation (quiet, no noisy click beeps!)
  els.sceneNav.addEventListener('pointerdown', (e) => {
    const tab = e.target.closest('.scene-tab');
    if (!tab) return;
    e.preventDefault();
    const nextSceneId = tab.dataset.scene;
    if (!nextSceneId || nextSceneId === state.sceneId) return;

    if (state.washTimer) {
      clearTimeout(state.washTimer);
      state.washTimer = null;
      if (state.toggles.dishwasher === 'washing') {
        state.toggles.dishwasher = 'unload';
        state.toggles.cabinet = true;
      }
    }
    if (state.bedTimer) {
      clearTimeout(state.bedTimer);
      state.bedTimer = null;
      if (state.toggles.bed === 'making') {
        state.toggles.bed = 'made';
      }
    }

    state.sceneId = nextSceneId;
    state.findQueue = [];
    state.targetItem = null;
    hideWordToast();
    soundEngine.cancelAll({ force: true });

    renderChrome();
    renderStage();

    if (state.mode === 'find') {
      startFindRound({ speak: true });
    } else {
      const scene = getCurrentScene();
      soundEngine.playVoiceClip(`scene_${scene.id}`, { delay: 100 });
    }
  });

  els.btnExplore.addEventListener('click', () => {
    if (state.kidLocked) return nudgeLockBadge();
    if (state.mode === 'explore') return;
    state.mode = 'explore';
    clearTimers();
    clearHints();
    state.celebrating = false;
    els.promptBanner.classList.add('hidden');
    renderChrome();
  });

  els.btnFind.addEventListener('click', () => {
    if (state.kidLocked) return nudgeLockBadge();
    if (state.mode === 'find') return;
    state.mode = 'find';
    hideWordToast();
    renderChrome();
    startFindRound({ speak: true });
  });

  const switchLanguage = (lang) => {
    if (state.kidLocked) return nudgeLockBadge();
    if (state.lang === lang) return;
    state.lang = lang;
    soundEngine.setLanguage(lang);
    renderChrome();
    renderStage();

    if (state.mode === 'find' && state.targetItem) {
      els.promptText.textContent = getPromptSentence(state.targetItem);
      speakCurrentPrompt(140);
    } else {
      const scene = getCurrentScene();
      soundEngine.playVoiceClip(`scene_${scene.id}`, { delay: 120 });
    }
  };

  els.btnLangRu.addEventListener('click', () => switchLanguage('ru'));
  els.btnLangHe.addEventListener('click', () => switchLanguage('he'));

  els.btnMute.addEventListener('click', () => {
    if (state.kidLocked) return nudgeLockBadge();
    state.muted = !state.muted;
    soundEngine.setMuted(state.muted);
    renderChrome();
  });

  const HOLD_MS = 1800;
  const CIRCUMFERENCE = 97.4;

  const cancelLockHold = () => {
    if (state.lockHoldRaf) {
      cancelAnimationFrame(state.lockHoldRaf);
      state.lockHoldRaf = null;
    }
    state.lockHoldStart = 0;
    els.lockRingProgress.style.strokeDashoffset = `${CIRCUMFERENCE}`;
  };

  els.btnLock.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (!state.kidLocked) {
      setKidLocked(true);
      return;
    }

    state.lockHoldStart = performance.now();
    const tick = (now) => {
      if (!state.lockHoldStart) return;
      const elapsed = now - state.lockHoldStart;
      const progress = Math.min(1, elapsed / HOLD_MS);
      els.lockRingProgress.style.strokeDashoffset = `${CIRCUMFERENCE * (1 - progress)}`;
      if (progress >= 1) {
        cancelLockHold();
        setKidLocked(false);
        return;
      }
      state.lockHoldRaf = requestAnimationFrame(tick);
    };
    state.lockHoldRaf = requestAnimationFrame(tick);
  });

  ['pointerup', 'pointercancel', 'pointerleave'].forEach((evtName) => {
    els.btnLock.addEventListener(evtName, () => {
      if (state.kidLocked && state.lockHoldStart) {
        const held = performance.now() - state.lockHoldStart;
        cancelLockHold();
        if (held < HOLD_MS) {
          showLockNotice(UI_TEXT[state.lang].lockNotice);
        }
      }
    });
  });

  els.btnQuitApp.addEventListener('click', () => {
    if (hasNativeLockBridge()) {
      window.webkit.messageHandlers.nativeLock.postMessage({ action: 'quit' });
    }
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setKidLocked(!state.kidLocked);
    }
  });

  window.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });
}

function init() {
  soundEngine.setLanguage(state.lang);
  renderChrome();
  renderStage();
  bindEvents();
}

window.JW.appState = state;
window.JW.forceFindTarget = function (itemId) {
  const scene = getCurrentScene();
  const item = scene.items.find((it) => it.id === itemId);
  if (!item) return;
  clearTimers();
  clearHints();
  state.mode = 'find';
  state.celebrating = false;
  state.triesOnCurrent = 0;
  state.targetItem = item;
  renderChrome();
  els.promptText.textContent = getPromptSentence(item);
  els.promptBanner.classList.remove('hidden');
};
init();
})();
