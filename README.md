# 語言學習通

從完全不會，到能開口溝通。先用 7 天學會所有語言共通的七件事，再學美式英文（60 天）、日文或韓文（各 37 天，含共通課）。

- 繁體版：https://spch321-sudo.github.io/321language/
- 简体版：https://spch321-sudo.github.io/321language/sc/

## 修改與更新

| 要改什麼 | 改哪個檔 |
| --- | --- |
| 七天共通課 | `pack-common.js` |
| 第 28 天、十二句型、救急句 | `pack-en-us.js` |
| 第 8–60 天、選修課 | `pack-en-60.js` |
| 日文課、韓文課 | `pack-ja.js`、`pack-ko.js` |
| 圖文使用說明 | `manual.html`、`manual/` |
| 功能與畫面 | `app.js`、`index.html` |

1. 只改根目錄的繁體檔。
2. 改 `sw.js` 第一行的版本號，手機才會自動換新版。
3. 改過日文或韓文課，先執行 `python3 tools/build_reading.py` 更新讀音（`reading.js`）。
4. 執行 `python3 tools/build_sc.py` 產生簡體版。

AI 對話沿用 `xiaozhi-proxy`，語音沿用 `azure-tts`，兩者只在 spch321-sudo.github.io 啟用。

英文經文：World English Bible（公有領域）。中文經文：和合本。

貴格會新埔教會・國度321空中團契
