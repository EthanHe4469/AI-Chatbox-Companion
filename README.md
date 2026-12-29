 <div align="center">

<img src="icons/icon-master-512.png" width="100" alt="AI Chatbox Companion">

# AI Chatbox Companion

### Your AI, Always in Sight.

**让每一个 AI 对话框，都有自己的专属形象。**

一款为多 AI 网页用户设计的浏览器扩展。通过个性化艺术字、电子桌宠和平台标识，让你无需寻找网页角落的 Logo，也能一眼识别当前使用的 AI。

<p>
<img src="https://img.shields.io/badge/Version-0.5.0-7589E8?style=flat-square" />
<img src="https://img.shields.io/badge/Manifest-V3-8B72C8?style=flat-square" />
<img src="https://img.shields.io/badge/Browser-Chrome%20%7C%20Edge-4285F4?style=flat-square" />
<img src="https://img.shields.io/badge/License-MIT-4CAF50?style=flat-square" />
</p>

</div>

---

# 🌸 中文介绍

## 01 / 为什么需要它？

当你同时使用 DeepSeek、豆包、ChatGPT、Gemini 等多个 AI 网站时，有没有遇到过这样的情况：

打开几个浏览器窗口，它们的聊天界面几乎都是白色或黑色，切换窗口时很容易忘记自己当前正在和哪个 AI 对话。

AI Chatbox Companion 就是为了解决这个小问题而诞生的。

我们把 AI 平台的视觉身份放在输入框附近，让你在打字的时候，就能知道当前使用的是哪个 AI。

**不只是美化网页，更是让每一个 AI 都有自己的视觉身份。**

## 02 / 产品展示

<div align="center">

### Your AI, Always in Sight.

<img src="assets/screenshots/mainpic.png" width="100%" alt="AI Chatbox Companion 主视觉"/>

</div>

### 不同 AI，不同的视觉体验

**ChatGPT**

<img src="assets/screenshots/chatgpt.png" width="100%" alt="ChatGPT 桌宠效果"/>

**Other AI Platforms**

<img src="assets/screenshots/other-platforms.png" width="100%" alt="其他 AI 平台效果"/>

### 个性化设置

<div align="center">
<img src="assets/screenshots/settings.png" width="220" alt="插件设置界面"/>
<br/>
<sub>简洁的插件设置面板</sub>
</div>

<div align="center">
<img src="assets/screenshots/position-controls.png" width="220" alt="桌宠位置调整"/>
<br/>
<sub>独立调整人物和气泡的位置</sub>
</div>

**Decorative Typography**

<img src="assets/screenshots/typography.png" width="100%" alt="艺术字装饰模式"/>

## 03 / 核心功能

| 功能 | 说明 |
|---|---|
| 🎨 艺术字装饰 | 自定义文字、颜色、大小和字体样式 |
| 🧑‍🎨 电子桌宠 | 在 AI 输入框附近展示原创角色 |
| 💭 思考气泡 | 使用漫画式气泡展示 AI 平台标识 |
| ↔️ 自由定位 | 独立调整人物和气泡的水平、垂直位置 |
| 🧩 独立配置 | 每个平台可以拥有自己的装饰方案 |
| 💾 本地设置 | 使用浏览器扩展存储保存外观配置 |

## 04 / 支持的平台

<div align="center">

| AI Platform | Supported |
|:---:|:---:|
| DeepSeek | ✅ |
| Doubao（豆包） | ✅ |
| Qwen（通义千问） | ✅ |
| Yuanbao（腾讯元宝） | ✅ |
| ChatGPT | ✅ |

</div>

后续希望逐步支持更多主流 AI 对话网站。

## 05 / 下载与安装

**Step 1. 下载项目**

进入 GitHub 仓库，点击：

`Code → Download ZIP`

或者在 Releases 页面下载正式发布包。

**Step 2. 解压文件**

将下载的 ZIP 解压到电脑上。

**Step 3. 打开浏览器扩展管理页面**

- Chrome：`chrome://extensions/`
- Microsoft Edge：`edge://extensions/`

**Step 4. 开启开发者模式**

点击页面右上角的「开发者模式」。

**Step 5. 加载插件**

点击「加载已解压的扩展程序」，选择解压后的项目文件夹。

注意：选中的文件夹必须直接包含 `manifest.json`。

**Step 6. 开始使用**

打开支持的 AI 网站，刷新页面，点击浏览器工具栏中的插件图标，即可开始设置。

目前采用开发者模式安装，尚未上架 Chrome Web Store。GitHub 版本不会自动更新。

## 06 / 自定义你的桌宠

这是本项目比较有意思的功能。

你可以针对不同 AI 平台分别调整：

- 桌宠角色及显示大小。
- 人物水平和垂直位置。
- 思考气泡的位置。
- 气泡内平台图标的大小。
- 艺术字内容和外观。

**位置调整说明：**

- X 为正数：向右移动。
- X 为负数：向左移动。
- Y 为正数：向下移动。
- Y 为负数：向上移动。

不同 AI 网站的输入框布局不一样，因此建议逐个平台手动调整。

### 替换自己的图片素材

| 目录 | 用途 |
|---|---|
| `assets/mascots/` | 桌宠人物 |
| `assets/brands/` | AI 平台标识 |
| `icons/` | 插件图标 |
| `assets/screenshots/` | 项目展示截图 |

建议使用透明背景的 PNG 或 WebP 图片，保持主体完整，避免过多透明留白。替换素材时注意同步修改代码中的文件引用。

## 07 / 注意事项

- AI 网站更新可能改变网页结构，导致装饰位置偏移或暂时失效。
- 不同平台的输入框布局不同，可能需要自行调整。
- 当前桌宠使用单层图片，复杂的前后景穿插效果仍有进一步改进空间。
- 本项目不提供 AI 模型服务，使用时仍需遵守各 AI 平台自身的服务条款。
- 官方品牌 Logo 和第三方图片素材应遵循各自的授权及使用规范。

## 08 / 后续计划

- [ ] 更多桌宠角色和原创素材
- [ ] 可视化拖拽定位编辑器
- [ ] 用户自定义图片导入
- [ ] 更多 AI 平台适配
- [ ] 改进网页布局变化后的自动适配能力

## 09 / 关于项目

**Developer: Ethanhe**

这是一个个人开发的开源实践项目。

从一个简单的网页美化想法开始，希望把它逐步做成一个真正好用、有趣、可以由用户自由定制的浏览器扩展。

如果你喜欢这个项目，欢迎 Star ⭐、提交 Issue 或参与贡献。

---

# 🌍 English

## About

When using multiple AI websites, it can be surprisingly easy to forget which AI platform you are currently chatting with.

**AI Chatbox Companion** is a browser extension designed to make AI platforms instantly recognizable through personalized chatbox decorations, desktop mascots, and platform-specific visual identities.

Our idea is simple:

**Your AI should be recognizable right where you type.**

## Features

- **Decorative Typography** — Customize text, colors, sizes, and styles.
- **Desktop Mascots** — Add character companions beside your chat input.
- **Thought Bubbles** — Display platform icons in comic-style bubbles.
- **Flexible Positioning** — Independently adjust mascot and bubble positions.
- **Platform-specific Settings** — Customize each AI website separately.
- **Local Preferences** — Save your appearance settings in browser extension storage.

## Supported Platforms

DeepSeek · Doubao · Qwen · Yuanbao · ChatGPT

## Installation

1. Download or clone this repository.
2. Extract the ZIP archive.
3. Open `chrome://extensions/` in Chrome or `edge://extensions/` in Edge.
4. Enable Developer Mode.
5. Click **Load unpacked**.
6. Select the project directory containing `manifest.json`.
7. Open or refresh a supported AI website.

## Customization

Click the extension icon to customize each platform.

You can change mascot size, character position, thought-bubble position, icon size, and decorative typography.

Each platform has independent settings.

## Contributing

Suggestions, bug reports, and contributions are welcome.

If you encounter an issue, please provide your browser version, the affected AI website, reproduction steps, and screenshots with personal information hidden.

## Author

**Ethanhe**

Made with curiosity and a little creativity. Maintained by Eryx.

---

<div align="center">

### AI Chatbox Companion

**Your AI, Always in Sight.** 🌸

If you find this project useful, consider giving it a ⭐ Star!

</div>
