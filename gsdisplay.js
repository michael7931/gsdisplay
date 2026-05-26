// ==UserScript==
// @name         Google Search时间语言直显
// @description  标准流式平铺，完美左对齐 Google 搜索框左边缘
// @author       michael
// @namespace    https://github.com/michael7931
// @version      0.9
// @include      http://*.google.*/search*
// @include      https://*.google.*/search*
// @grant        GM_addStyle
// @run-at       document-end
// ==/UserScript==

(function () {
  "use strict";

  // 数据定义
  const languages = { 简体中文: "lang_zh-CN", 英语: "lang_en" };
  const times = {
    "1小时内": "qdr:h",
    "24小时内": "qdr:d",
    "1周内": "qdr:w",
    "1个月内": "qdr:m",
    "3个月内": "qdr:m3",
    "6个月内": "qdr:m6",
    "1年内": "qdr:y",
    "3年内": "qdr:y3",
  };

  // 注入全新的左对齐布局样式
  GM_addStyle(`
		.zhu-clean-container {
			width: auto;
			display: flex;
			flex-direction: column;
			align-items: flex-start; /* 核心：子元素靠左对齐 */
			padding: 12px 0 12px 165px; /* 关键：165px 左边距，完美对齐最新版 Google 搜索框左边缘 */
			gap: 12px;
			font-family: Roboto, Helvetica, Arial, sans-serif;
			background-color: #202124; /* 保持与 Google 暗黑底色一致 */
			box-sizing: border-box;
		}

		/* 兼容窄屏或无侧边栏布局的微调 */
		@media screen and (max-width: 1200px) {
			.zhu-clean-container {
				padding-left: 40px; /* 在较小屏幕下自动缩进，防止缩进过多 */
			}
		}

		.zhu-filter-row {
			display: flex;
			align-items: center;
			justify-content: flex-start; /* 按钮行靠左排列 */
			gap: 12px;
			flex-wrap: wrap;
		}
		/* 类别标题：纯文本，不可点击，无边框 */
		.zhu-filter-title {
			color: #aaafb4 !important;
			font-size: 13px;
			font-weight: bold;
			margin-right: 2px;
			user-select: none;
		}
		/* 胶囊型按钮样式 */
		.zhu-filter-btn {
			color: #bdc1c6 !important;
			text-decoration: none !important;
			padding: 6px 16px;
			border: 1px solid #5f6368;
			border-radius: 16px;
			background-color: #303134;
			transition: all 0.2s ease;
			cursor: pointer;
			white-space: nowrap;
			user-select: none;
			font-size: 13px;
		}
		.zhu-filter-btn:hover {
			background-color: #47484b;
			color: #e8eaed !important;
			border-color: #8ab4f8;
		}
		.zhu-filter-btn.active {
			background-color: #38444d;
			color: #8ab4f8 !important;
			border-color: #8ab4f8;
			font-weight: bold;
		}
	`);

  function updateURL(newParams) {
    const url = new URL(window.location.href);
    for (const key in newParams) {
      if (newParams[key] === null) {
        url.searchParams.delete(key);
      } else {
        url.searchParams.set(key, newParams[key]);
      }
    }
    window.location.href = url.toString();
  }

  function isActiveButton(param, value) {
    const url = new URL(window.location.href);
    const currentVal = url.searchParams.get(param);
    if (value === null) return currentVal === null || currentVal === "";
    return currentVal === value;
  }

  // 主构建逻辑
  function buildFlowToolbar() {
    if (document.getElementById("zhu-flow-filter-toolbar")) return;

    // 选择 Google 搜索结果最上层非绝对定位的普通大容器
    const anchor =
      document.getElementById("cnt") || document.getElementById("rcnt");
    if (!anchor) return;

    const toolbar = document.createElement("div");
    toolbar.id = "zhu-flow-filter-toolbar";
    toolbar.className = "zhu-clean-container";

    // —— 渲染语言行 ——
    const langRow = document.createElement("div");
    langRow.className = "zhu-filter-row";

    const langTitle = document.createElement("span");
    langTitle.className = "zhu-filter-title";
    langTitle.textContent = "全部语言：";
    langRow.appendChild(langTitle);

    for (const [text, value] of Object.entries(languages)) {
      const btn = document.createElement("button");
      btn.textContent = text;
      btn.className = "zhu-filter-btn";
      if (isActiveButton("lr", value)) btn.classList.add("active");
      btn.addEventListener("click", () => updateURL({ lr: value }));
      langRow.appendChild(btn);
    }

    // —— 渲染时间行 ——
    const timeRow = document.createElement("div");
    timeRow.className = "zhu-filter-row";

    const timeTitle = document.createElement("span");
    timeTitle.className = "zhu-filter-title";
    timeTitle.textContent = "时间不限：";
    timeRow.appendChild(timeTitle);

    for (const [text, value] of Object.entries(times)) {
      const btn = document.createElement("button");
      btn.textContent = text;
      btn.className = "zhu-filter-btn";
      if (isActiveButton("tbs", value)) btn.classList.add("active");
      btn.addEventListener("click", () => updateURL({ tbs: value }));
      timeRow.appendChild(btn);
    }

    toolbar.appendChild(langRow);
    toolbar.appendChild(timeRow);

    // 优雅地插入到大容器的最前面，自然向下排布，自动撑开位置
    anchor.insertBefore(toolbar, anchor.firstChild);
  }

  // 持续监听，抗异步重绘
  setInterval(buildFlowToolbar, 100);
})();
