const DEFAULTS = globalThis.AI_SKIN_DEFAULTS;

const META = {
  deepseek: { name: "DeepSeek", color: "#4B75D8", hint: "chat.deepseek.com" },
  doubao: { name: "豆包", color: "#E5A04B", hint: "doubao.com" },
  qianwen: { name: "千问", color: "#7958C7", hint: "qianwen.com / tongyi.com" },
  yuanbao: { name: "元宝", color: "#279B83", hint: "yuanbao.tencent.com" },
  chatgpt: { name: "ChatGPT", color: "#1d1c1c", hint: "chatgpt.com" }
};

let settings = structuredClone(DEFAULTS);
let selected = "deepseek";

const $ = id => document.getElementById(id);

function mergeSettings(incoming = {}) {
  const merged = { ...DEFAULTS, ...incoming, platforms: { ...DEFAULTS.platforms } };
  for (const key of Object.keys(DEFAULTS.platforms)) {
    merged.platforms[key] = { ...DEFAULTS.platforms[key], ...(incoming.platforms?.[key] || {}) };
  }
  return merged;
}

function saveSettings() {
  return new Promise(resolve => {
    chrome.storage.local.set({ aiSkinSettings: settings }, resolve);
  });
}

function renderPlatformList() {
  const list = $("platformList");
  list.innerHTML = "";
  for (const [key, meta] of Object.entries(META)) {
    const cfg = settings.platforms[key];
    const card = document.createElement("div");
    card.className = `platform-card${selected === key ? " selected" : ""}${settings.globalEnabled ? "" : " globally-disabled"}`;
    card.innerHTML = `
      <span class="platform-dot" style="background:${meta.color}"></span>
      <span class="platform-info">
        <strong>${meta.name}</strong>
        <small>${cfg.text || "未设置"}</small>
      </span>
      <input type="checkbox"
        aria-label="启用${meta.name}"
        ${cfg.enabled ? "checked" : ""}
        ${settings.globalEnabled ? "" : "disabled"}>
    `;
    card.addEventListener("click", event => {
      if (event.target.tagName !== "INPUT") {
        selected = key;
        render();
      }
    });
    card.querySelector("input").addEventListener("change", async event => {
      settings.platforms[key].enabled = event.target.checked;
      await saveSettings();
      renderPlatformList();
      if (selected === key) loadEditor();
    });
    list.appendChild(card);
  }
}

function loadEditor() {
  const cfg = settings.platforms[selected];
  $("editorTitle").textContent = META[selected].name;
  $("platformEnabled").checked = cfg.enabled;
  $("platformEnabled").disabled = !settings.globalEnabled;
  $("decorationText").value = cfg.text;
  $("decorationColor").value = cfg.color;
  $("decorationSize").value = cfg.fontSize;
  $("fontSizeValue").textContent = `${cfg.fontSize}px`;
  $("italic").checked = !!cfg.italic;
  $("bold").checked = Number(cfg.fontWeight) >= 700;
  $("decorationMode").value = cfg.mode || "text";
  updateModeButtons();
  $("mascotCharacter").value = cfg.mascot || "male";
  $("mascotSize").value = cfg.mascotSize || 126;
  $("mascotSizeValue").textContent = `${$("mascotSize").value}px`;
  $("mascotOffsetX").value = cfg.mascotOffsetX ?? 0;
  $("mascotOffsetY").value = cfg.mascotOffsetY ?? 0;
  $("mascotOffsetXValue").textContent = `${$("mascotOffsetX").value}px`;
  $("mascotOffsetYValue").textContent = `${$("mascotOffsetY").value}px`;
  $("brandEnabled").checked = cfg.brandEnabled !== false;
  $("brandSize").value = cfg.brandSize || 28;
  $("brandSizeValue").textContent = `${$("brandSize").value}px`;
  $("bubbleOffsetX").value = cfg.bubbleOffsetX ?? 0;
  $("bubbleOffsetY").value = cfg.bubbleOffsetY ?? 0;
  $("bubbleOffsetXValue").textContent = `${$("bubbleOffsetX").value}px`;
  $("bubbleOffsetYValue").textContent = `${$("bubbleOffsetY").value}px`;
  $("brandPreviewIcon").src = `assets/brands/${selected}.svg`;
  $("brandPreviewName").textContent = `${META[selected].name} · 思考气泡`;
  $("brandPreview").style.display = cfg.brandEnabled !== false ? "flex" : "none";
  $("mascotPreview").src = `assets/mascots/${$("mascotCharacter").value}.webp`;
  updatePreview();
}

function updateModeButtons() {
  const mode = $("decorationMode").value || "text";
  $("modeText").classList.toggle("active", mode === "text");
  $("modeMascot").classList.toggle("active", mode === "mascot");
}

function applyTheme(theme) {
  const safeTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = safeTheme;
  $("themeLight").classList.toggle("active", safeTheme === "light");
  $("themeDark").classList.toggle("active", safeTheme === "dark");
}

async function setTheme(theme) {
  settings.uiTheme = theme;
  applyTheme(theme);
  await saveSettings();
}

function updatePreview() {
  const text = $("decorationText").value || META[selected].name;
  const color = $("decorationColor").value;
  const size = $("decorationSize").value;
  $("fontSizeValue").textContent = `${size}px`;
  $("previewText").textContent = text;
  $("previewText").style.color = "#FFFFFF";
  $("previewText").style.background = color;
  $("previewText").style.padding = "3px 9px 4px";
  $("previewText").style.borderRadius = "7px 7px 2px 2px";
  $("previewText").style.boxShadow = "0 4px 12px rgba(20,28,45,.24), 0 1px 2px rgba(20,28,45,.16)";
  $("previewText").style.fontSize = `${size}px`;
  $("previewText").style.fontWeight = $("bold").checked ? "800" : "400";
  $("previewText").style.fontStyle = $("italic").checked ? "italic" : "normal";
  const mascotMode = $("decorationMode").value === "mascot";
  $("textSettings").style.display = mascotMode ? "none" : "block";
  $("mascotSettings").style.display = mascotMode ? "block" : "none";
  $("mascotSizeValue").textContent = `${$("mascotSize").value}px`;
  $("mascotOffsetXValue").textContent = `${$("mascotOffsetX").value}px`;
  $("mascotOffsetYValue").textContent = `${$("mascotOffsetY").value}px`;
  $("brandSizeValue").textContent = `${$("brandSize").value}px`;
  $("bubbleOffsetXValue").textContent = `${$("bubbleOffsetX").value}px`;
  $("bubbleOffsetYValue").textContent = `${$("bubbleOffsetY").value}px`;
  $("brandPreview").style.display = $("brandEnabled").checked ? "flex" : "none";
}

async function saveEditor() {
  const cfg = settings.platforms[selected];
  if (settings.globalEnabled) {
    cfg.enabled = $("platformEnabled").checked;
  }
  cfg.mode = $("decorationMode").value;
  cfg.mascot = $("mascotCharacter").value;
  cfg.mascotSize = Number($("mascotSize").value);
  cfg.mascotOffsetX = Number($("mascotOffsetX").value);
  cfg.mascotOffsetY = Number($("mascotOffsetY").value);
  cfg.brandEnabled = $("brandEnabled").checked;
  cfg.brandSize = Number($("brandSize").value);
  cfg.bubbleOffsetX = Number($("bubbleOffsetX").value);
  cfg.bubbleOffsetY = Number($("bubbleOffsetY").value);
  cfg.text = $("decorationText").value.trim() || META[selected].name;
  cfg.color = $("decorationColor").value;
  cfg.fontSize = Number($("decorationSize").value);
  cfg.fontWeight = $("bold").checked ? 800 : 400;
  cfg.italic = $("italic").checked;
  await saveSettings();
  renderPlatformList();
  $("saveStatus").textContent = "已保存，打开的对应网页会自动更新。";
  setTimeout(() => $("saveStatus").textContent = "", 2200);
}

async function setGlobal(value) {
  settings.globalEnabled = value;

  $("globalEnabled").checked = value;
  $("globalEnabledSettings").checked = value;

  await saveSettings();

  // 重新渲染平台列表
  renderPlatformList();

  // 更新当前平台编辑界面
  loadEditor();
}

function render() {
  renderPlatformList();
  loadEditor();
}

document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === button));
    $("platformsPanel").classList.toggle("active", button.dataset.tab === "platforms");
    $("settingsPanel").classList.toggle("active", button.dataset.tab === "settings");
  });
});

["decorationText", "decorationColor", "decorationSize", "italic", "bold", "decorationMode", "mascotCharacter", "mascotSize", "mascotOffsetX", "mascotOffsetY", "brandEnabled", "brandSize", "bubbleOffsetX", "bubbleOffsetY"].forEach(id => {
  $(id).addEventListener("input", updatePreview);
  $(id).addEventListener("change", () => {
    if (id === "mascotCharacter") {
      $("mascotPreview").src = `assets/mascots/${$("mascotCharacter").value}.webp`;
    }
    updatePreview();
  });
});
$("modeText").addEventListener("click", () => {
  $("decorationMode").value = "text";
  updateModeButtons();
  updatePreview();
});
$("modeMascot").addEventListener("click", () => {
  $("decorationMode").value = "mascot";
  updateModeButtons();
  updatePreview();
});
$("themeLight").addEventListener("click", () => setTheme("light"));
$("themeDark").addEventListener("click", () => setTheme("dark"));

$("saveButton").addEventListener("click", saveEditor);
$("globalEnabled").addEventListener("change", e => setGlobal(e.target.checked));
$("globalEnabledSettings").addEventListener("change", e => setGlobal(e.target.checked));

$("resetButton").addEventListener("click", async () => {
  if (!confirm("确定恢复所有平台的默认设置吗？")) return;
  settings = structuredClone(DEFAULTS);
  await saveSettings();
  $("globalEnabled").checked = true;
  $("globalEnabledSettings").checked = true;
  render();
});

chrome.storage.local.get("aiSkinSettings", result => {
  settings = mergeSettings(result.aiSkinSettings || {});
  // Update the former built-in green default to orange; keep custom colors intact.
  if (settings.platforms.doubao.color === "#20A66A") {
    settings.platforms.doubao.color = "#E89A45";
    saveSettings();
  }
  $("globalEnabled").checked = settings.globalEnabled;
  $("globalEnabledSettings").checked = settings.globalEnabled;
  applyTheme(settings.uiTheme || "light");
  render();
});
