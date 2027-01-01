# LAW-SPEC — `id-pln-token` (`Indonesia` `2025–Q1 2027`)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。產品研發及法規驗收前須從共用庫以 `check-law-spec.mjs` 的 `--require-r0-verified` 模式檢查本案。舊案補證的一般格式檢查只供唯讀對帳。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `id-pln-token`
- **Primary Model / Region**: `M02` · `ID` (`timeZone`: `Asia/Jakarta`)
- **Active Law Window**: `2025-01-01` to `2027-03-31` (`reviewDue`: `2027-04-01`)
- **R0 Status**: `R0-VERIFIED`（獨立雙核通過 · Checked At: `2027-01-01`）
- **Rule pin**: `ID.PLN.2027Q1.v1` / tariffs (§3.1), tax-inclusive PBJT-TL & receipt formula (§3.2), exclusions (§3.3). Offline parameter snapshot SHA-256 (UTF-8, no newline) `17a58c4525c56a2dcb8cc1f9bda05dc5f2270e6ba58ca4e556ec26dff0f57a17` over `ID.PLN.2027Q1.v1|prepaid=450:415,900:605,900RTM:1352,1300:1444.70,2200:1444.70,3500-5500:1699.53,6600+:1699.53|DKI=2.4|HKPDmax=10|Meterai>5000000:10000`.
- **Review**: Covers PT PLN (Persero) residential prepaid electricity tariffs (R-1/R-1M/R-2/R-3) under Permen ESDM No. 7/2024 as maintained through Q1 2027 (Jan–Mar 2027), regional PBJT-TL (UU HKPD No. 1/2022 max 10%; DKI Jakarta Perda No. 1/2024 2.4%), and Bea Meterai (UU No. 10/2020). Quarterly ESDM tariff adjustment review due before Q2 2027 (`2027-04-01`).

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | Kementerian ESDM — Permen ESDM Nomor 7 Tahun 2024 (Lampiran II, Tarif Tenaga Listrik Rumah Tangga Prabayar) | `2024-01-01` – `2027-03-31` | `in-force` | `https://jdih.esdm.go.id/common/dokumen-external/Permen%20ESDM%20Nomor%207%20Tahun%202024.pdf#page=12` |
| S2 | Kementerian ESDM & PT PLN (Persero) — Penetapan Tariff Adjustment Triwulan I–IV 2026 & Triwulan I 2027 (Jan–Mar 2027, tetap/tidak naik; Siaran Pers 102.Pers/04/SJI/2025, 038.Pers/04/SJI/2026 & Portal Tarif PLN) | `2026-01-01` – `2027-03-31` | `in-force` | `https://web.pln.co.id/pelanggan/tarif-tenaga-listrik/tariff-adjustment` |
| S3 | Pemerintah RI (JDIH BPK) — UU Nomor 1 Tahun 2022 tentang Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah (UU HKPD, Pasal 58: PBJT-TL maks. 10%) | `2022-01-05` – `2027-03-31` | `in-force` | `https://peraturan.bpk.go.id/Details/186060/uu-no-1-tahun-2022` |
| S4 | Bapenda Provinsi DKI Jakarta — Perda Provinsi DKI Jakarta Nomor 1 Tahun 2024 (PBJT Tenaga Listrik: 2,4% rumah tangga/non-industri, 3% industri/migas, 1,5% dihasilkan sendiri) | `2024-01-05` – `2027-03-31` | `in-force` | `https://bapenda.jakarta.go.id/jenis/pajak-penerangan-jalan-%28ppj%29` |
| S5 | Pemerintah RI (JDIH BPK) — UU Nomor 10 Tahun 2020 tentang Bea Meterai (Pasal 3 ayat (2) huruf g & Pasal 5: tarif tunggal Rp 10.000 untuk nilai nominal > Rp 5.000.000) | `2021-01-01` – `2027-03-31` | `in-force` | `https://peraturan.bpk.go.id/Details/150172/uu-no-10-tahun-2020` |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds

1. **Residential Prepaid Base Electricity Tariffs (TDL — S1, S2)**:
   Permen ESDM No. 7/2024 Annex II sets flat prepaid Rupiah/kWh rates. ESDM quarterly tariff adjustment decisions kept all 13 non-subsidized classes and 24 subsidized classes unchanged through Q4 2026 and **Q1 2027 (Jan–Mar 2027)**.

   | Residential class | VA | Status | Rp/kWh |
   |---|---:|---|---:|
   | R-1/TR | 450 | Subsidized | 415 |
   | R-1/TR | 900 | Subsidized | 605 |
   | R-1M/TR | 900 | Non-subsidized (RTM) | 1,352 |
   | R-1/TR | 1,300 | Non-subsidized | 1,444.70 |
   | R-1/TR | 2,200 | Non-subsidized | 1,444.70 |
   | R-2/TR | 3,500–5,500 | Non-subsidized | 1,699.53 |
   | R-3/TR or TM | ≥6,600 | Non-subsidized | 1,699.53 |

2. **Regional Electricity Tax — PBJT-TL / formerly PPJ (S3, S4)**:
   - Statutory national ceiling (UU HKPD No. 1/2022 Pasal 58): **0.00%–10.00%** for general/residential consumption from external suppliers (PLN), set per kabupaten/kota by local *Perda* (commonly 3%–10% outside Jakarta).
   - DKI Jakarta (Perda DKI Jakarta No. 1/2024): **2.40%** for residential and non-industrial PLN electricity (3% applies to industrial/mining/oil & gas; 1.5% to self-generated power).
   - Common regional reference presets: DKI Jakarta `2.40%`, generic reference `3.00%`, Kota Bandung `8.00%`, Kota Surabaya `10.00%`, plus arbitrary custom input `0.00%–10.00%`.

3. **Stamp Duty — Bea Meterai (S5)**:
   - UU No. 10/2020 Pasal 3(2)(g) & Pasal 5: Single flat duty of **Rp 10,000** when transaction nominal value is **strictly greater than Rp 5,000,000** (`> Rp 5,000,000`). Exact `Rp 5,000,000` is exempt (`Rp 0`).

### 3.2 Formula, Calculation Order & Statutory Rounding

1. **Forward Mode (`Nominal Rp → kWh`, standard PLN prepaid token receipt convention)**:
   - PLN token nominal (`Nominal`) is **PBJT-TL-inclusive**; bank/PPOB admin fee (`AdminFee`) is paid **on top** of the token nominal and never deducted from credited kWh.
   - `Net Electricity Value (Stroom Bersih) = round_HALF_UP(Nominal ÷ (1 + PBJT_rate))`
   - `PBJT-TL Tax = Nominal − Net Electricity Value`
   - `kWh Credited = round_HALF_UP(Net Electricity Value ÷ TDL, 2 decimal places)` (`0.01 kWh` precision, matching PLN prepaid token receipts and 1,000 imp/kWh prepaid meters where 10 pulses = 0.01 kWh).
   - `Stamp Duty (Bea Meterai) = (Nominal > 5,000,000) ? 10,000 : 0`
   - `Applied Admin Fee = (Nominal > 0) ? AdminFee : 0`
   - `Total Paid = Nominal + Stamp Duty + Applied Admin Fee`
2. **Reverse Mode (`Target kWh → Required Nominal Rp`)**:
   - `Net Electricity Value = round_HALF_UP(Target kWh × TDL)`
   - `PBJT-TL Tax = round_HALF_UP(Net Electricity Value × PBJT_rate)`
   - `Required Token Nominal = Net Electricity Value + PBJT-TL Tax`
   - `Stamp Duty`, `Applied Admin Fee`, and `Total Paid` follow the same rules as Forward Mode.
3. **Statutory Rules vs Local Conventions / Product Assumptions**:
   - Base TDL rates (S1–S2), PBJT-TL 10% ceiling & DKI 2.4% rate (S3–S4), and Bea Meterai > Rp 5,000,000 threshold (S5) are statutory.
   - Bank/PPOB admin fee (default `Rp 2,500`, user-adjustable `Rp 0–10,000`) is a retail channel convention paid on top of token nominal; individual payment channels may charge different admin fees or apply receipt rounding differing by `±0.01 kWh` / `±Rp 1`.
   - Zero boundary (`Rp 0` nominal or `0.00 kWh` target) suppresses admin fee (`Total Paid = Rp 0`) to avoid phantom charges.

### 3.3 Eligibility, Exceptions & Exclusions

- Applies strictly to residential prepaid PLN accounts (`R-1/TR`, `R-1M/TR`, `R-2/TR`, `R-3/TR`).
- The 900 VA class depends on registered subsidy eligibility (`R-1/TR 900 VA Subsidi` vs `R-1M/TR 900 VA RTM`), not VA capacity alone.
- Excludes the expired temporary Jan–Feb 2025 50% government electricity stimulus discount, postpaid accounts (minimum charge / *rekening minimum*), business (`B-1/B-2/B-3`), industrial (`I-1..I-4`), social (`S-1/S-2`), government/street-lighting (`P-1/P-2/P-3`), self-generation (`1.5%` PBJT), and tax-exempt institutions.

---

## 4. Independent Ground-Truth Spot Checks（3–5 筆獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text BEFORE coding:

1. **Case 1 (450 VA Subsidized — unit rate check, S1)**: net energy Rp 41,500 ÷ Rp 415/kWh = **100.00 kWh**.
2. **Case 2 (900 VA Subsidized & 900 VA RTM — unit rate check, S1)**: Subsidized Rp 60,500 ÷ Rp 605/kWh = **100.00 kWh**; Non-subsidized RTM Rp 135,200 ÷ Rp 1,352/kWh = **100.00 kWh**.
3. **Case 3 (1,300 VA Forward Rp 100,000 token, DKI Jakarta 2.40% PBJT-TL + Rp 2,500 admin, S1–S4)**: Net = round(100,000 ÷ 1.024) = **Rp 97,656**; PBJT-TL = 100,000 − 97,656 = **Rp 2,344**; kWh = round(97,656 ÷ 1,444.70, 2) = **67.60 kWh**; Total Paid = 100,000 + 2,500 = **Rp 102,500** (admin on top, not deducted from kWh).
4. **Case 4 (1,300 VA Forward Rp 100,000 token, Non-Jakarta 10.00% UU HKPD max PBJT-TL + Rp 3,000 admin, S1–S3)**: Net = round(100,000 ÷ 1.10) = **Rp 90,909**; PBJT-TL = **Rp 9,091**; kWh = round(90,909 ÷ 1,444.70, 2) = **62.93 kWh**; Total Paid = **Rp 103,000**.
5. **Case 5 (Reverse 100.00 kWh at 1,300 VA, DKI Jakarta 2.40% PBJT-TL, S1–S4)**: Net = 100 × 1,444.70 = **Rp 144,470**; PBJT-TL = round(144,470 × 0.024) = **Rp 3,467**; Required Token Nominal = **Rp 147,937**; Total Paid (incl. Rp 2,500 admin) = **Rp 150,437**.
6. **Case 6 (Bea Meterai boundary at Rp 5,000,000 vs Rp 5,000,001, S5)**: Nominal Rp 5,000,000 → Bea Meterai = **Rp 0**; Nominal Rp 5,000,001 → Bea Meterai = **Rp 10,000** (Total Paid with Rp 2,500 admin = **Rp 5,012,501**).

---

## 5. Uncertainties & Open Questions

- None.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-30` | 2026 residential tariffs (Permen ESDM 7/2024 & Q3 2026 notice) | `verified-enacted-in-force` | S1–S4 | Recorded official rates and DKI Jakarta 2.4% PBJT-TL for review. |
| `2027-01-01` | Q1 2027 (Jan–Mar 2027) ESDM tariff adjustment unchanged across all residential classes | `verified-enacted-in-force` | S1–S2 | Extended active window to `2027-03-31` (`reviewDue`: `2027-04-01`) and added `id-pln-esdm-2027-q1` ruleset. |
| `2027-01-01` | Non-Jakarta PBJT-TL (UU HKPD max 10%), Bea Meterai (> Rp 5M = Rp 10,000), tax-inclusive token nominal, admin fee on top, and 0.01 kWh meter/receipt precision | `verified-enacted-in-force` | S3–S5 | Verified formula parity with runtime & 19 oracles; promoted `LAW-SPEC.md` from `DRAFT` to `R0-VERIFIED`. |
