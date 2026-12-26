<div align="center">

# AI Chatbox Companion

### Your AI, Always in Sight.

A browser extension that helps you instantly recognize which AI platform you are using through customizable chatbox decorations, visual identities, and desktop mascots.

**DeepSeek · Doubao · Qwen · Yuanbao · ChatGPT**

[English](#english) | [简体中文](#简体中文)

</div>

---

## English

### Why this project?

When using several AI websites at the same time, their chat interfaces can look very similar. Switching between multiple browser tabs or windows makes it easy to lose track of which AI platform you are currently talking to.

AI Chatbox Companion adds a recognizable visual identity directly around the chat input area. Instead of looking around the page to find a logo or website name, you can identify the platform near the place where you type.

The project is built as a lightweight browser extension and is intended for personal customization and experimentation.

### Features

- **At-a-glance platform recognition** — distinguish supported AI websites through chatbox decorations.
- **Custom typography** — customize decorative text, color, size, weight, and style.
- **Desktop mascots** — display a character around the chat input area.
- **Comic-style thought bubble** — show a platform-specific icon near the mascot.
- **Independent positioning** — adjust mascot and thought-bubble positions separately for each platform.
- **Per-platform settings** — configure each supported website independently.
- **Local preferences** — appearance settings are stored using the browser's local extension storage.

### Supported platforms

| Platform | Website |
|---|---|
| DeepSeek | https://chat.deepseek.com/ |
| Doubao | https://www.doubao.com/ |
| Qwen | https://www.qianwen.com/ |
| Yuanbao | https://yuanbao.tencent.com/ |
| ChatGPT | https://chatgpt.com/ |

Website layouts and domain patterns may change. Compatibility can therefore vary over time.

### Screenshots

> The screenshots below are project placeholders. Add your own screenshots of the real extension before publishing the repository. Do not use generated mockups as evidence of actual functionality.

| Product overview | DeepSeek |
|---|---|
| `assets/screenshots/hero.png` | `assets/screenshots/deepseek.png` |

| ChatGPT | Doubao / Qwen / Yuanbao |
|---|---|
| `assets/screenshots/chatgpt.png` | `assets/screenshots/other-platforms.png` |

| Settings | Position customization |
|---|---|
| `assets/screenshots/settings.png` | `assets/screenshots/position-controls.png` |

After adding the images, replace this section with Markdown image links, for example:

```markdown
![Product overview](assets/screenshots/hero.png)
```

### Download

1. Open the repository's **Releases** page.
2. Download the latest `AI-Chatbox-Companion-vX.Y.Z.zip` package.
3. Extract the ZIP file to a folder on your computer.

> The first public release will be attached to GitHub Releases after the project has been reviewed and tested.

### Installation (Chrome / Chromium-based browsers)

1. Extract the downloaded ZIP archive.
2. Open `chrome://extensions/` in Chrome or the equivalent extensions page in your Chromium-based browser.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the extracted project folder — the selected folder must contain `manifest.json`.
6. Open or refresh one of the supported AI websites.

This is a developer-mode installation. The extension is not currently distributed through the Chrome Web Store. Developer-mode installations do not receive automatic updates from GitHub Releases; download and load a newer release manually when updating.

### Customization guide

Open the extension popup and select the platform you want to configure.

- **Decoration mode:** choose decorative text or a desktop mascot.
- **Mascot character:** select the available character.
- **Mascot size:** change the character's displayed size.
- **Mascot position:** adjust horizontal and vertical offsets.
- **Thought-bubble icon:** enable or disable the bubble and adjust its icon size.
- **Thought-bubble position:** adjust horizontal and vertical offsets independently from the mascot.
- **Typography:** customize the decorative text, color, size, and style.

Position settings are independent for each platform. Positive horizontal offsets move an element to the right; negative values move it to the left. Positive vertical offsets move it down; negative values move it up.

The exact appearance depends on each website's current layout and may require individual adjustment.

### Replace mascot and platform artwork

- Mascot files are stored in `assets/mascots/`.
- Platform icon files are stored in `assets/brands/`.
- Extension toolbar icons are stored in `icons/`.
- README screenshots belong in `assets/screenshots/`.

Keep replacement files compatible with the paths and formats referenced by the extension. The current mascot assets use WebP and platform marks use SVG. If you change a filename or extension, update the corresponding references in `scripts/content.js` and `manifest.json` where applicable.

For best results, use transparent artwork with tightly cropped content and avoid excessive empty margins.

### Privacy and permissions

The extension requests the `storage` permission to save appearance preferences. It declares access to the supported AI website domains so that its content script can add and position visual decorations on those pages.

The extension is designed for visual customization. Before publishing, review the source code and verify its actual behavior and permissions. Do not enter sensitive information into third-party websites unless you trust those services. This project does not provide or operate the AI services themselves.

### Known limitations

- Website redesigns may change the DOM and break or shift decorations.
- Different AI websites use different input-box layouts; positioning may need manual adjustment.
- This release uses the current mascot artwork as a single image layer. Advanced foreground/background arm layering is not included.
- The extension is tested manually; compatibility with every browser version or website variant is not guaranteed.

### Roadmap

- [ ] Add real product screenshots and usage demonstrations.
- [ ] Improve compatibility monitoring for website layout changes.
- [ ] Add a visual drag-and-drop positioning editor.
- [ ] Support user-imported mascot and platform icon assets.
- [ ] Explore additional AI chat platforms.

### Feedback and contributions

Bug reports, feature ideas, and pull requests are welcome. When reporting an issue, include:

- Browser name and version.
- AI platform and page URL (remove private conversation identifiers if present).
- A screenshot showing the issue, with personal information hidden.
- Steps to reproduce the problem.

### Author

**Ethanhe**

### License

No open-source license has been selected for this repository yet. Until a license is added, the source code is publicly viewable but reuse, redistribution, and modification are not automatically granted. A license will be added before the first public release.

---

## 简体中文

### 项目介绍

同时使用多个 AI 网站时，不同产品的聊天界面往往非常相似。当我们在多个浏览器标签页或窗口之间切换时，很容易忘记当前正在使用哪个 AI。

AI Chatbox Companion 希望解决这个小而真实的问题：通过对话框附近的视觉装饰，让用户在输入内容时就能快速识别当前 AI 平台，而不必再移动视线去寻找网页左上角的产品名称或 Logo。

这是一个轻量级浏览器扩展项目，主要用于个性化定制和技术实践。

### 主要功能

- **快速识别 AI 平台：** 通过输入框附近的装饰区分不同 AI 网站。
- **艺术字装饰：** 自定义文字、颜色、大小、粗细和样式。
- **电子桌宠：** 在对话输入区域附近显示角色形象。
- **漫画思考气泡：** 在桌宠附近展示当前平台的识别图标。
- **独立位置调整：** 分别调整人物和思考气泡的位置。
- **平台独立配置：** 每个平台可以单独设置装饰样式。
- **本地保存设置：** 外观偏好通过浏览器扩展本地存储保存。

### 支持平台

- DeepSeek
- 豆包（Doubao）
- 通义千问（Qwen）
- 腾讯元宝（Yuanbao）
- ChatGPT

各平台网页布局可能发生变化，因此插件适配情况也可能随之变化。

### 产品截图

正式发布前，请在 `assets/screenshots/` 中放入自己实际运行插件的截图：

| 图片 | 建议内容 |
|---|---|
| `hero.png` | 产品主视觉，展示人物和对话框装饰 |
| `deepseek.png` | DeepSeek 实际效果 |
| `chatgpt.png` | ChatGPT 实际效果 |
| `other-platforms.png` | 豆包、千问或元宝效果 |
| `settings.png` | 插件设置界面 |
| `position-controls.png` | 人物与气泡位置调整界面 |

请使用真实产品截图，不要使用 AI 生成的界面图冒充实际运行效果。上传前注意隐藏聊天内容、账号信息和其他个人隐私。

### 下载方式

1. 进入 GitHub 仓库的 **Releases** 页面。
2. 下载最新版本的 ZIP 安装包。
3. 将压缩包解压到电脑上的文件夹。

首次公开发布时，我们会在 GitHub Releases 中提供正式安装包。

### 安装教程（Chrome / Chromium 内核浏览器）

1. 解压下载的 ZIP 文件。
2. 在 Chrome 地址栏打开 `chrome://extensions/`。
3. 开启右上角的「开发者模式」。
4. 点击「加载已解压的扩展程序」。
5. 选择解压后的项目文件夹，确保该文件夹内直接包含 `manifest.json`。
6. 打开或刷新支持的 AI 网站。

目前采用开发者模式安装，尚未上架 Chrome Web Store。通过 GitHub 下载的版本不会自动更新，更新时需要手动下载新版本并重新加载。

### 自定义设置说明

点击浏览器工具栏中的插件图标，选择需要配置的平台。

- **装饰类型：** 选择艺术字或电子桌宠。
- **角色选择：** 选择可用的人物角色。
- **桌宠大小：** 调整人物显示尺寸。
- **人物位置：** 分别调整水平和垂直位置。
- **思考气泡：** 开启或关闭气泡，并调整内部图标大小。
- **气泡位置：** 独立调整气泡相对于人物的位置。
- **艺术字：** 调整文字内容、颜色、大小和样式。

每个平台的位置设置相互独立。水平偏移为正数时向右移动，为负数时向左移动；垂直偏移为正数时向下移动，为负数时向上移动。

由于各 AI 网站的输入框布局不同，建议针对每个平台分别调整。

### 图片素材替换

- 桌宠图片：`assets/mascots/`
- 平台图标：`assets/brands/`
- 插件工具栏图标：`icons/`
- README 产品截图：`assets/screenshots/`

替换素材时，请保持文件路径、文件名和格式与代码引用一致。目前桌宠使用 WebP，平台标识使用 SVG。如果更改文件名或扩展名，需要同步修改 `scripts/content.js` 和必要的 `manifest.json` 资源声明。

建议使用透明背景、主体裁剪紧凑的图片，避免画布留白过多。

### 隐私与权限说明

插件申请 `storage` 权限，用于保存外观设置；同时声明支持的 AI 网站域名，以便在这些网页中运行内容脚本，添加和定位视觉装饰。

本项目定位为网页视觉定制工具。正式发布前，请检查源代码和实际权限行为。插件本身不提供 AI 模型服务，也不替代各 AI 平台的隐私政策。

### 已知限制

- AI 网站改版可能导致网页元素定位失效或偏移。
- 各平台输入框布局不同，可能需要手动调整人物和气泡位置。
- 当前桌宠使用单张图片，尚未实现手臂穿越边框的复杂前后景分层。
- 目前以人工测试为主，不保证兼容所有浏览器版本和网页变体。

### 后续计划

- [ ] 补充真实产品截图和使用演示。
- [ ] 改进对网站布局变化的适配。
- [ ] 增加可视化拖拽定位编辑器。
- [ ] 支持用户导入桌宠和平台图标素材。
- [ ] 探索更多 AI 对话平台。

### 反馈与贡献

欢迎提交 Bug、功能建议和 Pull Request。反馈问题时，请尽量提供：

- 浏览器名称和版本。
- AI 平台名称及网页地址（注意删除私人会话标识）。
- 隐藏个人信息后的问题截图。
- 可以复现问题的操作步骤。

### 作者

**Ethanhe**

### 开源许可证

目前尚未为本仓库选择开源许可证。在正式添加许可证之前，公开可见不等于允许他人自由复制、修改或分发代码。我们会在首次正式公开发布前确定并添加许可证。
# AI-Chatbox-Companion
