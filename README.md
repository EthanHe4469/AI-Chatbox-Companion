<div align="center">

<img src="icons/icon-master-512.png" width="128" alt="AI Chatbox Companion icon">

# AI Chatbox Companion

### Your AI, Always in Sight.

**A little visual companion for people who use multiple AI platforms.**

[English](#english) · [简体中文](#简体中文)

![Version](https://img.shields.io/badge/version-0.5.0-6C8CF5?style=for-the-badge)
![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Edge-4285F4?style=for-the-badge)
![Status](https://img.shields.io/badge/status-personal%20open--source%20project-8B72C8?style=for-the-badge)

</div>

---

## English

### Why AI Chatbox Companion?

When several AI websites are open at once, their chat interfaces can look surprisingly alike. It is easy to type a question into the wrong tab.

**AI Chatbox Companion puts each platform's visual identity next to the place where you type.** With decorative typography, a desktop mascot and a platform icon in a thought bubble, you can recognize the AI you are talking to at a glance.

### At a glance

| Chatbox decoration | Desktop mascot | Personal positioning |
|:--:|:--:|:--:|
| Decorative platform lettering | Character beside the composer | Independent X/Y offsets per site |

### Screenshots

> These are screenshots of the actual extension UI. Add or replace them with your latest captures as the interface evolves.

<div align="center">

**Settings panel**

<img src="assets/screenshots/settings.png" width="420" alt="AI Chatbox Companion settings panel">

**Fine-tune mascot and thought-bubble positions**

<img src="assets/screenshots/position-controls.png" width="420" alt="Position customization controls">

**Decorative typography mode**

<img src="assets/screenshots/typography.png" width="420" alt="Decorative typography customization">

</div>

### Supported platforms

| Platform | Website |
|---|---|
| DeepSeek | [chat.deepseek.com](https://chat.deepseek.com/) |
| Doubao | [doubao.com](https://www.doubao.com/) |
| Qwen | [qianwen.com](https://www.qianwen.com/) |
| Yuanbao | [yuanbao.tencent.com](https://yuanbao.tencent.com/) |
| ChatGPT | [chatgpt.com](https://chatgpt.com/) |

Compatibility depends on each website's current page structure. Website updates may require selector or positioning adjustments.

### Features

- **At-a-glance recognition** — identify the active AI platform around the chat input.
- **Decorative typography** — customize the platform text, color, size and style.
- **Desktop mascots** — add a character beside the chat composer.
- **Thought-bubble identity** — display a platform icon in a comic-style bubble.
- **Per-platform positioning** — adjust mascot and bubble size and X/Y offsets independently for each website.
- **Local preferences** — save appearance settings in the browser's extension storage.

### Download

1. Open the repository's [Releases](../../releases) page.
2. Download the latest `AI-Chatbox-Companion-*.zip` package.
3. Extract it to a folder on your computer.

If no release package is available yet, use the **Code → Download ZIP** option or clone the repository.

### Install on Chrome or Edge

1. Extract the downloaded ZIP.
2. Open `chrome://extensions/` in Chrome, or `edge://extensions/` in Microsoft Edge.
3. Turn on **Developer mode**.
4. Click **Load unpacked**.
5. Select the extracted `AI-Chatbox-Companion` folder — the selected folder must contain `manifest.json`.
6. Open or refresh a supported AI website.

This project is currently installed through browser developer mode and is not distributed through the Chrome Web Store. GitHub downloads do not update automatically; download and load a newer version manually.

### Customize the mascot and bubble

1. Click the extension icon in the browser toolbar.
2. Select the AI platform you want to customize.
3. Choose typography or desktop-mascot mode.
4. Adjust the mascot's size and horizontal/vertical position.
5. Adjust the thought bubble's icon size and horizontal/vertical position.
6. Save the settings for that platform.

**Position guide:** positive X moves right; negative X moves left. Positive Y moves down; negative Y moves up. Each platform has its own settings, so ChatGPT adjustments do not affect DeepSeek, Doubao, Qwen or Yuanbao.

Different websites use different composer layouts. You may need to fine-tune each platform separately.

### Replace artwork

- Mascots: `assets/mascots/`
- Platform marks: `assets/brands/`
- Extension icons: `icons/`
- README screenshots: `assets/screenshots/`

Keep filenames and formats consistent with the references in the source code. Mascots currently use WebP and platform marks use SVG. Use transparent artwork with minimal empty margins for the best alignment.

### Privacy and permissions

The extension uses browser extension storage for appearance preferences and runs its content script on the supported AI websites to place visual decorations. Review `manifest.json` for the requested permissions and host access.

The project is intended for interface customization; it does not provide AI services. Website content and account data remain subject to each AI provider's own terms and privacy policy.

### Known limitations

- Website redesigns may change page elements and affect decoration placement.
- Different input-box layouts may require manual positioning.
- Current mascots are single-layer images; advanced arm-behind/arm-over-frame compositing is not included.
- Compatibility is not guaranteed for every browser version or website variant.

### Roadmap

- [ ] Add more real-world platform screenshots.
- [ ] Build a visual drag-and-drop positioning editor.
- [ ] Support importing custom mascot and platform artwork.
- [ ] Improve resilience to AI website layout changes.
- [ ] Explore support for additional AI platforms.

### Feedback and contributions

Bug reports and feature suggestions are welcome. Please include your browser version, the affected AI platform, reproduction steps and a screenshot with personal information hidden.

### Author

**Ethanhe**

### License

A license has not yet been added. Until a license is included in the repository, public visibility should not be interpreted as permission to reuse, modify or redistribute the code. A license will be selected before the first formal release.

---

## 简体中文

### 为什么做这个项目？

当我们同时打开多个 AI 网站时，它们的聊天界面往往很相似。在多个标签页或窗口之间切换，很容易把问题输入到错误的 AI 对话框。

**AI Chatbox Companion 希望把 AI 的身份标识放到你正在打字的位置旁边。** 通过艺术字、电子桌宠和思考气泡中的平台图标，让你不用特意寻找网页左上角的产品名称，也能快速确认当前使用的是哪个 AI。

### 功能一览

| 对话框艺术字 | 电子桌宠 | 独立位置调整 |
|:--:|:--:|:--:|
| 平台文字装饰 | 输入框旁的角色形象 | 各平台分别调整 X/Y 位置 |

### 产品截图

> 以下展示插件设置界面的实际截图。后续可以用更新后的真实截图替换。

<div align="center">

**设置面板**

<img src="assets/screenshots/settings.png" width="420" alt="插件设置面板">

**人物与思考气泡位置调整**

<img src="assets/screenshots/position-controls.png" width="420" alt="位置调整控件">

**艺术字模式**

<img src="assets/screenshots/typography.png" width="420" alt="艺术字设置">

</div>

### 支持平台

- DeepSeek
- 豆包（Doubao）
- 通义千问（Qwen）
- 腾讯元宝（Yuanbao）
- ChatGPT

网页改版可能改变页面结构，因此适配效果也可能需要相应调整。

### 主要功能

- **快速识别 AI：** 在对话输入框附近显示平台视觉标识。
- **艺术字装饰：** 自定义平台文字、颜色、大小和样式。
- **电子桌宠：** 在输入框附近显示人物形象。
- **漫画思考气泡：** 在气泡中显示对应 AI 平台的图标。
- **独立位置调整：** 每个平台可以分别调整人物和气泡的大小、水平位置与垂直位置。
- **本地保存：** 外观配置保存在浏览器扩展本地存储中。

### 下载方式

1. 进入仓库的 [Releases](../../releases) 页面。
2. 下载最新的 `AI-Chatbox-Companion-*.zip`。
3. 解压到电脑上的文件夹。

如果暂时没有 Release 安装包，可以使用 GitHub 的 **Code → Download ZIP** 下载源码。

### Chrome / Edge 安装教程

1. 解压下载的 ZIP。
2. Chrome 打开 `chrome://extensions/`；Edge 打开 `edge://extensions/`。
3. 开启「开发者模式」。
4. 点击「加载已解压的扩展程序」。
5. 选择解压后的 `AI-Chatbox-Companion` 文件夹，确保其中直接包含 `manifest.json`。
6. 打开或刷新支持的 AI 网站。

目前通过浏览器开发者模式安装，尚未上架 Chrome Web Store。GitHub 下载的版本不会自动更新，升级时需要手动下载并重新加载。

### 如何调整桌宠和气泡？

1. 点击浏览器工具栏中的插件图标。
2. 选择需要调整的 AI 平台。
3. 选择艺术字或电子桌宠模式。
4. 调整人物大小、水平位置和垂直位置。
5. 调整思考气泡的图标大小、水平位置和垂直位置。
6. 保存当前平台设置。

**位置说明：** X 正数向右，X 负数向左；Y 正数向下，Y 负数向上。每个平台独立保存，调整 ChatGPT 不会影响 DeepSeek、豆包、千问或元宝。

由于各家网站输入框布局不同，建议逐个平台微调。

### 如何替换图片素材？

- 桌宠：`assets/mascots/`
- AI 平台图标：`assets/brands/`
- 插件图标：`icons/`
- README 截图：`assets/screenshots/`

替换时请保持文件名和格式与代码引用一致。目前桌宠使用 WebP，平台图标使用 SVG。建议使用透明背景、主体裁剪紧凑的图片，避免画布留白过多。

### 隐私与权限

插件使用浏览器扩展本地存储保存外观偏好，并在支持的 AI 网站中运行内容脚本以添加视觉装饰。具体权限和网站访问范围请查看 `manifest.json`。

本项目只用于网页界面美化，不提供 AI 服务。网页内容和账号数据仍受各 AI 平台自身的服务条款及隐私政策约束。

### 已知限制

- AI 网站改版可能导致网页元素定位变化。
- 不同输入框布局可能需要手动调整位置。
- 当前桌宠使用单层图片，尚未实现手臂跨越边框的复杂前后景合成。
- 不保证兼容所有浏览器版本和网站变体。

### 后续计划

- [ ] 增加更多真实平台效果截图。
- [ ] 开发可视化拖拽定位编辑器。
- [ ] 支持导入自定义桌宠和平台图标。
- [ ] 提高对 AI 网站布局变化的适应能力。
- [ ] 探索支持更多 AI 平台。

### 反馈与贡献

欢迎提交 Bug 和功能建议。反馈时请提供浏览器版本、对应 AI 平台、复现步骤，以及隐藏个人信息后的截图。

### 作者

**Ethanhe**

### 开源许可证

目前仓库尚未添加许可证。在正式添加许可证之前，公开可见并不代表其他人自动获得复制、修改或分发代码的许可。首次正式发布前会确定并添加许可证。
