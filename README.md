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

## 聖經原文課程（3.0.0）

- 課文：`pack-he.js`、`pack-el.js`（各 40 課）。經文與字義不手打，改完執行 `python3 tools/orig/build_lessons.py` 產生 `pack-orig.js`，最後執行 `python3 tools/build_sc.py`。
- 全本原文：`orig/*.json`，由 `tools/orig/build_data.py` 產生（用法見檔頭）。中文字義在 `tools/orig/gloss-he.txt`、`gloss-el.txt`，格式是「Strong 編號 字義」。
- 拼音、朗讀文字與詞形說明：`orig.js`。聖名 יהוה 朗讀為「阿多乃」。
- 簡體版共用根目錄的 `orig/`。看過的書卷存在瀏覽器快取 `ytbt-orig`；更新 `orig/` 時要改 `app.js` 的 `?v=`。

資料來源與授權：Westminster Leningrad Codex（公有領域）；詞形分析 Open Scriptures Hebrew Bible（CC BY 4.0）；Nestle 1904 與詞形分析 biblicalhumanities.org（CC0）；Strong 字典 Open Scriptures（CC BY-SA）；和合本（公有領域）。

跟讀（3.1.0）：`app.js` 的 `flStart`、`flSay`。慢速語音由雲端以 `rate:-30%` 合成（`SLOW`），不是把音檔拉長。

## 讀聖經學英文、日文、韓文（3.2.0）

- 資料在 `bible/`：`zh/`（和合本）、`en/`（World English Bible）、`ja/`（口語訳 1955）、`ko/`（개역한글 1961），每語言一個 `lex.json` 字典。都是自動產生，不要手改。
- 要改中文字義：改 `tools/living/gloss-en.txt`、`gloss-ja.txt`、`gloss-ko.txt`（格式「字 意思」，用 `|` 或換行分隔；後面寫的優先），文法小字在 `gram-ja.txt`、`gram-ko.txt`、`kogram.py`。
- 重新產生，依序執行 `tools/living/` 的 `tok.py`、`units.py`、`names.py`、`build.py`（用法見檔頭），再執行 `tools/build_sc.py`，並把 `app.js` 讀資料的 `?v=` 加一。
- 經文來自 321互動聖經；日文振假名來自 open-bibles 的口語訳。
- 字義來源：Claude 編寫；英文較少見的字用 ECDICT（MIT）；日文、韓文沒有中文字義時顯示英文，來自 JMdict（CC BY-SA）與韓國國立國語院基礎辭典（CC BY-SA 2.0 KR）；英文音標來自 CMU 發音字典。人名地名與和合本逐節對照自動配對。

## 4.0.0 的功能（都在 `app.js`）

| 功能 | 函式 |
|---|---|
| 間隔複習：每張卡有自己的間隔 `iv` 與容易度 `e`；舊進度會自動換算 | `mig`、`nextIv`、`grade` |
| 複習三種考法（說、聽、排），聽寫排句、弱點加強 | `rMode`、`drawRv`、`toks`、`weak` |
| 今天的操練、每日紀錄 `S.log` | `todo`、`tick` |
| 耳朵課（停頓用無聲音檔，鎖住螢幕才不會中斷） | `earGo`、`earStep`、`silent` |
| 我想說、看懂一句：先找課程裡的句子（`find`），再問 AI | `vSay`、`sayAsk` |
| 找適合的起點 | `vPlace`、`plAns` |
| 整章連續聽、背經文 | `chStart`、`mmDraw` |

## 字母與拼音（4.1.0）

內容全部在 `pack-abc.js`（檔頭有格式說明），五種語言共用同一套畫面：`app.js` 的 `vAbc`（清單）、`abSee`（認）、`abWrite`（寫）、`abQuiz`（考）、`abBuild`（拼拼看）。進度存在 `S.abc`，常錯的字母存在 `S.abw`。希伯來文、希臘文的字母沿用 `pack-he.js`、`pack-el.js` 的 `ABC_HE`、`ABC_EL`。英文音標用 KK。
