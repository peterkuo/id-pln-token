# Project Knowledge (`id-pln-token`)

## 🎯 願景、憲法與真人原話
- 打造 100% 本機、零浮點誤差（`BigInt`）、對齊印尼 PT PLN (Persero) 實務收據（Struk Token Prabayar）的電費代幣正推（`Nominal Rp → kWh`）與反推（`Target kWh → Nominal Rp`）試算工具。

## 💡 給人看的技術真相與決策依據
- **DKI Jakarta 住宅 PBJT-TL 為 2,4%（非 3%）**：依 Perda Provinsi DKI Jakarta No. 1 Tahun 2024，3% 為工業／油氣採礦稅率，住宅與一般商業為 **2,4%**。
- **PLN 官方收據採內含稅（Tax-Inclusive）算法**：實務 Struk PLN 在面額 `Rp 100.000` 時，2,4% 得出 `Rp 97.656`、3% 得出 `Rp 97.087`、10% 得出 `Rp 90.909`，亦即 `Net = round(Nominal / (1 + rate))` 而非 `Nominal * (1 - rate)`。
- **手續費與 0 元邊界**：銀行／App Biaya Admin 外加在總付款金額上、絕不扣減入帳 kWh；當面額為 `Rp 0` 或目標為 `0,00 kWh` 時，不計手續費以維持乾淨零值輸出。

## ⭐ 核心決策與踩坑解法
- 全域採用印尼標準逗號小數（`2,40`、`100,00`、`5,0`）與 `allowGrouping: false`，避免小數點與千分位點混用造成百倍放大錯誤（R254）。
- 嚴守 R266 防護：`DERIVED_OUTPUT_IDS` 涵蓋 `traceRuleVal` 與所有衍生欄位；預設不夾帶個人試算數值分享（`privacy.share: "none"`），須明確點選 `#shareIncludeScenarioBtn` 才附帶 `#fragment`。

## 📥 近期收件區
- 2026-12-30：v001 初版建置，涵蓋 18 個獨立手算 Oracle 與 8 項 R230 探針。
- 2027-01-01（MAINT-0101 / v004）：完成一次官方法源核查——確認 ESDM 2027 Q1（Jan–Mar 2027）13 類非補貼與 24 類補貼住宅電價維持 Permen ESDM 7/2024 原價未調漲；補齊 UU HKPD No. 1/2022 Pasal 58（PBJT-TL 上限 10%）、Perda DKI Jakarta No. 1/2024（2.4%）、UU No. 10/2020（Bea Meterai > Rp 5M = Rp 10,000）、PLN 內含稅代幣與外加手續費模型、`0,01 kWh` 電表精度；將 `docs/LAW-SPEC.md` 升為 `R0-VERIFIED`（有效窗延至 `2027-03-31`，`reviewDue: 2027-04-01`），保留 `id-pln-esdm-2026` 並新增 `id-pln-esdm-2027-q1` 與第 19 筆 Q1 2027 Oracle。本機全閘門綠燈待 Codex 獨立複驗。
