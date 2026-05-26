# Google Search 时间语言直显 (Google Search Filter Toolbar)

一个为 Google 搜索量身定制的油猴（Tampermonkey）脚本。它将 Google 隐藏在“工具”菜单深处的时间筛选（tbs）和语言筛选（lr）功能直接提取出来，以**优雅的、完美左对齐搜索框**的胶囊按钮形式平铺在搜索结果顶部。

---

## 🚀 功能特点

* ⚡ **直观显眼**：免去多次点击“工具”菜单的繁琐步骤，一键切换时间范围和语言。
* 🎨 **完美适配暗黑模式**：原生适配 Google 暗黑主题（Dark Mode），背景色与按钮样式视觉统一。
* 📐 **极致对齐**：经过精心调校，在桌面端完美左对齐最新版 Google 搜索框的左边缘；同时支持响应式微调，在窄屏下自动缩进。
* 🔄 **动态抗重绘**：采用持续监听机制，防止 Google 页面异步刷新或懒加载导致工具栏消失。

---

## 📦 支持的筛选维度

| 维度 | 可选快捷标签 |
| :--- | :--- |
| **语言筛选** | 简体中文、英语 |
| **时间筛选** | 1小时内、24小时内、1周内、1个月内、3个月内、6个月内、1年内、3年内 |

---

## 🛠️ 安装指南

### 前提条件
你的浏览器需要先安装 **Tampermonkey（油猴）** 插件。
* [Chrome 扩展商店下载](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
* [Edge 扩展商店下载](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpbfffembgandgfeifiejbbbba)
* [Firefox 附加组件下载](https://addons.mozilla.org/zh-CN/firefox/addon/tampermonkey/)

### 手动安装步骤
1. 点击浏览器右上角的 **Tampermonkey** 图标，选择 **“添加新脚本”**。
2. 清空编辑器中的默认代码。
3. 将本脚本的完整代码复制并粘贴到编辑器中。
4. 按下快捷键 `Ctrl + S` (Windows) 或 `Cmd + S` (Mac) 保存脚本。
5. 打开 Google 搜索任意内容，即可看到顶部的快捷筛选工具栏。

---

## ⚙️ 自定义扩展（进阶）

如果你需要添加更多的语言或修改时间段，可以自行在代码前端的 `数据定义` 部分进行修改：

```javascript
// 你可以自由添加其他语言或调整时间
const languages = { 
  "简体中文": "lang_zh-CN", 
  "繁体中文": "lang_zh-TW", // 示例：新增繁体
  "英语": "lang_en" 
};

const times = {
  "1小时内": "qdr:h",
  "24小时内": "qdr:d",
  // ... 保持或修改其他参数
};