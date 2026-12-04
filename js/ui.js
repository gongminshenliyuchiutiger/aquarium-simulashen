import { AquariumAudio } from "./audio.js";
import { AquariumEngine } from "./aquarium.js";
import { FISH_SPECIES, generateFishThumbnails, generateExtra3DThumbnails } from "./aquarium-models.js";
import { AlgaeCleaner } from "./algae.js";
import { I18N } from "./i18n.js";

const LANG_STORAGE_KEY = "aquarium_simulashen_lang";

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("aquarium-container");
  const audio = new AquariumAudio();

  // 語系狀態（預設繁體中文，記住使用者上次切換）
  let currentLang = localStorage.getItem(LANG_STORAGE_KEY) === "en" ? "en" : "zh";

  function t(key, vars = {}) {
    const dict = I18N[currentLang] || I18N.zh;
    let str = dict[key] ?? I18N.zh[key] ?? key;
    Object.entries(vars).forEach(([k, v]) => {
      str = str.replaceAll(`{${k}}`, String(v));
    });
    return str;
  }

  // DOM 統計節點
  const statFish = document.getElementById("stat-fish-count");
  const statDecor = document.getElementById("stat-decor-count");
  const statTemp = document.getElementById("stat-temp");
  const statFood = document.getElementById("stat-food-count");
  const statFedTotal = document.getElementById("stat-fed-total");
  const barHunger = document.getElementById("bar-hunger");
  const valHunger = document.getElementById("val-hunger");
  const barEnergy = document.getElementById("bar-energy");
  const valEnergy = document.getElementById("val-energy");

  // 提示氣泡與特殊工具列
  const toastEl = document.getElementById("mode-toast");
  const toastText = document.getElementById("mode-toast-text");
  const toolBanner = document.getElementById("active-tool-banner");
  const toolBannerIcon = document.getElementById("active-tool-icon");
  const toolBannerLabel = document.getElementById("active-tool-label");
  const btnBackInteract = document.getElementById("btn-back-interact");

  let toastTimer = null;
  let lastFedTotal = 0;
  let autoFeedInterval = null;
  let autoDayNightInterval = null;
  let isScrubMode = false;
  let inspectedFishInfo = null;

  function showToast(text, iconClass = "fa-solid fa-circle-check", duration = 2600) {
    toastEl.querySelector("i").className = iconClass;
    toastText.textContent = text;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("visible");
    }, duration);
  }

  function formatFedTotal(count) {
    const unit = t("unitTimes");
    return unit ? `${count} ${unit}` : `${count}`;
  }

  // 離屏生成 18 種生物＋造景／飼料／燈光真實 3D 實景預覽圖
  const thumbs = (() => {
    try {
      return generateFishThumbnails();
    } catch (_) {
      return {};
    }
  })();

  const extraThumbs = (() => {
    try {
      return generateExtra3DThumbnails();
    } catch (_) {
      return { decors: {}, feeds: {}, lights: {} };
    }
  })();

  // 套用造景、餵養飼料、環境燈光的 3D 實景預覽圖
  document.querySelectorAll("[data-decor]").forEach((card) => {
    const dType = card.dataset.decor;
    const icon = card.querySelector(".decor-fa");
    if (icon && extraThumbs.decors[dType]) {
      const wrap = document.createElement("span");
      wrap.className = "decor-thumb-wrap";
      wrap.innerHTML = `<img src="${extraThumbs.decors[dType]}" alt="${dType}" draggable="false" />`;
      icon.replaceWith(wrap);
    }
  });

  document.querySelectorAll("[data-feed-type]").forEach((btn) => {
    const fType = btn.dataset.feedType;
    const icon = btn.querySelector("i");
    if (icon && extraThumbs.feeds[fType]) {
      const img = document.createElement("img");
      img.className = "choice-thumb";
      img.src = extraThumbs.feeds[fType];
      img.alt = fType;
      img.draggable = false;
      icon.replaceWith(img);
    }
  });

  document.querySelectorAll("[data-light]").forEach((btn) => {
    const lType = btn.dataset.light;
    const icon = btn.querySelector("i");
    if (icon && extraThumbs.lights[lType]) {
      const img = document.createElement("img");
      img.className = "choice-thumb";
      img.src = extraThumbs.lights[lType];
      img.alt = lType;
      img.draggable = false;
      icon.replaceWith(img);
    }
  });

  function updateSpeciesCardCounts(counts) {
    const grid = document.getElementById("fish-species-grid");
    if (!grid) return;
    Object.entries(FISH_SPECIES).forEach(([spKey, spec]) => {
      const c = counts[spKey] || 0;
      const countEl = grid.querySelector(`[data-sp-count="${spKey}"]`);
      const minusBtn = grid.querySelector(`[data-sp-minus="${spKey}"]`);
      const plusBtn = grid.querySelector(`[data-sp-plus="${spKey}"]`);
      if (countEl) countEl.textContent = spec.maxCount ? `${c}/${spec.maxCount}` : String(c);
      if (minusBtn) minusBtn.disabled = c <= 0;
      if (plusBtn && spec.maxCount) plusBtn.disabled = c >= spec.maxCount;
    });
  }

  // 初始化 3D 水族箱引擎
  const engine = new AquariumEngine(container, audio, (stats) => {
    statFish.textContent = stats.fishCount;
    statDecor.textContent = stats.decorCount;
    statFood.textContent = stats.foodCount;
    lastFedTotal = stats.fedTotal;
    statFedTotal.textContent = formatFedTotal(stats.fedTotal);

    barHunger.style.width = `${stats.avgHunger}%`;
    valHunger.textContent = `${stats.avgHunger}%`;
    barEnergy.style.width = `${stats.avgEnergy}%`;
    valEnergy.textContent = `${stats.avgEnergy}%`;

    if (stats.speciesCounts) {
      updateSpeciesCardCounts(stats.speciesCounts);
    }
  });

  engine.onCreatureRemoved = (speciesKey) => {
    showToast(t("toastRemovedFish", { name: t(`fish_${speciesKey}`) }), "fa-solid fa-fish");
  };

  // =========================================================================
  // 0. 單隻生物檢視、自訂命名與跟隨視角卡片
  // =========================================================================
  const inspectorEl = document.getElementById("creature-inspector");
  const inspectorAvatar = document.getElementById("inspector-avatar");
  const inspectorNameInput = document.getElementById("inspector-name-input");
  const inspectorSpecies = document.getElementById("inspector-species");
  const inspectorGrowth = document.getElementById("inspector-growth");
  const inspectorHunger = document.getElementById("inspector-hunger");
  const inspectorMood = document.getElementById("inspector-mood");
  const btnFollowFish = document.getElementById("btn-follow-fish");
  const btnFpvFish = document.getElementById("btn-fpv-fish");
  const btnTagOne = document.getElementById("btn-tag-one");
  const btnFishPov = document.getElementById("btn-fish-pov");
  const fishPovLabel = document.getElementById("fish-pov-label");

  function syncFpvButtons(isFpvActive) {
    if (btnFishPov) {
      btnFishPov.setAttribute("aria-pressed", String(isFpvActive));
      fishPovLabel.textContent = isFpvActive ? t("btnExitFishPov") : t("btnFishPov");
    }
  }

  function renderInspector(info) {
    inspectedFishInfo = info;
    if (!info) {
      inspectorEl.classList.remove("visible");
      syncFpvButtons(false);
      return;
    }

    const spName = t(`fish_${info.species}`);
    if (thumbs[info.species]) {
      inspectorAvatar.innerHTML = `<img src="${thumbs[info.species]}" alt="${spName}" draggable="false" />`;
    } else {
      inspectorAvatar.innerHTML = '<i class="fa-solid fa-fish"></i>';
    }

    if (document.activeElement !== inspectorNameInput) {
      inspectorNameInput.value = info.customName || `${spName} #${info.id}`;
    }
    inspectorSpecies.textContent = spName;
    inspectorGrowth.textContent = `${Math.round(info.growth * 100)}%`;
    inspectorHunger.textContent = `${info.hunger}%`;

    if (info.hunger >= 75) {
      inspectorMood.textContent = t("moodHappy");
    } else if (info.hunger < 45) {
      inspectorMood.textContent = t("moodHungry");
    } else {
      inspectorMood.textContent = t("moodRelaxed");
    }

    btnFollowFish.title = info.isFollowing ? t("btnUnfollowCam") : t("btnFollowCam");
    btnFollowFish.setAttribute("aria-pressed", String(info.isFollowing));
    btnFpvFish.title = info.isFPV ? t("btnExitFpv") : t("btnFirstPerson");
    btnFpvFish.querySelector("i").className = info.isFPV ? "fa-solid fa-eye-slash" : "fa-solid fa-eye";
    btnFpvFish.setAttribute("aria-pressed", String(info.isFPV));
    if (btnTagOne) {
      btnTagOne.setAttribute("aria-pressed", String(Boolean(info.showLabel)));
    }
    syncFpvButtons(info.isFPV);
    inspectorEl.classList.add("visible");
  }

  engine.onCreatureSelected = renderInspector;

  function commitInspectorName() {
    if (!inspectedFishInfo) return;
    const val = inspectorNameInput.value.trim();
    if (val && val !== inspectedFishInfo.customName) {
      engine.renameFish(inspectedFishInfo.id, val);
      showToast(t("toastRenamed", { name: val }), "fa-solid fa-pen");
    }
  }

  inspectorNameInput.addEventListener("change", commitInspectorName);
  inspectorNameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      inspectorNameInput.blur();
    }
  });

  document.getElementById("btn-close-inspector").addEventListener("click", () => {
    engine.selectFish(null);
  });

  btnFollowFish.addEventListener("click", () => {
    if (!inspectedFishInfo) return;
    const mode = engine.toggleFollowFish(inspectedFishInfo.id, "third");
    const displayName = inspectorNameInput.value.trim() || t(`fish_${inspectedFishInfo.species}`);
    showToast(mode === "third" ? t("toastFollowOn", { name: displayName }) : t("toastFollowOff"), "fa-solid fa-video");
  });

  btnFpvFish.addEventListener("click", () => {
    if (!inspectedFishInfo) return;
    const mode = engine.toggleFollowFish(inspectedFishInfo.id, "fpv");
    const displayName = inspectorNameInput.value.trim() || t(`fish_${inspectedFishInfo.species}`);
    showToast(mode === "fpv" ? t("toastFpvOn", { name: displayName }) : t("toastFpvOff"), "fa-solid fa-eye");
  });

  function triggerRandomFpv() {
    const info = engine.toggleRandomFPV();
    if (info) {
      const displayName = info.customName || t(`fish_${info.species}`);
      showToast(t("toastFpvOn", { name: displayName }), "fa-solid fa-eye");
    } else {
      syncFpvButtons(false);
      showToast(t("toastFpvOff"), "fa-solid fa-eye");
    }
  }

  btnFishPov.addEventListener("click", triggerRandomFpv);

  btnTagOne.addEventListener("click", () => {
    if (!inspectedFishInfo) return;
    const shown = engine.toggleFishLabel(inspectedFishInfo.id);
    const displayName = inspectorNameInput.value.trim() || t(`fish_${inspectedFishInfo.species}`);
    if (shown) {
      // 開啟單隻顯示時，若全域未開則自動切換至「自選特定」模式，讓該隻名字立刻出現
      if (!showNameTags) {
        showNameTags = true;
        nameTagFilter = "custom";
        localStorage.setItem(NAME_TAGS_SHOW_KEY, "1");
        localStorage.setItem(NAME_TAGS_FILTER_KEY, "custom");
        syncNameTagUI();
      }
      showToast(t("toastOneTagOn", { name: displayName }), "fa-solid fa-tag");
    } else {
      showToast(t("toastOneTagOff", { name: displayName }), "fa-solid fa-tag");
    }
  });

  document.getElementById("btn-feed-one").addEventListener("click", () => {
    if (!inspectedFishInfo) return;
    engine.feedSpecificFish(inspectedFishInfo.id);
    showToast(t("toastFeedDropped"), "fa-solid fa-shrimp");
  });

  document.getElementById("btn-remove-this-fish").addEventListener("click", () => {
    if (!inspectedFishInfo) return;
    const sp = engine.removeFishById(inspectedFishInfo.id);
    if (sp) {
      showToast(t("toastRemovedFish", { name: t(`fish_${sp}`) }), "fa-solid fa-trash-can");
    }
  });

  // =========================================================================
  // 0.5 生物名字懸浮標示系統（可開關＋全部/已命名/自選特定＋4 種樣式）
  // =========================================================================
  const NAME_TAGS_SHOW_KEY = "aquarium_simulashen_nametags_show";
  const NAME_TAGS_STYLE_KEY = "aquarium_simulashen_nametags_style";
  const NAME_TAGS_FILTER_KEY = "aquarium_simulashen_nametags_filter";
  const NAME_TAGS_SPECIES_KEY = "aquarium_simulashen_nametags_species";
  const labelsLayer = document.getElementById("creature-labels-layer");
  const btnToggleNameTags = document.getElementById("btn-toggle-nametags");
  const nameTagsLabel = document.getElementById("nametags-label");
  const tagStyleBtns = document.querySelectorAll("[data-tag-style]");
  const tagFilterBtns = document.querySelectorAll("[data-tag-filter]");

  let showNameTags = localStorage.getItem(NAME_TAGS_SHOW_KEY) === "1";
  let nameTagStyle = localStorage.getItem(NAME_TAGS_STYLE_KEY) || "glass";
  if (!["glass", "neon", "minimal", "badge"].includes(nameTagStyle)) nameTagStyle = "glass";
  let nameTagFilter = localStorage.getItem(NAME_TAGS_FILTER_KEY) || "all";
  if (!["all", "named", "custom"].includes(nameTagFilter)) nameTagFilter = "all";

  let selectedTagSpecies = new Set(
    (() => {
      try {
        const raw = JSON.parse(localStorage.getItem(NAME_TAGS_SPECIES_KEY) || "[]");
        return Array.isArray(raw) ? raw : [];
      } catch (_) {
        return [];
      }
    })()
  );

  const labelDomMap = new Map();

  function syncSpeciesTagButtons() {
    document.querySelectorAll("[data-sp-tag]").forEach((btn) => {
      const sp = btn.dataset.spTag;
      btn.classList.toggle("active", selectedTagSpecies.has(sp));
    });
  }

  function syncNameTagUI() {
    labelsLayer.className = `creature-labels-layer style-${nameTagStyle}`;
    btnToggleNameTags.setAttribute("aria-pressed", String(showNameTags));
    nameTagsLabel.textContent = showNameTags ? t("btnNameTagsOn") : t("btnNameTagsOff");
    tagStyleBtns.forEach((b) => b.classList.toggle("active", b.dataset.tagStyle === nameTagStyle));
    tagFilterBtns.forEach((b) => b.classList.toggle("active", b.dataset.tagFilter === nameTagFilter));
    syncSpeciesTagButtons();

    if (!showNameTags) {
      labelsLayer.innerHTML = "";
      labelDomMap.clear();
    }
  }
  syncNameTagUI();

  btnToggleNameTags.addEventListener("click", () => {
    showNameTags = !showNameTags;
    localStorage.setItem(NAME_TAGS_SHOW_KEY, showNameTags ? "1" : "0");
    syncNameTagUI();
    showToast(showNameTags ? t("toastNameTagsOn") : t("toastNameTagsOff"), "fa-solid fa-tag");
  });

  tagFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      nameTagFilter = btn.dataset.tagFilter;
      localStorage.setItem(NAME_TAGS_FILTER_KEY, nameTagFilter);
      if (!showNameTags) {
        showNameTags = true;
        localStorage.setItem(NAME_TAGS_SHOW_KEY, "1");
      }
      syncNameTagUI();
    });
  });

  tagStyleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      nameTagStyle = btn.dataset.tagStyle;
      localStorage.setItem(NAME_TAGS_STYLE_KEY, nameTagStyle);
      if (!showNameTags) {
        showNameTags = true;
        localStorage.setItem(NAME_TAGS_SHOW_KEY, "1");
      }
      syncNameTagUI();
    });
  });

  engine.onFrameUpdate = () => {
    if (!showNameTags) return;
    const projected = engine.getProjectedCreatureLabels();
    const activeIds = new Set();

    for (let i = 0; i < projected.length; i++) {
      const item = projected[i];
      // 依使用者選擇的顯示範圍過濾特定生物
      let shouldShow = true;
      if (nameTagFilter === "named") {
        shouldShow = Boolean(item.customName);
      } else if (nameTagFilter === "custom") {
        shouldShow = Boolean(item.showLabel) || selectedTagSpecies.has(item.species);
      }
      if (!shouldShow) continue;

      activeIds.add(item.id);
      let el = labelDomMap.get(item.id);
      if (!el) {
        el = document.createElement("div");
        el.className = "creature-name-tag";
        labelsLayer.appendChild(el);
        labelDomMap.set(item.id, el);
      }
      const displayName = item.customName || t(`fish_${item.species}`);
      if (el.textContent !== displayName) {
        el.textContent = displayName;
      }
      el.style.transform = `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    }

    labelDomMap.forEach((el, id) => {
      if (!activeIds.has(id)) {
        el.remove();
        labelDomMap.delete(id);
      }
    });
  };

  // =========================================================================
  // 1. 玻璃除藻互動清潔系統（磁力刷）
  // =========================================================================
  const barClean = document.getElementById("bar-clean");
  const valClean = document.getElementById("val-clean");
  const btnScrubGlass = document.getElementById("btn-scrub-glass");
  const btnGrowAlgae = document.getElementById("btn-grow-algae");
  const btnAutoClean = document.getElementById("btn-auto-clean");
  const autoCleanLabel = document.getElementById("auto-clean-label");
  const AUTO_CLEAN_KEY = "aquarium_simulashen_auto_clean";
  let autoCleanEnabled = localStorage.getItem(AUTO_CLEAN_KEY) === "1";

  const algaeCleaner = new AlgaeCleaner(
    document.getElementById("algae-canvas"),
    audio,
    (pct) => {
      barClean.style.width = `${pct}%`;
      valClean.textContent = `${pct}%`;
    },
    () => {
      setScrubMode(false, false);
      showToast(t("toastAlgaeClean"), "fa-solid fa-hand-sparkles", 3200);
    }
  );

  function syncAutoCleanUI() {
    algaeCleaner.setAutoClean(autoCleanEnabled);
    btnAutoClean.setAttribute("aria-pressed", String(autoCleanEnabled));
    autoCleanLabel.textContent = autoCleanEnabled ? t("btnAutoCleanOn") : t("btnAutoCleanOff");
    btnScrubGlass.disabled = autoCleanEnabled;
    btnGrowAlgae.disabled = autoCleanEnabled;
  }
  syncAutoCleanUI();

  btnAutoClean.addEventListener("click", () => {
    autoCleanEnabled = !autoCleanEnabled;
    localStorage.setItem(AUTO_CLEAN_KEY, autoCleanEnabled ? "1" : "0");
    if (autoCleanEnabled && isScrubMode) {
      setScrubMode(false, false);
    }
    syncAutoCleanUI();
    showToast(autoCleanEnabled ? t("toastAutoCleanOn") : t("toastAutoCleanOff"), "fa-solid fa-shield-halved", 3000);
  });

  function setScrubMode(active, notify = true) {
    if (active && autoCleanEnabled) return;
    isScrubMode = active;
    algaeCleaner.setActive(active);
    btnScrubGlass.setAttribute("aria-pressed", String(active));

    if (active) {
      engine.setMode("interact");
      toolBannerIcon.className = "fa-solid fa-hand-sparkles";
      toolBannerLabel.textContent = t("modeScrubBanner");
      toolBanner.classList.add("visible");
      if (notify) showToast(t("modeScrubHint"), "fa-solid fa-hand-sparkles", 3000);
    } else if (engine.mode === "interact") {
      toolBanner.classList.remove("visible");
    }
  }

  btnScrubGlass.addEventListener("click", () => {
    setScrubMode(!isScrubMode);
  });

  btnGrowAlgae.addEventListener("click", () => {
    if (autoCleanEnabled) return;
    algaeCleaner.growAlgae(42);
    showToast(t("toastAlgaeGrown"), "fa-solid fa-bacteria");
  });

  // 模擬真實加熱棒控溫微幅波動
  setInterval(() => {
    const temp = (25.4 + Math.random() * 0.4).toFixed(1);
    statTemp.textContent = `${temp}°C`;
  }, 6000);

  // =========================================================================
  // 2. 中英雙語切換系統
  // =========================================================================
  const autoFeedLabel = document.getElementById("auto-feed-label");
  const autoDayNightLabel = document.getElementById("auto-daynight-label");

  function getModeMeta(mode) {
    if (mode === "feed") {
      return { icon: "fa-solid fa-crosshairs", banner: t("modeFeedBanner"), hint: t("modeFeedHint") };
    }
    if (mode === "decorate") {
      return { icon: "fa-solid fa-seedling", banner: t("modeDecorBanner"), hint: t("modeDecorHint") };
    }
    if (mode === "editDecor") {
      return { icon: "fa-solid fa-arrows-up-down-left-right", banner: t("modeEditDecorBanner"), hint: t("modeEditDecorHint") };
    }
    if (mode === "remove") {
      return { icon: "fa-solid fa-trash-can", banner: t("modeRemoveBanner"), hint: t("modeRemoveHint") };
    }
    if (mode === "removeFish") {
      return { icon: "fa-solid fa-crosshairs", banner: t("modeRemoveFishBanner"), hint: t("modeRemoveFishHint") };
    }
    return { icon: "fa-solid fa-hand-pointer", banner: "", hint: t("modeInteractHint") };
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-Hant";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.dataset.i18nTitle;
      if (key) el.title = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (key) el.placeholder = t(key);
    });

    autoFeedLabel.textContent = autoFeedInterval ? t("btnAutoFeedOn") : t("btnAutoFeedOff");
    autoDayNightLabel.textContent = autoDayNightInterval ? t("btnAutoDayNightOn") : t("btnAutoDayNightOff");
    autoCleanLabel.textContent = autoCleanEnabled ? t("btnAutoCleanOn") : t("btnAutoCleanOff");
    nameTagsLabel.textContent = showNameTags ? t("btnNameTagsOn") : t("btnNameTagsOff");
    statFedTotal.textContent = formatFedTotal(lastFedTotal);

    if (isScrubMode) {
      toolBannerLabel.textContent = t("modeScrubBanner");
    } else if (engine.mode !== "interact") {
      toolBannerLabel.textContent = getModeMeta(engine.mode).banner;
    }

    if (inspectedFishInfo) {
      renderInspector(inspectedFishInfo);
    }
  }

  document.getElementById("btn-lang").addEventListener("click", () => {
    const nextLang = currentLang === "zh" ? "en" : "zh";
    applyLanguage(nextLang);
    showToast(t("toastLangChanged"), "fa-solid fa-language");
  });

  // =========================================================================
  // 3. 面板展開/收合與分頁切換
  // =========================================================================
  const panel = document.getElementById("control-panel");
  const btnTogglePanel = document.getElementById("btn-toggle-panel");
  const btnClosePanel = document.getElementById("btn-close-panel");

  if (window.innerWidth <= 720) {
    panel.classList.add("collapsed");
    btnTogglePanel.setAttribute("aria-expanded", "false");
  }

  function setPanelOpen(open) {
    panel.classList.toggle("collapsed", !open);
    btnTogglePanel.setAttribute("aria-expanded", String(open));
  }

  btnTogglePanel.addEventListener("click", () => {
    setPanelOpen(panel.classList.contains("collapsed"));
  });

  btnClosePanel.addEventListener("click", () => setPanelOpen(false));

  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabContents.forEach((sec) => {
        sec.classList.toggle("active", sec.id === `tab-${target}`);
      });
    });
  });

  // =========================================================================
  // 4. 互動模式統一管理
  // =========================================================================
  const segBtns = document.querySelectorAll("[data-tool-mode]");
  const btnToggleClickFeed = document.getElementById("btn-toggle-click-feed");
  const btnPickRemoveFish = document.getElementById("btn-pick-remove-fish");

  function switchMode(mode, notify = true) {
    if (isScrubMode) {
      setScrubMode(false, false);
    }
    engine.setMode(mode);

    segBtns.forEach((b) => b.classList.toggle("active", b.dataset.toolMode === mode));
    btnToggleClickFeed.setAttribute("aria-pressed", String(mode === "feed"));
    btnPickRemoveFish.setAttribute("aria-pressed", String(mode === "removeFish"));

    const meta = getModeMeta(mode);
    if (mode === "interact") {
      toolBanner.classList.remove("visible");
    } else {
      toolBannerIcon.className = meta.icon;
      toolBannerLabel.textContent = meta.banner;
      toolBanner.classList.add("visible");
    }

    if (notify) {
      showToast(meta.hint, meta.icon, 2600);
    }
  }

  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchMode(btn.dataset.toolMode));
  });

  btnBackInteract.addEventListener("click", () => switchMode("interact"));

  // =========================================================================
  // 5. 頂部快捷按鈕（撒飼料、音效、全螢幕、純淨視角）
  // =========================================================================
  function triggerQuickFeed() {
    engine.dropFoodRandom(10);
    showToast(t("toastQuickFeed"), "fa-solid fa-shrimp");
  }

  document.getElementById("btn-quick-feed").addEventListener("click", triggerQuickFeed);

  const btnSound = document.getElementById("btn-sound");
  function toggleSound() {
    const enabled = audio.toggle();
    btnSound.setAttribute("aria-pressed", String(enabled));
    const icon = btnSound.querySelector("i");
    icon.className = enabled ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark";
    showToast(enabled ? t("toastSoundOn") : t("toastSoundOff"), icon.className);
  }
  btnSound.addEventListener("click", toggleSound);

  const btnFullscreen = document.getElementById("btn-fullscreen");
  btnFullscreen.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (_) {
      showToast(t("toastNoFullscreen"), "fa-solid fa-circle-exclamation");
    }
  });

  document.addEventListener("fullscreenchange", () => {
    const icon = btnFullscreen.querySelector("i");
    icon.className = document.fullscreenElement ? "fa-solid fa-compress" : "fa-solid fa-expand";
  });

  document.getElementById("btn-zen-mode").addEventListener("click", () => {
    document.body.classList.add("zen-mode");
  });
  document.getElementById("btn-exit-zen").addEventListener("click", () => {
    document.body.classList.remove("zen-mode");
  });

  // =========================================================================
  // 6. 水生生物管理（14 種生物動態卡片＋3D 實景預覽＋個別增減＋點擊撈出）
  // =========================================================================
  const speciesGrid = document.getElementById("fish-species-grid");

  Object.entries(FISH_SPECIES).forEach(([spKey, spec]) => {
    const card = document.createElement("div");
    card.className = "item-card species-card";
    card.dataset.speciesKey = spKey;
    card.dataset.category = spec.category || "fish";

    const imgHtml = thumbs[spKey]
      ? `<img class="fish-real-thumb" src="${thumbs[spKey]}" alt="${t(`fish_${spKey}`)}" draggable="false" />`
      : `<i class="fa-solid fa-fish"></i>`;

    card.innerHTML = `
      <button class="species-tag-toggle ${selectedTagSpecies.has(spKey) ? "active" : ""}" data-sp-tag="${spKey}" data-i18n-title="btnSpeciesTagHint" title="${t("btnSpeciesTagHint")}" aria-label="Toggle Species Tag">
        <i class="fa-solid fa-tag"></i>
      </button>
      <span class="fish-icon-preview">${imgHtml}</span>
      <span class="item-name" data-i18n="fish_${spKey}">${t(`fish_${spKey}`)}</span>
      <div class="species-stepper">
        <button class="step-btn minus" data-sp-minus="${spKey}" aria-label="Remove"><i class="fa-solid fa-minus"></i></button>
        <span class="species-count" data-sp-count="${spKey}">0</span>
        <button class="step-btn plus" data-sp-plus="${spKey}" aria-label="Add"><i class="fa-solid fa-plus"></i></button>
      </div>
    `;
    speciesGrid.appendChild(card);
  });

  const initCounts = {};
  engine.fishes.forEach((f) => {
    initCounts[f.species] = (initCounts[f.species] || 0) + 1;
  });
  updateSpeciesCardCounts(initCounts);

  speciesGrid.addEventListener("click", (e) => {
    const tagBtn = e.target.closest("[data-sp-tag]");
    if (tagBtn) {
      const sp = tagBtn.dataset.spTag;
      if (selectedTagSpecies.has(sp)) {
        selectedTagSpecies.delete(sp);
      } else {
        selectedTagSpecies.add(sp);
        showNameTags = true;
        nameTagFilter = "custom";
        localStorage.setItem(NAME_TAGS_SHOW_KEY, "1");
        localStorage.setItem(NAME_TAGS_FILTER_KEY, "custom");
      }
      localStorage.setItem(NAME_TAGS_SPECIES_KEY, JSON.stringify([...selectedTagSpecies]));
      syncNameTagUI();
      return;
    }

    const plusBtn = e.target.closest("[data-sp-plus]");
    if (plusBtn) {
      const sp = plusBtn.dataset.spPlus;
      const res = engine.addFish(sp);
      if (res === true) {
        engine.saveToStorage();
        showToast(t("toastAddedFish", { name: t(`fish_${sp}`) }), "fa-solid fa-fish");
      } else if (res === "species_limit") {
        showToast(t("toastSpeciesLimit", { name: t(`fish_${sp}`) }), "fa-solid fa-circle-info");
      } else {
        showToast(t("toastTankFull"), "fa-solid fa-triangle-exclamation");
      }
      return;
    }

    const minusBtn = e.target.closest("[data-sp-minus]");
    if (minusBtn && !minusBtn.disabled) {
      const sp = minusBtn.dataset.spMinus;
      if (engine.removeFishBySpecies(sp)) {
        engine.saveToStorage();
        showToast(t("toastRemovedFish", { name: t(`fish_${sp}`) }), "fa-solid fa-minus");
      } else {
        showToast(t("toastNoSpeciesToRemove", { name: t(`fish_${sp}`) }), "fa-solid fa-circle-info");
      }
    }
  });

  const filterBtns = document.querySelectorAll("[data-species-filter]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.speciesFilter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      speciesGrid.querySelectorAll(".species-card").forEach((card) => {
        const show = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("hidden-by-filter", !show);
      });
    });
  });

  btnPickRemoveFish.addEventListener("click", () => {
    const nextMode = engine.mode === "removeFish" ? "interact" : "removeFish";
    switchMode(nextMode);
  });

  // =========================================================================
  // 7. 餵養分頁控制
  // =========================================================================
  const feedChoiceBtns = document.querySelectorAll("[data-feed-type]");
  feedChoiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      feedChoiceBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      engine.selectedFeedType = btn.dataset.feedType;
    });
  });

  document.getElementById("btn-drop-feed").addEventListener("click", () => {
    engine.dropFoodRandom(12);
    showToast(t("toastFeedDropped"), "fa-solid fa-shrimp");
  });

  btnToggleClickFeed.addEventListener("click", () => {
    const nextMode = engine.mode === "feed" ? "interact" : "feed";
    switchMode(nextMode);
  });

  const btnAutoFeed = document.getElementById("btn-auto-feed");
  btnAutoFeed.addEventListener("click", () => {
    if (autoFeedInterval) {
      clearInterval(autoFeedInterval);
      autoFeedInterval = null;
      btnAutoFeed.setAttribute("aria-pressed", "false");
      autoFeedLabel.textContent = t("btnAutoFeedOff");
      showToast(t("toastAutoFeedOff"), "fa-solid fa-clock-rotate-left");
    } else {
      engine.dropFoodRandom(8);
      autoFeedInterval = setInterval(() => engine.dropFoodRandom(8), 14000);
      btnAutoFeed.setAttribute("aria-pressed", "true");
      autoFeedLabel.textContent = t("btnAutoFeedOn");
      showToast(t("toastAutoFeedOn"), "fa-solid fa-clock-rotate-left");
    }
  });

  // =========================================================================
  // 8. 造景擺放與進階編輯（選取、拖曳、左轉／右轉、即時縮放、刪除）
  // =========================================================================
  const decorCards = document.querySelectorAll("[data-decor]");
  const decorScaleInput = document.getElementById("decor-scale");
  const decorScaleVal = document.getElementById("decor-scale-val");
  const editDecorBox = document.getElementById("edit-decor-box");

  engine.onDecorSelected = (decorInfo) => {
    if (decorInfo) {
      editDecorBox.style.display = "flex";
      decorScaleInput.value = String(decorInfo.scale.toFixed(1));
      decorScaleVal.textContent = `${decorInfo.scale.toFixed(1)}x`;
    } else {
      editDecorBox.style.display = "none";
    }
  };

  decorCards.forEach((card) => {
    card.addEventListener("click", () => {
      decorCards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      engine.setSelectedDecor(card.dataset.decor, parseFloat(decorScaleInput.value));
      switchMode("decorate");
    });
  });

  decorScaleInput.addEventListener("input", () => {
    const val = parseFloat(decorScaleInput.value);
    decorScaleVal.textContent = `${val.toFixed(1)}x`;
    if (engine.mode === "editDecor" && engine.selectedDecor) {
      engine.scaleSelectedDecor(val);
    } else {
      engine.setSelectedDecor(engine.selectedDecorType, val);
    }
  });

  document.getElementById("btn-rot-left").addEventListener("click", () => {
    engine.rotateSelectedDecor(Math.PI / 6);
  });

  document.getElementById("btn-rot-right").addEventListener("click", () => {
    engine.rotateSelectedDecor(-Math.PI / 6);
  });

  document.getElementById("btn-del-selected-decor").addEventListener("click", () => {
    engine.deleteSelectedDecor();
  });

  document.getElementById("btn-reset-decor").addEventListener("click", () => {
    engine.resetDefaultDecors();
    engine.saveToStorage();
    showToast(t("toastResetDecor"), "fa-solid fa-rotate-left");
  });

  document.getElementById("btn-clear-decor").addEventListener("click", () => {
    engine.clearAllDecors();
    engine.saveToStorage();
    showToast(t("toastClearDecor"), "fa-solid fa-broom");
  });

  // =========================================================================
  // 9. 環境、多缸存檔槽、自動日夜循環與快照
  // =========================================================================
  const slotBtns = document.querySelectorAll("[data-slot]");
  const soundscapeBtns = document.querySelectorAll("[data-soundscape]");
  const lightBtns = document.querySelectorAll("[data-light]");
  const chkSnapFb = document.getElementById("chk-snap-fb");
  const chkSnapCopyright = document.getElementById("chk-snap-copyright");
  const bubbleSlider = document.getElementById("bubble-intensity");
  const bubbleVal = document.getElementById("bubble-intensity-val");
  const speedSlider = document.getElementById("swim-speed");
  const speedVal = document.getElementById("swim-speed-val");
  const btnAutoDayNight = document.getElementById("btn-auto-daynight");

  function syncEnvUI() {
    slotBtns.forEach((b) => b.classList.toggle("active", parseInt(b.dataset.slot, 10) === engine.activeSlot));
    lightBtns.forEach((b) => b.classList.toggle("active", b.dataset.light === engine.lightPreset));
    const bubblePct = Math.round(engine.bubbleIntensity * 100);
    bubbleSlider.value = String(bubblePct);
    bubbleVal.textContent = `${bubblePct}%`;
    audio.setBubbleIntensity(engine.bubbleIntensity);
    speedSlider.value = String(engine.swimSpeedScale);
    speedVal.textContent = `${engine.swimSpeedScale.toFixed(1)}x`;
  }
  syncEnvUI();

  slotBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const slotId = parseInt(btn.dataset.slot, 10);
      if (slotId === engine.activeSlot) return;
      engine.switchSlot(slotId);
      syncEnvUI();
      showToast(t("toastSwitchSlot", { slot: t(`slot${slotId}`) }), "fa-solid fa-layer-group");
    });
  });

  function stopAutoDayNight() {
    if (autoDayNightInterval) {
      clearInterval(autoDayNightInterval);
      autoDayNightInterval = null;
      btnAutoDayNight.setAttribute("aria-pressed", "false");
      autoDayNightLabel.textContent = t("btnAutoDayNightOff");
    }
  }

  btnAutoDayNight.addEventListener("click", () => {
    if (autoDayNightInterval) {
      stopAutoDayNight();
      showToast(t("toastAutoDayNightOff"), "fa-solid fa-clock");
    } else {
      const applyByClock = () => {
        const preset = engine.getLightPresetForCurrentHour();
        engine.setLightPreset(preset);
        syncEnvUI();
      };
      applyByClock();
      autoDayNightInterval = setInterval(applyByClock, 60000);
      btnAutoDayNight.setAttribute("aria-pressed", "true");
      autoDayNightLabel.textContent = t("btnAutoDayNightOn");
      showToast(t("toastAutoDayNightOn"), "fa-solid fa-clock");
    }
  });

  lightBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopAutoDayNight();
      lightBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      engine.setLightPreset(btn.dataset.light);
      engine.saveToStorage();
    });
  });

  bubbleSlider.addEventListener("input", () => {
    const pct = parseInt(bubbleSlider.value, 10);
    bubbleVal.textContent = `${pct}%`;
    engine.bubbleIntensity = pct / 100;
    audio.setBubbleIntensity(engine.bubbleIntensity);
  });

  speedSlider.addEventListener("input", () => {
    const sp = parseFloat(speedSlider.value);
    speedVal.textContent = `${sp.toFixed(1)}x`;
    engine.swimSpeedScale = sp;
  });

  document.getElementById("btn-reset-camera").addEventListener("click", () => {
    engine.stopFollow();
    engine.resetCamera();
    showToast(t("toastResetCam"), "fa-solid fa-video");
  });

  document.getElementById("btn-save-tank").addEventListener("click", () => {
    const ok = engine.saveToStorage();
    showToast(ok ? t("toastSaved") : t("toastSaveFail"), "fa-solid fa-floppy-disk");
  });

  // 跨電腦完整存檔匯出（含全部 5 缸、魚名、成長度、造景與個人偏好）
  document.getElementById("btn-export-backup").addEventListener("click", () => {
    const backup = engine.exportAllData({
      autoClean: autoCleanEnabled,
      lang: currentLang,
      soundscape: audio.soundscape,
      showNameTags,
      nameTagStyle,
      nameTagFilter,
      selectedTagSpecies: [...selectedTagSpecies],
    });
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10).replaceAll("-", "");
    link.download = `aquarium-simulashen-backup-${stamp}.json`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t("toastExported"), "fa-solid fa-file-export", 3200);
  });

  // 跨電腦存檔匯入並即時套用
  const importFileInput = document.getElementById("input-import-file");
  document.getElementById("btn-import-backup").addEventListener("click", () => {
    importFileInput.value = "";
    importFileInput.click();
  });

  importFileInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const res = engine.importAllData(parsed);
      if (!res.ok) {
        showToast(t("toastImportFail"), "fa-solid fa-triangle-exclamation", 3200);
        return;
      }

      // 還原偏好設定（自動清潔、音景、語系）
      if (typeof res.prefs?.autoClean === "boolean") {
        autoCleanEnabled = res.prefs.autoClean;
        localStorage.setItem(AUTO_CLEAN_KEY, autoCleanEnabled ? "1" : "0");
        syncAutoCleanUI();
      }
      if (res.prefs?.soundscape) {
        audio.setSoundscape(res.prefs.soundscape);
        soundscapeBtns.forEach((b) => b.classList.toggle("active", b.dataset.soundscape === res.prefs.soundscape));
      }
      if (typeof res.prefs?.showNameTags === "boolean") {
        showNameTags = res.prefs.showNameTags;
        localStorage.setItem(NAME_TAGS_SHOW_KEY, showNameTags ? "1" : "0");
      }
      if (["glass", "neon", "minimal", "badge"].includes(res.prefs?.nameTagStyle)) {
        nameTagStyle = res.prefs.nameTagStyle;
        localStorage.setItem(NAME_TAGS_STYLE_KEY, nameTagStyle);
      }
      if (["all", "named", "custom"].includes(res.prefs?.nameTagFilter)) {
        nameTagFilter = res.prefs.nameTagFilter;
        localStorage.setItem(NAME_TAGS_FILTER_KEY, nameTagFilter);
      }
      if (Array.isArray(res.prefs?.selectedTagSpecies)) {
        selectedTagSpecies = new Set(res.prefs.selectedTagSpecies);
        localStorage.setItem(NAME_TAGS_SPECIES_KEY, JSON.stringify([...selectedTagSpecies]));
      }
      syncNameTagUI();
      if (res.prefs?.lang === "en" || res.prefs?.lang === "zh") {
        applyLanguage(res.prefs.lang);
      }

      syncEnvUI();
      showToast(t("toastImported", { count: res.importedSlots }), "fa-solid fa-file-import", 3200);
    } catch (_) {
      showToast(t("toastImportFail"), "fa-solid fa-triangle-exclamation", 3200);
    }
  });

  soundscapeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      soundscapeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (audio.enabled) {
        audio.setSoundscape(btn.dataset.soundscape, true);
      } else {
        audio.setSoundscape(btn.dataset.soundscape, false);
        toggleSound();
      }
    });
  });

  // =========================================================================
  // 9.5 一鍵清除重設全部存檔與介面設定（含防誤觸確認彈窗）
  // =========================================================================
  const resetModal = document.getElementById("reset-confirm-modal");
  const btnResetAll = document.getElementById("btn-reset-all");
  const btnCancelResetAll = document.getElementById("btn-cancel-reset-all");
  const btnConfirmResetAll = document.getElementById("btn-confirm-reset-all");

  function openResetModal() {
    if (!resetModal) return;
    resetModal.hidden = false;
  }

  function closeResetModal() {
    if (!resetModal) return;
    resetModal.hidden = true;
  }

  function performFullReset() {
    // 1. 停止所有定時循環與錄影狀態
    if (autoFeedInterval) {
      clearInterval(autoFeedInterval);
      autoFeedInterval = null;
      btnAutoFeed.setAttribute("aria-pressed", "false");
      autoFeedLabel.textContent = t("btnAutoFeedOff");
    }
    stopAutoDayNight();
    if (recordTimer) {
      clearInterval(recordTimer);
      recordTimer = null;
      btnRecordVideo.classList.remove("recording");
      btnRecordVideo.setAttribute("aria-pressed", "false");
      btnRecordVideo.querySelector("i").className = "fa-solid fa-circle-dot";
      recordVideoLabel.textContent = t("btnRecordStart");
    }

    // 2. 清除 UI 偏好 localStorage（保留目前介面語系，避免突然切換語言造成困擾）
    [
      NAME_TAGS_SHOW_KEY,
      NAME_TAGS_STYLE_KEY,
      NAME_TAGS_FILTER_KEY,
      NAME_TAGS_SPECIES_KEY,
      AUTO_CLEAN_KEY,
    ].forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch (_) {
        // 忽略
      }
    });

    // 3. 重設名字標示、自動清潔與玻璃水藻
    showNameTags = false;
    nameTagStyle = "glass";
    nameTagFilter = "all";
    selectedTagSpecies = new Set();
    syncNameTagUI();

    autoCleanEnabled = false;
    setScrubMode(false, false);
    algaeCleaner.clearAll();
    syncAutoCleanUI();

    // 4. 重設音景回預設氣泡水流（保留使用者目前開關狀態）
    audio.setSoundscape("bubbles", false);
    soundscapeBtns.forEach((b) => b.classList.toggle("active", b.dataset.soundscape === "bubbles"));

    // 5. 重設生物篩選、飼料選項、造景選項、浮水印核取與吉祥物位置
    filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.speciesFilter === "all"));
    speciesGrid.querySelectorAll(".species-card").forEach((card) => card.classList.remove("hidden-by-filter"));
    feedChoiceBtns.forEach((b) => b.classList.toggle("active", b.dataset.feedType === "pellet"));
    decorCards.forEach((c) => c.classList.toggle("active", c.dataset.decor === "driftwood"));
    decorScaleInput.value = "1.0";
    decorScaleVal.textContent = "1.0x";
    if (chkSnapFb) chkSnapFb.checked = true;
    if (chkSnapCopyright) chkSnapCopyright.checked = true;

    const mascotEl = document.getElementById("mascot-widget");
    if (mascotEl) {
      mascotEl.style.left = "";
      mascotEl.style.top = "";
      mascotEl.style.right = "";
      mascotEl.style.bottom = "";
    }

    // 6. 清除全部 6 組魚缸存檔並還原預設 1 號缸
    engine.resetAllData();
    switchMode("interact", false);
    syncEnvUI();
    closeResetModal();
    showToast(t("toastResetAllDone"), "fa-solid fa-rotate", 3200);
  }

  if (btnResetAll) {
    btnResetAll.addEventListener("click", openResetModal);
  }
  if (btnCancelResetAll) {
    btnCancelResetAll.addEventListener("click", closeResetModal);
  }
  if (btnConfirmResetAll) {
    btnConfirmResetAll.addEventListener("click", performFullReset);
  }
  if (resetModal) {
    resetModal.addEventListener("click", (e) => {
      if (e.target === resetModal) closeResetModal();
    });
  }

  document.getElementById("btn-snapshot").addEventListener("click", () => {
    const dataUrl = engine.captureSnapshot({
      showCopyright: chkSnapCopyright ? chkSnapCopyright.checked : true,
      showFacebook: chkSnapFb ? chkSnapFb.checked : true,
    });
    const link = document.createElement("a");
    link.download = `aquarium-simulashen-slot${engine.activeSlot}-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
    showToast(t("toastSnapshot"), "fa-solid fa-camera");
  });

  // 高畫質 30fps 魚缸錄影（同步套用拍照／錄影浮水印勾選設定）
  const btnRecordVideo = document.getElementById("btn-record-video");
  const recordVideoLabel = document.getElementById("record-video-label");
  let recordTimer = null;
  let recordSeconds = 0;

  function formatRecTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  btnRecordVideo.addEventListener("click", () => {
    if (engine.isRecording()) {
      engine.stopRecording();
      clearInterval(recordTimer);
      recordTimer = null;
      btnRecordVideo.classList.remove("recording");
      btnRecordVideo.setAttribute("aria-pressed", "false");
      btnRecordVideo.querySelector("i").className = "fa-solid fa-circle-dot";
      recordVideoLabel.textContent = t("btnRecordStart");
      return;
    }

    const started = engine.startRecording(
      {
        showCopyright: chkSnapCopyright ? chkSnapCopyright.checked : true,
        showFacebook: chkSnapFb ? chkSnapFb.checked : true,
      },
      (blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `aquarium-simulashen-slot${engine.activeSlot}-${Date.now()}.webm`;
        link.href = url;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast(t("toastRecordSaved"), "fa-solid fa-film", 3000);
      }
    );

    if (!started) {
      showToast(t("toastRecordUnsupported"), "fa-solid fa-triangle-exclamation");
      return;
    }

    recordSeconds = 0;
    btnRecordVideo.classList.add("recording");
    btnRecordVideo.setAttribute("aria-pressed", "true");
    btnRecordVideo.querySelector("i").className = "fa-solid fa-stop";
    recordVideoLabel.textContent = `${t("btnRecordStop")} 00:00`;
    showToast(t("toastRecordStart"), "fa-solid fa-circle-dot", 3000);

    recordTimer = setInterval(() => {
      recordSeconds += 1;
      recordVideoLabel.textContent = `${t("btnRecordStop")} ${formatRecTime(recordSeconds)}`;
    }, 1000);
  });

  // =========================================================================
  // 10. 桌面魚缸快捷鍵（Space 撒飼料、H 純淨視角、M 音效、Esc 解除跟隨或特殊模式）
  // =========================================================================
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.code === "Space") {
      e.preventDefault();
      triggerQuickFeed();
    } else if (e.key.toLowerCase() === "h") {
      document.body.classList.toggle("zen-mode");
    } else if (e.key.toLowerCase() === "m") {
      toggleSound();
    } else if (e.key.toLowerCase() === "f") {
      triggerRandomFpv();
    } else if (e.key === "Escape") {
      if (resetModal && !resetModal.hidden) {
        closeResetModal();
      } else if (document.body.classList.contains("zen-mode")) {
        document.body.classList.remove("zen-mode");
      } else if (engine.stopFollow()) {
        engine.resetCamera();
        syncFpvButtons(false);
        showToast(t("toastFollowOff"), "fa-solid fa-video");
      } else if (isScrubMode) {
        setScrubMode(false);
      } else if (engine.mode !== "interact") {
        switchMode("interact");
      } else if (engine.selectedFish) {
        engine.selectFish(null);
      }
    }
  });

  // =========================================================================
  // 11. 左下角吉祥物自由拖曳系統
  // =========================================================================
  initDraggableMascot(document.getElementById("mascot-widget"));

  applyLanguage(currentLang);
  setTimeout(() => {
    showToast(t("toastWelcome"), "fa-solid fa-fish", 3800);
  }, 600);
});

function initDraggableMascot(el) {
  if (!el) return;

  let isDragging = false;
  let pointerId = null;
  let offsetX = 0;
  let offsetY = 0;

  function clampPosition(left, top) {
    const pad = 8;
    const maxLeft = Math.max(pad, window.innerWidth - el.offsetWidth - pad);
    const maxTop = Math.max(pad, window.innerHeight - el.offsetHeight - pad);
    return {
      left: Math.min(Math.max(pad, left), maxLeft),
      top: Math.min(Math.max(pad, top), maxTop),
    };
  }

  el.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    isDragging = true;
    pointerId = e.pointerId;
    el.setPointerCapture(pointerId);

    const rect = el.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    el.style.left = `${rect.left}px`;
    el.style.top = `${rect.top}px`;
    el.style.bottom = "auto";
    el.style.right = "auto";
    el.classList.add("dragging");
  });

  el.addEventListener("pointermove", (e) => {
    if (!isDragging || e.pointerId !== pointerId) return;
    e.stopPropagation();
    const pos = clampPosition(e.clientX - offsetX, e.clientY - offsetY);
    el.style.left = `${pos.left}px`;
    el.style.top = `${pos.top}px`;
  });

  function stopDragging(e) {
    if (!isDragging || e.pointerId !== pointerId) return;
    isDragging = false;
    try {
      el.releasePointerCapture(pointerId);
    } catch (_) {
      // 忽略已釋放的 capture
    }
    pointerId = null;
    el.classList.remove("dragging");
  }

  el.addEventListener("pointerup", stopDragging);
  el.addEventListener("pointercancel", stopDragging);

  window.addEventListener("resize", () => {
    if (el.style.top && el.style.top !== "auto") {
      const rect = el.getBoundingClientRect();
      const pos = clampPosition(rect.left, rect.top);
      el.style.left = `${pos.left}px`;
      el.style.top = `${pos.top}px`;
    }
  });
}
