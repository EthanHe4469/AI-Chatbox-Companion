(() => {
  "use strict";

  const BADGE_ID = "ai-skin-decoration";
  const MASCOT_ID = "ai-skin-mascot";
  const BRAND_ID = "ai-skin-brand";
  const STYLE_ID = "ai-skin-injected-style";
  const DEFAULTS = globalThis.AI_SKIN_DEFAULTS;

  const HOSTS = [
    { key: "deepseek", test: h => h.includes("deepseek.com") },
    { key: "doubao", test: h => h.includes("doubao.com") },
    { key: "qianwen", test: h => h.includes("qianwen.com") || h.includes("tongyi.com") },
    { key: "yuanbao", test: h => h === "yuanbao.tencent.com" || h.endsWith(".yuanbao.tencent.com") },
    { key: "chatgpt", test: h => h === "chatgpt.com" || h.endsWith(".chatgpt.com") || h === "chat.openai.com" }
  ];

  const platform = HOSTS.find(x => x.test(location.hostname))?.key;
  if (!platform) return;

  let settings = structuredClone(DEFAULTS);
  let currentInput = null;
  let currentAnchor = null;
  let resizeObserver = null;
  let mutationObserver = null;
  let raf = 0;
  let scanTimer = 0;

  const INPUT_SELECTOR = [
    "textarea",
    '[contenteditable="true"]',
    '[role="textbox"]'
  ].join(",");

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${BRAND_ID} {
        position: fixed;
        z-index: 2147483001;
        display: none;
        width: 48px;
        height: 44px;
        align-items: center;
        justify-content: center;
        border: 1.5px solid rgba(55, 65, 81, .16);
        border-radius: 48% 52% 46% 54% / 52% 45% 55% 48%;
        background: #fff;
        box-shadow: 0 4px 11px rgba(20,28,45,.17), 0 1px 2px rgba(20,28,45,.12);
        pointer-events: none;
        user-select: none;
      }
      #${BRAND_ID}::before,
      #${BRAND_ID}::after {
        content: "";
        position: absolute;
        border: 1.3px solid rgba(55, 65, 81, .14);
        background: #fff;
        border-radius: 50%;
        box-shadow: 0 2px 4px rgba(20,28,45,.08);
      }
      #${BRAND_ID}::before {
        width: 10px;
        height: 10px;
        left: 5px;
        bottom: -10px;
      }
      #${BRAND_ID}::after {
        width: 6px;
        height: 6px;
        left: 0;
        bottom: -19px;
      }
      #${BRAND_ID} img {
        display: block;
        width: 27px;
        height: 27px;
        object-fit: contain;
      }
      #${BRAND_ID} .ai-skin-brand-label { display: none !important; }
      #${MASCOT_ID} {
        position: fixed;
        z-index: 2147482999;
        display: none;
        pointer-events: none;
        user-select: none;
        object-fit: contain;
        object-position: bottom center;
        filter: drop-shadow(0 4px 7px rgba(20, 24, 38, .18));
        will-change: left, top, width, height;
        transition: left .08s linear, top .08s linear, width .08s linear;
      }
      #${BADGE_ID} {
        position: fixed;
        z-index: 2147483000;
        pointer-events: none;
        user-select: none;
        white-space: nowrap;
        box-sizing: border-box;
        padding: 2px 9px 4px;
        border-radius: 7px 7px 2px 2px;
        box-shadow: 0 2px 8px rgba(30, 50, 90, .18);
        transform: translateY(-72%);
        opacity: .97;
        transition: left .08s linear, top .08s linear;
      }
    `;
    document.documentElement.appendChild(style);
  }

  function visible(el) {
    if (!(el instanceof HTMLElement)) return false;
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 80 && r.height > 12 &&
      s.display !== "none" && s.visibility !== "hidden" &&
      Number(s.opacity) !== 0;
  }

  function findChatGPTComposerShell(input) {
    if (!(input instanceof HTMLElement)) return null;

    // 必须是 ChatGPT 当前的真实聊天输入框
    const isChatGPTInput = input.matches(
      'div.ProseMirror[contenteditable="true"][data-composer-markdown]'
    );

    if (!isChatGPTInput) return null;

    // 向上寻找真正的 Composer 主体
    const shell = input.closest('[data-composer-body]');

    if (!shell) return null;

    const rect = shell.getBoundingClientRect();

    // 基本有效性检查
    if (
      rect.width < 280 ||
      rect.height < 35 ||
      rect.width > window.innerWidth ||
      rect.bottom < 0 ||
      rect.top > window.innerHeight
    ) {
      return null;
    }

    return shell;
  }

  function findInput() {

    // ChatGPT 使用专属识别规则
    if (platform === "chatgpt") {

      const selectors = [
        // ChatGPT 当前使用的 ProseMirror 输入框
        'div.ProseMirror[contenteditable="true"][data-composer-markdown]',

        // 兼容其他 ChatGPT 输入框版本
        '#prompt-textarea',
        '[data-testid="prompt-textarea"]',
        '[data-testid="composer"] textarea',
        '[data-testid="composer"] [contenteditable="true"]',
        '[data-testid*="composer"] [contenteditable="true"]',
        '[data-testid="composer"] [role="textbox"]',
        '[data-testid*="composer"] [role="textbox"]'
      ];

      const candidates = [
        ...document.querySelectorAll(selectors.join(","))
      ].filter(el =>
        visible(el) &&
        !el.closest(`#${BADGE_ID}, #${MASCOT_ID}, #${BRAND_ID}`) &&
        findChatGPTComposerShell(el)
      );

      candidates.sort((a, b) => {
        const ra = findChatGPTComposerShell(a).getBoundingClientRect();
        const rb = findChatGPTComposerShell(b).getBoundingClientRect();

        return rb.bottom - ra.bottom;
      });

      return candidates[0] || null;
    }

    // 其他国产 AI 保留原来的识别逻辑
    const candidates = [
      ...document.querySelectorAll(INPUT_SELECTOR)
    ].filter(el =>
      visible(el) &&
      !el.closest(`#${BADGE_ID}`)
    );

    candidates.sort((a, b) => {
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();

      const score = r =>
        r.width * Math.min(r.height, 140) + r.bottom * 0.18;

      return score(rb) - score(ra);
    });

    return candidates[0] || null;
  }

  function findComposerAnchor(input) {

    // ChatGPT：只允许定位到经过验证的 Composer
    if (platform === "chatgpt") {
      return findChatGPTComposerShell(input);
    }

    // 其他平台保持原有逻辑
    let node = input.parentElement;
    const candidates = [];

    for (
      let depth = 0;
      node && node !== document.body && depth < 10;
      depth++, node = node.parentElement
    ) {
      const rect = node.getBoundingClientRect();
      const style = getComputedStyle(node);

      if (
        rect.width >= 320 &&
        rect.width <= window.innerWidth * 1.05 &&
        rect.height >= 55 &&
        rect.height <= 500 &&
        rect.width / rect.height > 1.2
      ) {
        const buttons = node.querySelectorAll(
          'button, [role="button"]'
        ).length;

        const hasBorder =
          parseFloat(style.borderTopWidth) > 0 ||
          parseFloat(style.borderBottomWidth) > 0;

        const hasRadius = parseFloat(style.borderRadius) >= 8;
        const hasShadow = style.boxShadow !== "none";

        let score = 0;

        if (buttons >= 2) score += 4;
        if (hasBorder) score += 3;
        if (hasRadius) score += 3;
        if (hasShadow) score += 2;
        if (rect.height >= 100) score += 2;

        candidates.push({
          element: node,
          score,
          area: rect.width * rect.height
        });
      }
    }

    candidates.sort(
      (a, b) => b.score - a.score || b.area - a.area
    );

    return candidates[0]?.element || input.parentElement;
  }

  function getBadge() {
    let badge = document.getElementById(BADGE_ID);
    if (!badge) {
      badge = document.createElement("div");
      badge.id = BADGE_ID;
      document.documentElement.appendChild(badge);
    }
    return badge;
  }

  function getMascot() {
    let mascot = document.getElementById(MASCOT_ID);
    if (!mascot) {
      mascot = document.createElement("img");
      mascot.id = MASCOT_ID;
      mascot.alt = "";
      mascot.setAttribute("aria-hidden", "true");
      mascot.draggable = false;
      document.documentElement.appendChild(mascot);
    }
    return mascot;
  }

  function getBrand() {
    let brand = document.getElementById(BRAND_ID);
    if (!brand) {
      brand = document.createElement("div");
      brand.id = BRAND_ID;
      const icon = document.createElement("img");
      icon.alt = "";
      icon.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.className = "ai-skin-brand-label";
      brand.append(icon, label);
      document.documentElement.appendChild(brand);
    }
    return brand;
  }

  function hideDecorations() {
    const badge = document.getElementById(BADGE_ID);
    const mascot = document.getElementById(MASCOT_ID);
    const brand = document.getElementById(BRAND_ID);
    if (badge) badge.style.display = "none";
    if (mascot) mascot.style.display = "none";
    if (brand) brand.style.display = "none";
  }

  function applyDecorationStyle() {
    const badge = getBadge();
    const cfg = settings.platforms[platform];
    badge.textContent = cfg.text || platform;
    badge.style.color = "#FFFFFF";
    badge.style.fontSize = `${Math.max(10, Math.min(48, Number(cfg.fontSize) || 18))}px`;
    badge.style.fontWeight = String(cfg.fontWeight || 800);
    badge.style.fontStyle = cfg.italic ? "italic" : "normal";
    badge.style.fontFamily = 'system-ui, -apple-system, "Segoe UI", sans-serif';
    badge.style.background = cfg.color || "#4B75D8";
    badge.style.border = `1px solid ${cfg.color || "#4B75D8"}`;
  }

  function updatePosition() {
    raf = 0;
    const cfg = settings.platforms[platform];
    const badge = document.getElementById(BADGE_ID);

    if (!settings.globalEnabled || !cfg?.enabled || !currentAnchor?.isConnected) {
      hideDecorations();
      if (!currentAnchor?.isConnected) scheduleScan();
      return;
    }

    const rect = currentAnchor.getBoundingClientRect();
    if (rect.width < 100 || rect.height < 30 ||
      rect.bottom < 0 || rect.top > window.innerHeight) {
      hideDecorations();
      return;
    }

    // IMAGE MODE: hide the wordmark and render the selected local character.
    if (cfg.mode === "mascot") {
      if (badge) badge.style.display = "none";

      const pet = getMascot();
      const character = cfg.mascot === "female" ? "female" : "male";
      const size = Math.max(76, Math.min(190, Number(cfg.mascotSize) || 126));
      const ratio = character === "female" ? (600 / 429) : (600 / 463);
      const scale = platform === "chatgpt" ? 0.82 : 1;
      const width = size * scale;
      const height = width / ratio;

      if (pet.dataset.character !== character) {
        pet.dataset.character = character;
        pet.onload = () => {
          pet.style.display = "block";
          scheduleUpdate();
        };
        pet.onerror = () => {
          pet.style.display = "none";
          console.error("[AI Chatbox Companion] Mascot asset failed to load:", pet.src);
        };
        pet.src = chrome.runtime.getURL(`assets/mascots/${character}.webp`);
      }

      // Place above the composer, aligned to its right side. The image is
      // transparent and does not intercept clicks or cover the editor.
      const baseLeft = rect.right - width - 18;
      const baseTop = rect.top - height + (platform === "chatgpt" ? 10 : 30);
      const left = Math.max(8, Math.min(
        window.innerWidth - width - 8,
        baseLeft + (Number(cfg.mascotOffsetX) || 0)
      ));
      const top = Math.max(4, baseTop + (Number(cfg.mascotOffsetY) || 0));

      pet.style.width = `${width}px`;
      pet.style.height = `${height}px`;
      pet.style.left = `${left}px`;
      pet.style.top = `${top}px`;
      pet.style.display = "block";

      // Independent platform identifier: custom lightweight SVG + readable name.
      if (cfg.brandEnabled !== false) {
        const brand = getBrand();
        const icon = brand.querySelector("img");
        const label = brand.querySelector(".ai-skin-brand-label");
        const brandFile = `${platform}.svg`;

        if (brand.dataset.platform !== platform) {
          icon.src = chrome.runtime.getURL(
            `assets/brands/${brandFile}`
          );
          brand.dataset.platform = platform;
        }

        label.textContent = ({
          deepseek: "DeepSeek",
          doubao: "豆包",
          qianwen: "Qwen",
          yuanbao: "元宝",
          chatgpt: "ChatGPT"
        })[platform] || platform;
        const iconSize = Math.max(18, Math.min(40, Number(cfg.brandSize) || 28));
        const bubbleSize = Math.max(40, Math.min(58, iconSize + 20));
        brand.style.width = `${bubbleSize}px`;
        brand.style.height = `${Math.round(bubbleSize * 0.92)}px`;
        icon.style.width = `${iconSize}px`;
        icon.style.height = `${iconSize}px`;

        // Place the thought cloud near the mascot's head; trailing circles point to the character.
        let bubbleLeft = left + width * 0.58 + (Number(cfg.bubbleOffsetX) || 0);
        let bubbleTop = top - bubbleSize * 0.58 + (Number(cfg.bubbleOffsetY) || 0);
        bubbleLeft = Math.max(6, Math.min(window.innerWidth - bubbleSize - 6, bubbleLeft));
        bubbleTop = Math.max(4, bubbleTop);
        brand.style.left = `${bubbleLeft}px`;
        brand.style.top = `${bubbleTop}px`;
        brand.style.display = "flex";
      } else {
        const brand = document.getElementById(BRAND_ID);
        if (brand) brand.style.display = "none";
      }
      return;
    }

    // TEXT MODE: hide the image and render the platform wordmark.
    const pet = document.getElementById(MASCOT_ID);
    const brand = document.getElementById(BRAND_ID);
    if (pet) pet.style.display = "none";
    if (brand) brand.style.display = "none";

    applyDecorationStyle();
    badge.style.display = "block";

    if (platform === "chatgpt") {
      const compact = rect.height < 92;
      if (compact) {
        badge.textContent = "GPT";
        badge.style.width = "42px";
        badge.style.height = "21px";
        badge.style.padding = "0";
        badge.style.display = "flex";
        badge.style.alignItems = "center";
        badge.style.justifyContent = "center";
        badge.style.borderRadius = "7px 7px 4px 4px";
        badge.style.fontSize = "10px";
        badge.style.fontWeight = "850";
        badge.style.fontStyle = "italic";
        badge.style.letterSpacing = ".35px";
        badge.style.transform = "translateY(-55%)";
      } else {
        badge.textContent = cfg.text || "ChatGPT";
        badge.style.width = "max-content";
        badge.style.height = "auto";
        badge.style.padding = "2px 9px 4px";
        badge.style.display = "block";
        badge.style.borderRadius = "7px 7px 2px 2px";
        badge.style.fontSize = `${Math.max(10, Math.min(48, Number(cfg.fontSize) || 18))}px`;
        badge.style.fontWeight = String(cfg.fontWeight || 800);
        badge.style.fontStyle = cfg.italic ? "italic" : "normal";
        badge.style.letterSpacing = ".15px";
        badge.style.transform = "translateY(-72%)";
      }
    } else {
      badge.textContent = cfg.text || platform;
      badge.style.width = "max-content";
      badge.style.height = "auto";
      badge.style.padding = "2px 9px 4px";
      badge.style.display = "block";
      badge.style.borderRadius = "7px 7px 2px 2px";
      badge.style.transform = "translateY(-72%)";
    }

    const badgeRect = badge.getBoundingClientRect();
    let left = platform === "chatgpt" && rect.height < 92
      ? rect.left + (rect.width - badgeRect.width) / 2
      : rect.right - badgeRect.width - 18;
    left = Math.max(8, Math.min(window.innerWidth - badgeRect.width - 8, left));
    const top = Math.max(28, rect.top + 2);
    badge.style.left = `${left}px`;
    badge.style.top = `${top}px`;
  }

  function scheduleUpdate() {
    if (!raf) raf = requestAnimationFrame(updatePosition);
  }

  function bindTarget(input) {
    const anchor = findComposerAnchor(input);
    if (input === currentInput && anchor === currentAnchor) {
      scheduleUpdate();
      return;
    }

    currentInput = input;
    currentAnchor = anchor;

    if (resizeObserver) resizeObserver.disconnect();
    if (window.ResizeObserver) {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      let node = anchor;
      for (let i = 0; node && node !== document.body && i < 7; i++, node = node.parentElement) {
        resizeObserver.observe(node);
      }
      if (input && input !== anchor) resizeObserver.observe(input);
    }
    scheduleUpdate();
  }

  function scan() {
    const cfg = settings.platforms[platform];
    if (!settings.globalEnabled || !cfg?.enabled) {
      hideDecorations();
      return;
    }

    const input = findInput();
    if (input) {
      bindTarget(input);
    } else {
      currentInput = null;
      currentAnchor = null;
      if (resizeObserver) resizeObserver.disconnect();
      hideDecorations();
    }
  }

  function scheduleScan() {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(scan, 150);
  }

  function loadSettings() {
    chrome.storage.local.get("aiSkinSettings", result => {
      if (chrome.runtime.lastError) return;
      settings = mergeSettings(DEFAULTS, result.aiSkinSettings || {});
      // Migrate the previous built-in Doubao green to the new orange default,
      // while preserving any color the user customized.
      if (settings.platforms.doubao.color === "#20A66A") {
        settings.platforms.doubao.color = "#E89A45";
        chrome.storage.local.set({ aiSkinSettings: settings });
      }
      scheduleScan();
      scheduleUpdate();
    });
  }

  function mergeSettings(base, incoming) {
    return {
      ...base,
      ...incoming,
      platforms: Object.fromEntries(Object.keys(base.platforms).map(key => [
        key, { ...base.platforms[key], ...(incoming.platforms?.[key] || {}) }
      ]))
    };
  }

  function start() {
    injectStyle();
    loadSettings();

    mutationObserver = new MutationObserver(() => scheduleScan());
    mutationObserver.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style", "contenteditable"]
    });

    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("scroll", scheduleUpdate, { passive: true, capture: true });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) scheduleScan();
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "local" && changes.aiSkinSettings) {
        settings = mergeSettings(DEFAULTS, changes.aiSkinSettings.newValue || {});
        scheduleScan();
        scheduleUpdate();
      }
    });
  }

  start();
})();