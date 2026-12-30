# Indonesia PLN Prepaid Electricity Token Calculator (`id-pln-token`)

100% client-side, exact `BigInt` calculator for **PT PLN (Persero)** residential prepaid electricity tokens (*Token Listrik Prabayar*) in Indonesia under standard 2025–2026 ESDM tariffs.

- **Forward Mode (`Rp → kWh`)**: Nominal token (`Rp 0–10,000,000`) → Net electricity value (*Stroom Bersih*) after PBJT-TL regional street lighting tax (`0.00%–10.00%`, UU HKPD No. 1/2022; DKI Jakarta `2.40%` per Perda No. 1/2024; `3%` generic reference; Bandung `8%` per Perda Art. 29(3); Surabaya `10%` per PPID p.93) → exact `kWh` credited to the meter across all 7 residential VA classes (`R-1/TR 450 VA` through `R-3/TR ≥6,600 VA`), plus bank/e-wallet admin fee, `Rp 10,000` Bea Meterai (`> Rp 5,000,000`, UU No. 10/2020), effective `Rp/kWh`, and estimated days.
- **Reverse Mode (`kWh → Rp`)**: Target `kWh` → exact Rupiah token nominal needed + nearest standard PLN token denomination (flagging split-purchase requirement when exceeding the `Rp 10,000,000` single token limit).
- **Assumptions & Exclusions**: Uses a standard retail bank/e-wallet estimate (`HALF_UP` tax-inclusive receipt rounding and admin fee added on top; some payment channels deduct admin fees differently and official PLN receipt rounding may vary by `±0.01 kWh` / `±Rp 1`). Excludes the temporary Jan–Feb 2025 50% government stimulus discount, business/industrial/social/government tariffs, and postpaid minimum bills.
- **Bilingual UI**: Bahasa Indonesia (`id`) & English (`en`), offline single-file HTML export, UTF-8 CSV export, and clean 1-page A4 print.
