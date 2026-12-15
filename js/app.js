(function () {
const { soundEngine, SCENES, UI_TEXT, renderSceneSVG } = window.JW;

const state = {
  lang: 'en', // 'en' | 'he'
  mode: 'explore', // 'explore' | 'find'
  sceneId: 'farm',
  muted: false,
  kidLocked: true, // Default ON so Jonathan cannot accidentally exit or change settings!
  lockHoldStart: 0,
  lockHoldRaf: null,
  lockNoticeTimer: null,
  toggles: {
    lamp: true,
    door: false,
  },
  // Find-It game state
  findQueue: [],
  targetItem: null,
  triesOnCurrent: 0,
  celebrating: false,
  hintTimer: null,
  nextRoundTimer: null,
  toastTimer: null,
  lastTapTime: 0,
  lastTapId: null,
  lastShownItem: null,
};

// DOM Elements
const els = {
  appShell: document.getElementById('app'),
  appTitle: document.getElementById('appTitle'),
  btnExplore: document.getElementById('btnExplore'),
  btnFind: document.getElementById('btnFind'),
  lblExplore: document.getElementById('lblExplore'),
  lblFind: document.getElementById('lblFind'),
  btnLangEn: document.getElementById('btnLangEn'),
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

// Render top labels, RTL/LTR direction, and bottom world tabs
function renderChrome() {
  const t = UI_TEXT[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'he' ? 'rtl' : 'ltr';

  els.appTitle.textContent = t.appTitle;
  els.lblExplore.textContent = t.exploreMode;
  els.lblFind.textContent = t.findMode;

  els.btnExplore.classList.toggle('active', state.mode === 'explore');
  els.btnFind.classList.toggle('active', state.mode === 'find');
  els.btnLangEn.classList.toggle('active', state.lang === 'en');
  els.btnLangHe.classList.toggle('active', state.lang === 'he');
  els.btnMute.textContent = state.muted ? '🔇' : '🔊';

  // Toddler Lock UI state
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

  // Bottom scene tabs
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

  // Update visible toast language if open
  if (state.lastShownItem && !els.wordToast.classList.contains('hidden')) {
    populateToast(state.lastShownItem);
  }
}

function renderStage() {
  const scene = getCurrentScene();
  els.sceneContainer.style.backgroundColor = scene.bgAccent;
  els.sceneContainer.innerHTML = renderSceneSVG(scene.id, state.toggles);
}

function populateToast(item) {
  state.lastShownItem = item;
  els.toastEmoji.textContent = item.emoji;
  els.toastWord.textContent = state.lang === 'he' ? item.he : item.en;
  els.toastSound.textContent = state.lang === 'he' ? item.soundHe : item.soundEn;
}

function showWordToast(item) {
  populateToast(item);
  els.wordToast.classList.remove('hidden', 'pop-in');
  // Force reflow to restart pop animation cleanly
  void els.wordToast.offsetWidth;
  els.wordToast.classList.add('pop-in');

  if (state.toastTimer) clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    els.wordToast.classList.add('hidden');
  }, 4400);
}

function hideWordToast() {
  if (state.toastTimer) clearTimeout(state.toastTimer);
  els.wordToast.classList.add('hidden');
}

// Spawn cheerful sparkles or celebration confetti at tap location
function spawnSparkles(clientX, clientY, { celebration = false } = {}) {
  const rect = els.stageCard.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;

  const symbols = celebration
    ? ['🌟', '⭐', '✨', '🎉', '💛', '🎈', '💫']
    : ['✨', '⭐', '💛', '🌟'];
  const count = celebration ? 14 : 6;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'sparkle';
    el.textContent = symbols[i % symbols.length];

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = (celebration ? 85 : 52) + Math.random() * (celebration ? 75 : 34);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - (celebration ? 18 : 8);
    const rot = `${Math.round((Math.random() - 0.5) * 140)}deg`;

    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    el.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    el.style.setProperty('--rot', rot);

    els.fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 820);
  }
}

function animateSceneItem(itemId, animClass) {
  const group = els.sceneContainer.querySelector(`.scene-item[data-id="${itemId}"]`);
  if (!group) return;
  const visual = group.querySelector('.item-visual');
  if (!visual) return;

  // Clear previous active classes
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
  const question = state.lang === 'he' ? item.promptHe : item.promptEn;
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
    // Avoid picking the exact same item twice in a row on reshuffle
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

function handleItemTap(item, clientX, clientY) {
  const now = performance.now();
  // Guard against ultra-fast palm bounce (<180ms on the exact same item)
  if (state.lastTapId === item.id && now - state.lastTapTime < 180) {
    return;
  }
  state.lastTapId = item.id;
  state.lastTapTime = now;

  if (state.celebrating) return;

  // Toggle interactive room props (Lamp light, Door peekaboo)
  if (item.toggleState) {
    state.toggles[item.id] = !state.toggles[item.id];
    renderStage();
    if (state.mode === 'find' && state.triesOnCurrent >= 1) {
      revealGentleHint();
    }
  }

  // Always reward the tap immediately with animation, sound effect & word card
  animateSceneItem(item.id, item.anim);
  soundEngine.playItemSound(item.id);
  showWordToast(item);

  if (state.mode === 'explore') {
    spawnSparkles(clientX, clientY, { celebration: false });
    soundEngine.playVoiceClip(`item_${item.id}`, { delay: 220 });
    return;
  }

  // ---- FIND-IT MODE ----
  if (!state.targetItem) {
    startFindRound({ speak: true });
    return;
  }

  if (item.id === state.targetItem.id) {
    // Found it!
    state.celebrating = true;
    clearTimers();
    clearHints();
    spawnSparkles(clientX, clientY, { celebration: true });
    setTimeout(() => soundEngine.playCelebration(), 160);

    soundEngine.playVoiceClip(`praise_${item.id}`, {
      delay: 280,
      onEnd: () => {
        state.nextRoundTimer = setTimeout(() => {
          if (state.mode === 'find') {
            startFindRound({ speak: true });
          }
        }, 750);
      },
    });
  } else {
    // Gentle zero-failure acknowledgment + helpful golden hint pulse
    state.triesOnCurrent += 1;
    spawnSparkles(clientX, clientY, { celebration: false });
    revealGentleHint();
    scheduleHintTimer();

    soundEngine.playVoiceSequence([`item_${item.id}`, `now_${state.targetItem.id}`], {
      delay: 240,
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
    // Web / iPad Safari Fullscreen best-effort
    if (locked && document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!locked && document.exitFullscreen && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }

  if (showBanner) {
    soundEngine.playGentleNudge();
    showLockNotice(locked ? UI_TEXT[state.lang].lockNotice : UI_TEXT[state.lang].unlockedNotice);
  }
}

// Allow native macOS Swift menu/shortcut (Cmd+Shift+L) to sync lock state
window.JW.syncLockFromNative = function (locked) {
  setKidLocked(Boolean(locked), { notifyNative: false, showBanner: true });
};

// ================= EVENT LISTENERS =================
function bindEvents() {
  // Immediate toddler-friendly pointerdown on scene items
  els.sceneContainer.addEventListener('pointerdown', (e) => {
    const group = e.target.closest('.scene-item');
    if (!group) return;
    e.preventDefault();

    const itemId = group.dataset.id;
    const scene = getCurrentScene();
    const item = scene.items.find((it) => it.id === itemId);
    if (!item) return;

    handleItemTap(item, e.clientX, e.clientY);
  });

  // Tapping the floating word card replays the item's sound & spoken word
  els.wordToast.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const item = state.lastShownItem;
    if (!item) return;
    animateSceneItem(item.id, item.anim);
    soundEngine.playItemSound(item.id);
    soundEngine.playVoiceClip(`item_${item.id}`, { delay: 200 });
  });

  // Replay Find-It prompt button
  els.btnReplayPrompt.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    soundEngine.playGentleNudge();
    revealGentleHint();
    speakCurrentPrompt(100);
  });

  // Bottom World Navigation
  els.sceneNav.addEventListener('pointerdown', (e) => {
    const tab = e.target.closest('.scene-tab');
    if (!tab) return;
    e.preventDefault();
    const nextSceneId = tab.dataset.scene;
    if (!nextSceneId || nextSceneId === state.sceneId) return;

    state.sceneId = nextSceneId;
    state.findQueue = [];
    state.targetItem = null;
    hideWordToast();
    soundEngine.playPop();

    renderChrome();
    renderStage();

    if (state.mode === 'find') {
      startFindRound({ speak: true });
    } else {
      const scene = getCurrentScene();
      soundEngine.playVoiceClip(`scene_${scene.id}`, { delay: 120 });
    }
  });

  // Mode Switch: Explore vs Find It (protected when Kid Lock is ON)
  els.btnExplore.addEventListener('click', () => {
    if (state.kidLocked) return nudgeLockBadge();
    if (state.mode === 'explore') return;
    state.mode = 'explore';
    clearTimers();
    clearHints();
    state.celebrating = false;
    els.promptBanner.classList.add('hidden');
    soundEngine.playPop();
    renderChrome();
  });

  els.btnFind.addEventListener('click', () => {
    if (state.kidLocked) return nudgeLockBadge();
    if (state.mode === 'find') return;
    state.mode = 'find';
    hideWordToast();
    soundEngine.playPop();
    renderChrome();
    startFindRound({ speak: true });
  });

  // Language Switch: EN / HE (protected when Kid Lock is ON)
  const switchLanguage = (lang) => {
    if (state.kidLocked) return nudgeLockBadge();
    if (state.lang === lang) return;
    state.lang = lang;
    soundEngine.setLanguage(lang);
    soundEngine.playPop();
    renderChrome();

    if (state.mode === 'find' && state.targetItem) {
      els.promptText.textContent = getPromptSentence(state.targetItem);
      speakCurrentPrompt(140);
    } else {
      const scene = getCurrentScene();
      soundEngine.playVoiceClip(`scene_${scene.id}`, { delay: 120 });
    }
  };

  els.btnLangEn.addEventListener('click', () => switchLanguage('en'));
  els.btnLangHe.addEventListener('click', () => switchLanguage('he'));

  // Mute Toggle (protected when Kid Lock is ON)
  els.btnMute.addEventListener('click', () => {
    if (state.kidLocked) return nudgeLockBadge();
    state.muted = !state.muted;
    soundEngine.setMuted(state.muted);
    renderChrome();
    if (!state.muted) {
      soundEngine.playPop();
    }
  });

  // Parent Hold-2s-to-Unlock / 1-Tap-to-Lock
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
      // Instant 1-tap re-lock!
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

  // Parent Exit Button (when unlocked in Mac app)
  els.btnQuitApp.addEventListener('click', () => {
    if (hasNativeLockBridge()) {
      window.webkit.messageHandlers.nativeLock.postMessage({ action: 'quit' });
    }
  });

  // Parent Keyboard Shortcut: Cmd+Shift+L toggles Lock
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setKidLocked(!state.kidLocked);
    }
  });

  // Prevent accidental right-click / long-press context menu on tablet/touch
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
