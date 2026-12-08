# 復刻 checklist

日期：________　姓名：________

## 帳號本人｜自己完成
- [ ] Claude 桌面版或 ChatGPT 桌面版（Codex），本人帳號已登入。兩種用的是同一段 prompt。
- [ ] Google 帳號（第一天：試算表與 Apps Script；第二天：Google Flow）。
- [ ] GitHub 帳號（第一天放 LINE 操作畫面；第二天放看板網站）。
- [ ] LINE 帳號＋手機 LINE（第一天建官方帳號、收提醒；第二天送審貼圖）。
- [ ] Chrome＋ChatGPT 帳號（第一天任務一 GPT in Chrome；第二天任務二畫貼圖）。
- [ ] Supabase 帳號（第二天看板的雲端資料庫，免費方案即可）。
- [ ] 關閉 AI 的「改善模型」資料分享開關（Claude：設定 → 隱私；ChatGPT：設定 → 資料控管）。

## 第一天開始前
- [ ] 在檔案總管的「桌面」按「新增 → 資料夾」，命名「AI實戰營」。資料夾是空的就好，範例資料等一下由 AI 下載
- [ ] 打開 AI App 的工作區。Claude：左上角「</>」切到 Code，按「＋ 新增」。Codex：左上角「ChatGPT」切到「Codex」，按「檔案 → 新增專案」
- [ ] 選資料夾：桌面 → AI實戰營。Claude 按「選擇資料夾」；Codex 選好後按「信任資料夾」
- [ ] 選模型。Claude：右下角選「Sonnet」。Codex：輸入「/」→「推理」選「輕度」
- [ ] 選權限。Claude：權限模式選「接受編輯」。Codex：保持預設（只能改這個資料夾），不要選「完整存取」
- [ ] 按 Ctrl+Shift+B（Mac：Cmd+Shift+B）打開內建瀏覽器。Claude 的瀏覽器右上「⋯」把「保留 Cookie」改成比「直到結束應用程式」更長的選項
- [ ] 把內建瀏覽器窗格往左拖寬（約占畫面一半）。網站先不要登入：等 AI 出現「⏸ 請你本人操作：登入」時再登入
- [ ] 隱私：Claude 左下角頭像 → 設定 → 隱私，關閉「Help improve our AI models」；ChatGPT 設定 → 資料控管，關閉改善模型的開關

## 第二天開始前
- [ ] 在桌面新增資料夾「AI實戰營D2」。
- [ ] 打開 Claude 桌面版（Code）或 Codex 桌面版，用「AI實戰營D2」資料夾開一個工作區；模型與權限跟第一天一樣設定。
- [ ] 打開看網頁的窗格並拉寬：Claude 是內建瀏覽器（Ctrl+Shift+B）；Codex 是右上角面板按鈕打開的右側面板。
- [ ] 在這個窗格裡本人登入 GitHub（沒有帳號先到 github.com/signup 註冊）。Claude 與 Codex 的登入是分開的。
- [ ] 本人到 supabase.com 註冊並登入，按「New project」建一個免費專案（名稱例如 aiclass-board，區域選離台灣近的 Tokyo 或 Singapore；資料庫密碼自己保存，不要給 AI）。
- [ ] 左側「SQL Editor」→ 新增查詢 → 貼上復刻包「第二天資料庫/建立資料表.sql」的全部內容 → Run。
- [ ] 按專案頁上方的「Connect」（或左側 Settings → API Keys）複製兩樣：Project URL（https://….supabase.co）、Publishable key（sb_publishable_ 開頭）。填進第二天講義「討論 1」下方的兩個黃色欄位。
- [ ] 準備：ChatGPT 帳號（任務二畫貼圖）、在 creator.line.me 用 LINE 帳號填好創作者資料（任務二送審）、Google 帳號打開過 flow.google.com（任務五）。
- [ ] 找一位同事當「主管」，用他的手機回報數字與議題（任務一階段二、三與任務三要用）。

## 做完後
- [ ] 做完後：第一天的每日提醒（Apps Script 觸發）不用了就停掉；Supabase 免費專案 7 天沒用會自動暫停，要用時登入 Supabase 後台按「Resume project」。
- [ ] 交接紀錄.csv 每個任務填了：成果網址、通過／待查／未測、下一步。
