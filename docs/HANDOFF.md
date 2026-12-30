# Handoff (`id-pln-token`)

## 目前狀態
- **版本**：`v001 · Beta`（尚未推送 GitHub，待評審與最終交付）
- **定位**：印尼 PLN 預付電費代幣（Token Listrik Prabayar）正推與反推試算工具（M02 Energy Bill，`(A)` 類 `data-region="ID"`、`ID-National`、`Asia/Jakarta`、ISO 4217 `IDR`、雙語 `[id, en]` UI ＋ 18 語公開目錄名）。
- **測試矩陣**：[tools/test-profile.json](../tools/test-profile.json)（`status: confirmed`，`checkedVersion: v001`）。

## 法規與公式依據（2025–2026 實查）
1. **Kementerian ESDM / PT PLN (Persero) 2025–2026 住宅預付電價（TDL，穩定未調漲）**：
   - `R-1/TR 450 VA`（Subsidi）：`Rp 415/kWh`
   - `R-1/TR 900 VA`（Subsidi）：`Rp 605/kWh`
   - `R-1M/TR 900 VA`（RTM Non-Subsidi）：`Rp 1.352/kWh`
   - `R-1/TR 1.300 VA` & `2.200 VA`：`Rp 1.444,70/kWh`
   - `R-2/TR 3.500–5.500 VA` & `R-3/TR ≥6.600 VA`：`Rp 1.699,53/kWh`
2. **PBJT-TL（Pajak Barang dan Jasa Tertentu atas Tenaga Listrik，UU HKPD No. 1/2022 Pasal 58 上限 10%）**：
   - Perda Provinsi DKI Jakarta No. 1 Tahun 2024：住宅／非工業為 **2,4%**（工業為 3%）；通用參考 **3%**；Perda Kota Bandung Pasal 29(3) **8%**；Surabaya（Laporan PPID hlm. 93）**10%**。
   - 標準零售估計（`HALF_UP` 內含稅公式）：`Stroom Bersih = round(Nominal ÷ (1 + PBJT))`、`PBJT = Nominal − Stroom Bersih`、`kWh = round(Stroom Bersih ÷ TDL, 2 小數)`。註：不同銀行／電子錢包通路手續費規則不同，實際 PLN 官方收據捨入可能差異 `±0,01 kWh` / `±Rp 1`。
3. **銀行／電子錢包手續費（Biaya Admin）、印花稅與排除範圍**：
   - Biaya Admin 採標準銀行／電子錢包外加模型（不扣減 kWh，預設 `Rp 2.500`，可調 `Rp 0–10.000`）。
   - 單筆面額嚴格超過 `Rp 5.000.000` 加計 `Rp 10.000` Bea Meterai（UU No. 10/2020）；反推超過單筆最大代幣 `Rp 10.000.000` 時提示分筆購買。
   - 排除 2025 年 1–2 月臨時性 50% 政府電費補貼折扣（僅採 2025–2026 標準 ESDM 住宅電價）。

## 驗收與閘門
- `upgrade-fleet.mjs --apps id-pln-token --rebuild-offline --verify --smoke`：**PASS**（`ok: true`, `upgraded: true`, `offlineRebuilt: true`, `verified: true`, 18/18 Oracles + 8/8 R230 probes + 0 err / 0 warn lint + 8/8 smoke）
- `node --test tools/verify.mjs`：**13/13 PASS (100%)**
- `test-profile.mjs . --require-confirmed`：**PASS**（`confirmed`, `v001`, `general`）
- 4 張 Chrome CDP 截圖（置於 scratch，未入庫）：
  - Desktop `1280×800`：`scrollW=1280, scrollH=800, headerH=44`（精準單屏零捲動）
  - Mobile `390×844`：`scrollW=390, headerH=44`（零水平溢位）
  - Print `794×1123`：`scrollW=794, scrollH=1123`（精準單頁 A4）
  - Offline `1280×800`：`scrollW=1280, scrollH=800, headerH=44`（100% 離線一致）

- **Codex R3 Audit**: PASS (98/100, 0 P0 / 0 P1 / 0 P2) — ESDM 2025–2026 tariffs, DKI Jakarta 2.4% / Bandung 8% / Surabaya 10% PBJT-TL, UU No. 10/2020 Stamp Duty, Forward/Reverse mode isolation & 18/18 Oracles verified. Ready for GH 發布員 single-line repo creation & GitHub Pages publish.

