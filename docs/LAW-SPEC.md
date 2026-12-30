# LAW-SPEC — `id-pln-token` (`Indonesia` `2026`)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。產品研發及法規驗收前須從共用庫以 `check-law-spec.mjs` 的 `--require-r0-verified` 模式檢查本案。舊案補證的一般格式檢查只供唯讀對帳。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `id-pln-token`
- **Primary Model / Region**: `M02` · `ID` (`timeZone`: `Asia/Jakarta`)
- **Active Law Window**: `2026-01-01` to `2026-12-31` (`reviewDue`: `2027-01-01`)
- **R0 Status**: `DRAFT`（獨立雙核通過後改為 `R0-VERIFIED` · Checked At: `2026-12-30`）
- **Rule pin**: ID.PLN.2026.v1 / entitlement (§3.1), payment (§3.2), exclusions (§3.3). Require matching LAW_META, service, dates and primary evidence before use. Offline parameter snapshot SHA-256 (UTF-8, no newline) `561ed06fdcc160a67595780103e3bd226453d414bd57642f7550a681c9f2aabc` over `ID.PLN.2026.v1|prepaid=450:415,900:605,900RTM:1352,1300:1444.70,2200:1444.70,3500-5500:1699.53,6600+:1699.53|DKI=2.4`.
- **Review**: PLN prepaid residential tariff schedule and Jakarta local electricity tax. Exclude postpaid accounts and non-household services. The review year does not certify every quarter or region.

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | ESDM Regulation 7/2024 Annex II, household prepaid column | `2026-01-01` – `2026-12-31` | `in-force` | `https://jdih.esdm.go.id/common/dokumen-external/Permen%20ESDM%20Nomor%207%20Tahun%202024.pdf#page=12` |
| S2 | Ministry of Energy and Mineral Resources, 30 June 2026 release 038.Pers/04/SJI/2026 | `2026-07-01` – `2026-09-30` | `in-force` | `https://esdm.go.id/id/media-center/arsip-berita/jaga-daya-beli-menteri-esdm-tarif-listrik-tidak-naik?k_id=52b4db85-d92b-4433-bce7-7ee9ac30c988` |
| S3 | Bapenda DKI Jakarta, PBJT electricity, tax base and rates | `2026-01-01` – `2026-12-31` | `in-force` | `https://bapenda.jakarta.go.id/jenis/pajak-penerangan-jalan-%28ppj%29` |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds

S1, Annex II. Use the registered class and connection in VA. The prepaid price is flat rupiah per kWh. S2 confirms no increase for the 13 non-subsidized classes in Q3 2026.

| Residential class | VA | Rp/kWh |
|---|---:|---:|
| R-1/TR | 450 | 415 |
| R-1/TR | 900 subsidized | 605 |
| R-1/TR | 900 RTM | 1,352 |
| R-1/TR | 1,300 | 1,444.70 |
| R-1/TR | 2,200 | 1,444.70 |
| R-2/TR | 3,500–5,500 | 1,699.53 |
| R-3/TR or TM | ≥6,600 | 1,699.53 |

S3: Jakarta PBJT for electricity purchased from an external supplier outside industry, mining and oil/gas is 2.4%. The 3% industrial and 1.5% self-generation categories are outside the ordinary PLN household model.

### 3.2 Formula, Calculation Order & Statutory Rounding

1. Identify actual prepaid tariff class and transaction period. Keep unit rates to hundredths of a rupiah. Separate credited energy value, local PBJT and any transaction fee.
2. Jakarta PBJT = prepaid electricity purchase tax base × 0.024 (S3). Confirm payment-channel treatment before deriving the base from cash paid.
3. Energy kWh = net energy value in rupiah ÷ class tariff. Keep fractions until the meter-credit rule is known.
- **Statutory Rules vs Local Conventions / Product Assumptions**: Test amounts below are net energy budgets or stated tax bases. Availability as retail denominations, fees, tax inclusion and final meter rounding require separate verification.

### 3.3 Eligibility, Exceptions & Exclusions

The 900 VA tariff needs account status, not capacity alone. Exclude postpaid blocks, minimum postpaid charges, enterprise accounts, self-generation, tax-exempt institutions and special assistance. A Jakarta rate cannot be generalized nationwide.

---

## 4. Independent Ground-Truth Spot Checks（3–5 筆獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text BEFORE coding:

1. **Case 1 (450 VA)**: net Rp41,500 ÷ 415 = **100 kWh**.
2. **Case 2 (Subsidized 900)**: net Rp60,500 ÷ 605 = **100 kWh**.
3. **Case 3 (900 RTM)**: net Rp135,200 ÷ 1,352 = **100 kWh**.
4. **Case 4 (1,300 VA)**: net Rp144,470 ÷ 1,444.70 = **100 kWh**.
5. **Case 5 (Local tax)**: Jakarta ordinary residential prepaid tax base Rp100,000 × 2.4% = **Rp2,400**.

---

## 5. Uncertainties & Open Questions

- BLOCKED. Need remaining quarterly notices, explicit tax-inclusive token convention, channel fees, meter rounding, transaction limits and any VAT or stamp-duty thresholds. No complete token receipt is certified.

- **BLOCKED for complete transactions**. All seven unit prices agree. The first four test budgets returned 100.00 kWh each when their net amounts were isolated under the product's tax-inclusive assumption. For a modeled nominal Rp102,400 at 2.4% the app returned a Rp100,000 base and Rp2,400 tax, agreeing with Case 5 on that base.
- For a Rp100,000 face amount the same calculation instead returns Rp97,656 base and Rp2,344 tax. A face amount and a net tax base are distinct. S3 alone does not prove which interpretation a particular sales channel applies. Do not treat the difference as a confirmed defect.
- Metadata starts January 2025 and ends December 2026. Explicit July and December 2026 dates were accepted, December 2024 and January 2027 rejected. Date acceptance does not establish official prices throughout all quarters.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-30` | 2026 residential tariffs | `verified-enacted-in-force` | S1–S3 | Recorded official rates for independent review. |
| `2026-12-30` | Prepaid energy components | `verified-enacted-in-force` | S1–S3 | Checked rates and local tax on an explicit tax base. |
| `2026-12-30` | Receipt and quarterly coverage | `insufficient-evidence` | S1–S3 | Hold final meter and transaction totals pending primary notices. No software changes. |
