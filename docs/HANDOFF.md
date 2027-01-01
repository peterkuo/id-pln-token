# Handoff (`id-pln-token`)

## 目前狀態
- **版本**：`v004 · Beta`（本機已提交，**未推送 GitHub / 未發布**；已完成 MAINT-0101 本機法規修繕與全套自動化閘門，待 **Codex ThinkTank-2 / Maintenance Control / Independent Verification Center** 獨立複驗，未自簽 Codex 獨立驗收）。
- **定位**：印尼 PLN 預付電費代幣（Token Listrik Prabayar）正推與反推試算工具（M02 Energy Bill，`(A)` 類 `data-region="ID"`、`ID-National`、`Asia/Jakarta`、ISO 4217 `IDR`、雙語 `[id, en]` UI ＋ 18 語公開目錄名）。
- **測試矩陣**：[tools/test-profile.json](../tools/test-profile.json)（`status: confirmed`，`checkedVersion: v001`）。

## 法規與公式依據（2025–Q1 2027 實查，R274 `R0-VERIFIED`）
詳見 [docs/LAW-SPEC.md](LAW-SPEC.md)（已由 `DRAFT` 升級為 `R0-VERIFIED`，Checked At `2027-01-01`，`Active Law Window: 2025-01-01 to 2027-03-31`，`reviewDue: 2027-04-01`）：
1. **Kementerian ESDM / PT PLN (Persero) 2025–Q1 2027（Jan–Mar 2027）住宅預付電價（TDL，維持不變）**：
   - 依據 Permen ESDM No. 7 Tahun 2024 Lampiran II 與 ESDM 2026 Q1–Q4 及 2027 Q1 季調公告，13 類非補貼與 24 類補貼住宅電價均未調漲：
     - `R-1/TR 450 VA`（Subsidi）：`Rp 415/kWh`
     - `R-1/TR 900 VA`（Subsidi）：`Rp 605/kWh`
     - `R-1M/TR 900 VA`（RTM Non-Subsidi）：`Rp 1.352/kWh`
     - `R-1/TR 1.300 VA` & `2.200 VA`：`Rp 1.444,70/kWh`
     - `R-2/TR 3.500–5.500 VA` & `R-3/TR ≥6.600 VA`：`Rp 1.699,53/kWh`
   - 保留歷史 `id-pln-esdm-2026`（`2025-01-01` 至 `2026-12-31`）並新增 `id-pln-esdm-2027-q1`（`2027-01-01` 至 `2027-03-31`），預設啟動規則集切換為 `id-pln-esdm-2027-q1`。
2. **PBJT-TL（Pajak Barang dan Jasa Tertentu atas Tenaga Listrik，UU HKPD No. 1/2022 Pasal 58 上限 10%）**：
   - Perda Provinsi DKI Jakarta No. 1 Tahun 2024：住宅／非工業為 **2,4%**（工業為 3%、自發電為 1,5%）；非雅加達地區依各地 Perda 通常介於 3%–10%（提供通用參考 3%、Bandung 8%、Surabaya 10% 快速鍵與 `0,00%–10,00%` 自訂輸入）。
   - 標準 PLN 預付代幣內含稅（Tax-Inclusive）公式：`Stroom Bersih = round(Nominal ÷ (1 + PBJT))`、`PBJT = Nominal − Stroom Bersih`、`kWh = round(Stroom Bersih ÷ TDL, 0,01 kWh HALF_UP)`（對齊 PLN 預付收據與 1,000 imp/kWh 電表 `0,01 kWh` 顯示精度；收據與特定通路捨入可能差異 `±0,01 kWh` / `±Rp 1`）。
3. **銀行／PPOB 手續費（Biaya Admin）、印花稅與排除範圍**：
   - Biaya Admin 採標準外加模型（加在代幣面額之上、不扣減入帳 kWh，預設 `Rp 2.500`，可調 `Rp 0–10.000`；`Rp 0`／`0,00 kWh` 邊界不計手續費）。
   - 單筆面額嚴格超過 `Rp 5.000.000` 加計 `Rp 10.000` Bea Meterai（UU No. 10/2020 Pasal 3 ayat (2) huruf g & Pasal 5）；反推超過單筆最大代幣 `Rp 10.000.000` 時提示分筆購買。
   - 排除 2025 年 1–2 月臨時性 50% 政府電費補貼折扣、商業／工業／社會／政府及後付（Pascabayar）電價。

## 2027-01-01 本機驗收與閘門（v004）
- `check-law-spec.mjs id-pln-token --require-r0-verified`：**PASS**（`R0-VERIFIED`, 5 primary official URLs, 6 spot checks, 3 log rows, 0 errors / 0 warnings）
- `verify-calc-app.mjs id-pln-token`：**PASS**（`ok: true`, 19/19 Oracles 含 Q1 2027 算例, 8/8 R230 probes, 0 err / 0 warn lint）
- `node --test tools/verify.mjs`：**14/14 PASS (100%)**（含 `2026-07-15` 歷史規則與 `2027-01-15` 現役規則雙測）
- `stability-lint.mjs id-pln-token --strict`：**PASS**（0 error, 0 warn, 1 info）
- `stability-smoke.mjs id-pln-token`：**PASS**（8/8 gates）
- **待辦**：本機已乾淨提交，未執行 `git push`／發布；交由 Codex ThinkTank-2 / Maintenance Control / Independent Verification Center 進行獨立複驗與放行。
