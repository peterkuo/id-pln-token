const messages = {
  id: {
    name: 'Bahasa Indonesia',
    appTitle: 'Kalkulator Token Listrik PLN',
    regionBadge: 'ID · PLN 2027',
    help: 'Panduan & pengaturan',
    language: 'Bahasa',
    share: 'Bagikan tautan aplikasi',
    shareResultBtn: 'Bagikan',
    shareIncludeScenarioLabel: 'Sertakan nominal, kWh & tautan #-skenario saat berbagi',
    sharePublicText: 'Kalkulator Token Listrik Prabayar PLN 2025–Q1 2027 (Hitung kWh dari Nominal Rp & Reverse kWh → Rp, PBJT-TL 0%–10%, golongan R-1/R-2/R-3 & Bea Meterai) presisi BigInt, 100% lokal.',
    shareCopied: 'Tautan aplikasi disalin (tanpa nominal atau data konsumsi pribadi)',
    copySummary: 'Salin',
    exportCsvBtn: 'CSV',
    printBtn: 'Cetak',
    reset: 'Atur ulang',
    close: 'Tutup',
    undo: 'Urungkan',
    copied: 'Ringkasan disalin',
    copiedSuccess: 'Ringkasan & tautan skenario disalin',
    copyFallback: 'Tidak dapat menyalin otomatis — silakan salin teks di bawah.',
    copyManualHint: 'Pilih dan salin hasil perhitungan token listrik PLN:',
    clear: 'Atur ulang',
    csvExported: 'Berkas CSV diunduh',
    resetDone: 'Contoh bawaan dipulihkan',
    storageRecoveryMsg: 'Pengaturan tersimpan rusak atau berformat lebih baru. Nilai bawaan yang aman telah dipulihkan.',
    storageRecoverBtn: 'Hapus data tersimpan',
    storageRecovered: 'Data tersimpan dihapus',
    errorRecovery: 'Terjadi kesalahan tak terduga. Atur ulang data atau muat ulang halaman.',
    lawReviewText: 'Tarif tenaga listrik ESDM dievaluasi tiap triwulan (stabil 2025–Triwulan I 2027). Periksa penyesuaian tarif Triwulan II 2027 di web.pln.co.id.',

    heroLabelForward: 'Energi listrik masuk ke meteran (kWh)',
    heroLabelReverse: 'Nominal token PLN yang dibutuhkan',
    statusPillFmt: '{vaShort} · PBJT-TL {pbjt}%',
    statusPaused: 'Perhitungan dijeda — periksa masukan',
    subMetricForwardFmt: 'Total bayar: {total} (Token {nominal} + Admin {admin}{meteraiPart}) · Stroom bersih: {net}',
    subMetricReverseFmt: 'Untuk {kwh} kWh · Total bayar: {total} (Stroom {net} + PBJT {pbjt} + Admin {admin}{meteraiPart})',
    meteraiPartFmt: ' + Meterai {meterai}',

    breakdownHeading: 'Rincian struk token prabayar PLN',
    rowNetElectricity: 'Stroom Bersih (Listrik)',
    rowPbjtTaxFmt: 'PBJT-TL / PPJ ({pbjt}%)',
    rowAdminFee: 'Biaya Admin Bank / App',
    rowMeterai: 'Bea Meterai (> Rp 5 jt)',
    rowMeteraiZeroMeta: '≤ Rp 5 jt (bebas)',
    step50kDown: '−50rb',
    step50kUp: '+50rb',
    nominalSummaryLabel: 'Nominal token PLN (inklusif PBJT-TL)',
    totalPaidSummaryLabel: 'Total bayar di kasir / aplikasi',
    tdlSummaryLabel: 'Tarif Dasar Listrik (TDL)',

    kpiEffRateLabel: 'Tarif efektif / kWh (total bayar)',
    kpiEffRateSubFmt: 'Tanpa admin: {nomRate}/kWh',
    kpiDaysLabel: 'Estimasi ketahanan token',
    kpiDaysFmt: '{days} hari',
    kpiDaysSubFmt: 'Pada pemakaian {daily} kWh/hari',
    kpiNetShareLabel: 'Porsi listrik bersih',
    kpiNetShareSubFmt: 'Pajak & biaya: {overhead} ({pct}%)',
    kpiDenomLabel: 'Pecahan token PLN terdekat',
    kpiDenomNone: '—',
    kpiDenomExceeds: 'Melebihi Rp 10 jt',
    kpiDenomSubExceeds: 'Melebihi token tunggal Rp 10 jt (bagi pembelian)',
    kpiDenomSubReverseFmt: 'Pilih token {denom} agar ≥ target kWh',
    kpiDenomSubForwardMeterai: 'Bea Meterai Rp 10.000 berlaku (> Rp 5 jt)',
    kpiDenomSubForwardOk: 'Bebas Bea Meterai (≤ Rp 5.000.000)',

    modeLabel: 'Mode perhitungan',
    modeForwardBtn: 'Beli Token (Rp → kWh)',
    modeReverseBtn: 'Target kWh (kWh → Rp)',

    vaClassLabel: 'Golongan daya rumah tangga PLN (ESDM 2025–Q1 2027)',
    va_r1_450: 'R-1/TR 450 VA (Subsidi) · Rp 415/kWh',
    va_r1_900_sub: 'R-1/TR 900 VA (Subsidi) · Rp 605/kWh',
    va_r1m_900: 'R-1M/TR 900 VA (RTM) · Rp 1.352/kWh',
    va_r1_1300: 'R-1/TR 1.300 VA · Rp 1.444,70/kWh',
    va_r1_2200: 'R-1/TR 2.200 VA · Rp 1.444,70/kWh',
    va_r2_3500: 'R-2/TR 3.500–5.500 VA · Rp 1.699,53/kWh',
    va_r3_6600: 'R-3/TR ≥6.600 VA · Rp 1.699,53/kWh',

    vaShort_r1_450: 'R-1 450 VA (Subsidi)',
    vaShort_r1_900_sub: 'R-1 900 VA (Subsidi)',
    vaShort_r1m_900: 'R-1M 900 VA (RTM)',
    vaShort_r1_1300: 'R-1 1.300 VA',
    vaShort_r1_2200: 'R-1 2.200 VA',
    vaShort_r2_3500: 'R-2 3.500–5.500 VA',
    vaShort_r3_6600: 'R-3 ≥6.600 VA',

    nominalLabel: 'Nominal token listrik PLN (Rp 0–10.000.000)',
    targetKwhLabel: 'Target energi listrik (0,00–20.000,00 kWh)',
    pbjtLabel: 'Tarif PBJT-TL / PPJ daerah (0,00%–10,00%, UU HKPD)',
    pbjtChipJakarta: 'DKI 2,4%',
    pbjtChipRef3: '3% (Ref)',
    pbjtChipBandung: 'Bdg 8%',
    pbjtChipSurabaya: 'Sby 10%',
    adminLabel: 'Biaya admin (Rp)',
    dailyKwhLabel: 'Pemakaian / hari (kWh)',

    denom20k: '20rb',
    denom50k: '50rb',
    denom100k: '100rb',
    denom200k: '200rb',
    denom500k: '500rb',
    denom1m: '1jt',

    revChip50: '50 kWh',
    revChip100: '100 kWh',
    revChip200: '200 kWh',
    revChip500: '500 kWh',

    insightZero: 'Nominal Rp 0 / 0,00 kWh — belum ada pembelian token maupun biaya admin. Pilih pecahan cepat atau masukkan nominal.',
    insightForwardFmt: 'Token {nominal} dengan PBJT-TL {pbjt}% menghasilkan stroom bersih {net} ({nominal} ÷ {divisor}) = {kwh} kWh. Biaya admin {admin} dibayar di luar token dan tidak mengurangi kWh.',
    insightReverseFmt: 'Untuk memperoleh tepat {kwh} kWh di golongan {vaShort} (PBJT-TL {pbjt}%), dibutuhkan nominal token {nominal} (stroom {net} + PBJT {pbjtAmt}). Pecahan PLN terdekat: {denom}.',
    insightMeteraiNote: ' Transaksi di atas Rp 5.000.000 otomatis dikenakan Bea Meterai Rp 10.000 (UU No. 10/2020).',

    invalidIntFmt: 'Masukkan bilangan bulat antara {min} hingga {max}.',
    invalidDecFmt: 'Masukkan angka desimal koma (contoh: 2,40) antara {min} hingga {max}.',
    dateNotApplicableHint: 'Tanggal evaluasi berada di luar periode berlaku tarif PLN 2025–Triwulan I 2027.',

    formulaRuleBar: 'Presisi BigInt eksak (HALF_UP) · TDL ESDM 2025–Q1 2027 & UU HKPD No. 1/2022 · 100% lokal',
    traceLabel: 'Aturan aktif:',
    disclaimerShort: 'Estimasi ritel standar token listrik prabayar PLN (TDL ESDM 2025–Q1 2027, rumus inklusif PBJT-TL HALF_UP, biaya admin di atas token, & Bea Meterai UU No. 10/2020). Tidak mencakup diskon stimulus 50% Jan–Feb 2025; pembulatan struk resmi PLN (0,01 kWh) atau kebijakan admin kanal tertentu dapat berbeda ±0,01 kWh / ±Rp 1.',

    rulesHeading: 'Tarif Dasar Listrik (TDL) & Rumus PBJT-TL Resmi PLN',
    rulesBody: 'Tarif rumah tangga prabayar PLN 2025–Triwulan I 2027 standar (Permen ESDM No. 7/2024, tetap): R-1 450 VA Subsidi Rp 415/kWh, R-1 900 VA Subsidi Rp 605/kWh, R-1M 900 VA RTM Rp 1.352/kWh, R-1 1.300 & 2.200 VA Rp 1.444,70/kWh, R-2 3.500–5.500 VA & R-3 ≥6.600 VA Rp 1.699,53/kWh. Pada estimasi struk standar PLN, nominal token inklusif PBJT-TL (maks. 10% sesuai UU HKPD Pasal 58; DKI Jakarta 2,4% Perda No. 1/2024; Bandung 8% Perda Pasal 29(3); Surabaya 10% PPID hlm. 93): Stroom Bersih = round(Nominal ÷ (1 + PBJT-TL)), kWh = round(Stroom Bersih ÷ TDL, 0,01 kWh HALF_UP). Pembulatan meteran/struk resmi dapat berbeda ±0,01 kWh / ±Rp 1.',
    scopeHeading: 'Biaya Admin, Bea Meterai & Cakupan',
    scopeBody: 'Model ritel bank/e-wallet standar ini menambahkan biaya admin di atas nominal token (beberapa kanal pembayaran dapat menerapkan potongan admin berbeda). Pembelian tunggal > Rp 5.000.000 dikenakan Bea Meterai Rp 10.000 (UU No. 10/2020). Tidak mencakup diskon stimulus temporer 50% Jan–Feb 2025, golongan bisnis, industri, sosial, pemerintah, atau pascabayar.',
    disclaimerHeading: 'Penafian & Privasi',
    disclaimerBody: 'Semua perhitungan berjalan 100% di peramban Anda tanpa mengirim data ke server mana pun. Hanya untuk referensi pribadi, bukan nasihat pajak/hukum maupun tagihan resmi PT PLN (Persero).',

    summaryTemplate: 'Kalkulator Token PLN ({mode})\nGolongan: {va}\nNominal Token: {nominal} | PBJT-TL ({pbjt}%): {pbjtAmt}\nNilai Stroom Bersih: {net} → {kwh} kWh\nAdmin: {admin} | Meterai: {meterai} | Total Bayar: {total}\nTarif Efektif: {effRate}/kWh | Estimasi: {days} hari ({daily} kWh/hari)',

    csvColItem: 'Komponen',
    csvColValue: 'Nilai',
    csvColUnit: 'Satuan',
    csvRowMode: 'Mode Perhitungan',
    csvRowVa: 'Golongan Daya PLN',
    csvRowTdl: 'Tarif Dasar Listrik (TDL)',
    csvRowNominal: 'Nominal Token PLN',
    csvRowPbjtRate: 'Tarif PBJT-TL / PPJ',
    csvRowNetValue: 'Nilai Stroom Bersih',
    csvRowPbjtAmt: 'Pajak PBJT-TL',
    csvRowAdmin: 'Biaya Admin Bank / Aplikasi',
    csvRowMeterai: 'Bea Meterai (> Rp 5 jt)',
    csvRowTotalPaid: 'Total Bayar',
    csvRowKwh: 'Energi Listrik (kWh)',
    csvRowEffRate: 'Tarif Efektif (Total Bayar)',
    csvRowDays: 'Estimasi Ketahanan',
    csvUnitRule: 'Aturan',
    csvUnitIdr: 'IDR',
    csvUnitIdrKwh: 'IDR/kWh',
    csvUnitPct: '%',
    csvUnitKwh: 'kWh',
    csvUnitDays: 'hari',

    checkUpdate: 'Periksa dan pasang pembaruan',
    browserUpdates: 'Versi web diperbarui otomatis saat tersedia. Aplikasi terpasang hanya diperbarui saat Anda menekan tombol periksa pembaruan.',
    fixedVersion: 'Ini adalah salinan berkas HTML luring tetap. Tidak akan berubah otomatis dan tetap di versi ini.',
    download: 'Unduh berkas HTML luring',
    downloadHelp: 'Simpan satu berkas HTML mandiri yang dapat dibuka tanpa internet dan tetap di versi ini.',
    pastTitle: 'Riwayat versi',
    pastCurrent: 'Versi saat ini',
    pastHint: 'Buka atau unduh salinan tetap versi sebelumnya:',
    pastAll: 'Tampilkan semua versi',
    pastOpen: 'Buka',
    pastDownload: 'Unduh',
    pastEmpty: 'Belum ada versi arsip sebelumnya.',
    pastFailed: 'Tidak dapat memuat daftar versi arsip saat luring.',
    installApple: 'Buka di Safari, ketuk Bagikan, lalu pilih Tambah ke Layar Utama.',
    installAndroid: 'Buka di Chrome, ketuk menu browser, lalu pilih Instal aplikasi atau Tambah ke layar utama.',
    author: "TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.",
    feedback: 'Kirim masukan',
    moreApps: 'Aplikasi lainnya dari TaiOne ↗',
    updateChecking: 'Memeriksa pembaruan...',
    updateNone: 'Sudah menggunakan versi terbaru.',
    updateDone: 'Pembaruan terpasang. Memuat ulang...',
    updateLater: 'Pembaruan siap — selesaikan input Anda lalu muat ulang.',
    updateFailed: 'Tidak dapat memeriksa pembaruan saat luring.'
  },
  en: {
    name: 'English',
    appTitle: 'Indonesia PLN Electricity Token',
    regionBadge: 'ID · PLN 2027',
    help: 'Guide & settings',
    language: 'Language',
    share: 'Share app link',
    shareResultBtn: 'Share',
    shareIncludeScenarioLabel: 'Include token amount, kWh & #-scenario link when sharing',
    sharePublicText: 'Indonesia PLN Prepaid Electricity Token Calculator 2025–Q1 2027 (Nominal Rp → kWh & Reverse kWh → Rp, PBJT-TL 0%–10%, R-1/R-2/R-3 tariffs & Stamp Duty) exact BigInt math, 100% local.',
    shareCopied: 'App link copied (without your personal token amount or usage)',
    copySummary: 'Copy',
    exportCsvBtn: 'CSV',
    printBtn: 'Print',
    reset: 'Reset',
    close: 'Close',
    undo: 'Undo',
    copied: 'Summary copied',
    copiedSuccess: 'Summary & scenario link copied',
    copyFallback: 'Automatic copy unavailable — please copy the text below.',
    copyManualHint: 'Select and copy the PLN token calculation summary:',
    clear: 'Reset',
    csvExported: 'CSV file downloaded',
    resetDone: 'Restored default example',
    storageRecoveryMsg: 'Saved settings were corrupted or from a newer format. Safe defaults were restored.',
    storageRecoverBtn: 'Clear saved data',
    storageRecovered: 'Saved data cleared',
    errorRecovery: 'An unexpected error occurred. Reset data or reload the page.',
    lawReviewText: 'ESDM PLN tariff adjustments are reviewed quarterly (unchanged 2025–Q1 2027). Check Q2 2027 official rates at web.pln.co.id.',

    heroLabelForward: 'Electricity credited to meter (kWh)',
    heroLabelReverse: 'Required PLN token nominal (IDR)',
    statusPillFmt: '{vaShort} · PBJT-TL {pbjt}%',
    statusPaused: 'Calculation paused — check input',
    subMetricForwardFmt: 'Total paid: {total} (Token {nominal} + Admin {admin}{meteraiPart}) · Net electricity: {net}',
    subMetricReverseFmt: 'For {kwh} kWh · Total paid: {total} (Net {net} + PBJT {pbjt} + Admin {admin}{meteraiPart})',
    meteraiPartFmt: ' + Stamp Duty {meterai}',

    breakdownHeading: 'PLN prepaid token receipt breakdown',
    rowNetElectricity: 'Net Electricity (Stroom)',
    rowPbjtTaxFmt: 'PBJT-TL Tax ({pbjt}%)',
    rowAdminFee: 'Bank / App Admin Fee',
    rowMeterai: 'Stamp Duty (> IDR 5M)',
    rowMeteraiZeroMeta: '≤ IDR 5M (exempt)',
    step50kDown: '−50k',
    step50kUp: '+50k',
    nominalSummaryLabel: 'PLN token nominal (PBJT-TL inclusive)',
    totalPaidSummaryLabel: 'Total cash paid (incl. Admin & Meterai)',
    tdlSummaryLabel: 'Base Electricity Tariff (TDL)',

    kpiEffRateLabel: 'Effective rate / kWh (all-in)',
    kpiEffRateSubFmt: 'Excl. admin: {nomRate}/kWh',
    kpiDaysLabel: 'Estimated token duration',
    kpiDaysFmt: '{days} days',
    kpiDaysSubFmt: 'At {daily} kWh/day usage',
    kpiNetShareLabel: 'Net electricity share',
    kpiNetShareSubFmt: 'Tax & fees: {overhead} ({pct}%)',
    kpiDenomLabel: 'Nearest PLN token denomination',
    kpiDenomNone: '—',
    kpiDenomExceeds: 'Exceeds IDR 10M',
    kpiDenomSubExceeds: 'Exceeds IDR 10M single token (split purchase)',
    kpiDenomSubReverseFmt: 'Buy {denom} token to cover target kWh',
    kpiDenomSubForwardMeterai: 'IDR 10,000 Stamp Duty applies (> IDR 5M)',
    kpiDenomSubForwardOk: 'No Stamp Duty (≤ IDR 5,000,000)',

    modeLabel: 'Calculation mode',
    modeForwardBtn: 'Buy Token (IDR → kWh)',
    modeReverseBtn: 'Target kWh (kWh → IDR)',

    vaClassLabel: 'PLN residential VA tariff class (ESDM 2025–Q1 2027)',
    va_r1_450: 'R-1/TR 450 VA (Subsidized) · IDR 415/kWh',
    va_r1_900_sub: 'R-1/TR 900 VA (Subsidized) · IDR 605/kWh',
    va_r1m_900: 'R-1M/TR 900 VA (RTM) · IDR 1,352/kWh',
    va_r1_1300: 'R-1/TR 1,300 VA · IDR 1,444.70/kWh',
    va_r1_2200: 'R-1/TR 2,200 VA · IDR 1,444.70/kWh',
    va_r2_3500: 'R-2/TR 3,500–5,500 VA · IDR 1,699.53/kWh',
    va_r3_6600: 'R-3/TR ≥6,600 VA · IDR 1,699.53/kWh',

    vaShort_r1_450: 'R-1 450 VA (Sub)',
    vaShort_r1_900_sub: 'R-1 900 VA (Sub)',
    vaShort_r1m_900: 'R-1M 900 VA (RTM)',
    vaShort_r1_1300: 'R-1 1,300 VA',
    vaShort_r1_2200: 'R-1 2,200 VA',
    vaShort_r2_3500: 'R-2 3,500–5,500 VA',
    vaShort_r3_6600: 'R-3 ≥6,600 VA',

    nominalLabel: 'PLN token nominal (IDR 0–10,000,000)',
    targetKwhLabel: 'Target electricity (0,00–20.000,00 kWh)',
    pbjtLabel: 'Regional PBJT-TL / PPJ tax (0,00%–10,00%, UU HKPD)',
    pbjtChipJakarta: 'Jakarta 2.4%',
    pbjtChipRef3: '3% (Ref)',
    pbjtChipBandung: 'Bdg 8%',
    pbjtChipSurabaya: 'Sby 10%',
    adminLabel: 'Admin fee (IDR)',
    dailyKwhLabel: 'Daily usage (kWh)',

    denom20k: '20k',
    denom50k: '50k',
    denom100k: '100k',
    denom200k: '200k',
    denom500k: '500k',
    denom1m: '1M',

    revChip50: '50 kWh',
    revChip100: '100 kWh',
    revChip200: '200 kWh',
    revChip500: '500 kWh',

    insightZero: 'IDR 0 / 0.00 kWh — no token purchase or admin fee applies. Pick a quick denomination or enter an amount.',
    insightForwardFmt: 'Token of {nominal} at {pbjt}% PBJT-TL yields {net} net electricity ({nominal} ÷ {divisor}) = {kwh} kWh. The {admin} admin fee is added on top and never deducted from kWh.',
    insightReverseFmt: 'To receive exactly {kwh} kWh on {vaShort} ({pbjt}% PBJT-TL), you need {nominal} token nominal ({net} net + {pbjtAmt} PBJT). Nearest standard PLN token: {denom}.',
    insightMeteraiNote: ' Purchases strictly above IDR 5,000,000 incur IDR 10,000 Stamp Duty (UU No. 10/2020).',

    invalidIntFmt: 'Enter a whole number between {min} and {max}.',
    invalidDecFmt: 'Enter a comma-decimal number (e.g. 2,40) between {min} and {max}.',
    dateNotApplicableHint: 'Evaluation date is outside the 2025–Q1 2027 PLN tariff period.',

    formulaRuleBar: 'Exact BigInt math (HALF_UP) · ESDM 2025–Q1 2027 & UU HKPD No. 1/2022 · 100% local',
    traceLabel: 'Active ruleset:',
    disclaimerShort: 'Standard retail bank/e-wallet estimate for PLN prepaid tokens (ESDM 2025–Q1 2027 tariffs, HALF_UP tax-inclusive PBJT-TL formula, admin fee on top, & UU No. 10/2020 Stamp Duty). Excludes the temporary Jan–Feb 2025 50% stimulus discount; official PLN receipts (0.01 kWh) or specific payment channels may differ by ±0.01 kWh / ±IDR 1.',

    rulesHeading: 'Official PLN Residential Tariffs (TDL) & PBJT-TL Formula',
    rulesBody: 'Standard ESDM 2025–Q1 2027 residential prepaid rates (Permen ESDM No. 7/2024, unchanged): R-1 450 VA Subsidized IDR 415/kWh, R-1 900 VA Subsidized IDR 605/kWh, R-1M 900 VA RTM IDR 1,352/kWh, R-1 1,300 & 2,200 VA IDR 1,444.70/kWh, R-2 3,500–5,500 VA & R-3 ≥6,600 VA IDR 1,699.53/kWh. In this standard retail estimate, token nominals are PBJT-TL inclusive (capped at 10% under UU HKPD Art. 58; DKI Jakarta 2.4% Perda No. 1/2024; Bandung 8% Perda Art. 29(3); Surabaya 10% PPID p.93): Net Value = round(Nominal ÷ (1 + PBJT rate)), kWh = round(Net Value ÷ TDL, 0.01 kWh HALF_UP). Actual PLN meter/receipt rounding may vary by ±0.01 kWh / ±IDR 1.',
    scopeHeading: 'Admin Fee, Stamp Duty & Scope',
    scopeBody: 'This standard retail bank/e-wallet model adds admin fees on top of the token nominal (some channels may deduct fees differently). Single purchases exceeding IDR 5,000,000 incur IDR 10,000 Bea Meterai (UU No. 10/2020). Excludes the temporary Jan–Feb 2025 50% government stimulus discount, business, industrial, social, government, and postpaid classes.',
    disclaimerHeading: 'Disclaimer & Privacy',
    disclaimerBody: 'All calculations run 100% locally in your browser with zero server transmission. For personal estimation only — not formal tax/legal advice or an official PT PLN (Persero) receipt.',

    summaryTemplate: 'PLN Token Calculator ({mode})\nClass: {va}\nToken Nominal: {nominal} | PBJT-TL ({pbjt}%): {pbjtAmt}\nNet Electricity: {net} → {kwh} kWh\nAdmin: {admin} | Meterai: {meterai} | Total Paid: {total}\nEffective Rate: {effRate}/kWh | Est. Duration: {days} days ({daily} kWh/day)',

    csvColItem: 'Component',
    csvColValue: 'Value',
    csvColUnit: 'Unit',
    csvRowMode: 'Calculation Mode',
    csvRowVa: 'PLN VA Tariff Class',
    csvRowTdl: 'Base Tariff (TDL)',
    csvRowNominal: 'PLN Token Nominal',
    csvRowPbjtRate: 'PBJT-TL / PPJ Rate',
    csvRowNetValue: 'Net Electricity Value',
    csvRowPbjtAmt: 'PBJT-TL Tax',
    csvRowAdmin: 'Bank / App Admin Fee',
    csvRowMeterai: 'Stamp Duty (> IDR 5M)',
    csvRowTotalPaid: 'Total Paid',
    csvRowKwh: 'Electricity Received (kWh)',
    csvRowEffRate: 'Effective Rate (All-in)',
    csvRowDays: 'Estimated Duration',
    csvUnitRule: 'Rule',
    csvUnitIdr: 'IDR',
    csvUnitIdrKwh: 'IDR/kWh',
    csvUnitPct: '%',
    csvUnitKwh: 'kWh',
    csvUnitDays: 'days',

    checkUpdate: 'Check and install update',
    browserUpdates: 'The web version updates automatically when available. Installed apps only update when you tap check for update.',
    fixedVersion: 'This is a fixed offline HTML copy. It will not auto-update and stays on this release.',
    download: 'Download offline HTML file',
    downloadHelp: 'Save one standalone HTML file that works without internet and stays on this release.',
    pastTitle: 'Version history',
    pastCurrent: 'Current version',
    pastHint: 'Open or download fixed copies of earlier releases:',
    pastAll: 'Show all versions',
    pastOpen: 'Open',
    pastDownload: 'Download',
    pastEmpty: 'No earlier archived versions yet.',
    pastFailed: 'Unable to load archived version history while offline.',
    installApple: 'Open in Safari, tap Share, then choose Add to Home Screen.',
    installAndroid: 'Open in Chrome, tap the browser menu, then choose Install app or Add to Home screen.',
    author: "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    feedback: 'Send feedback',
    moreApps: 'More apps by TaiOne ↗',
    updateChecking: 'Checking for updates...',
    updateNone: 'Already on the latest version.',
    updateDone: 'Update installed. Reloading...',
    updateLater: 'Update ready — finish your input then reload.',
    updateFailed: 'Unable to check for updates while offline.'
  }
};

function matchLanguage(tag) {
  if (!tag) return null;
  const low = String(tag).toLowerCase();
  if (low === 'id' || low.startsWith('id-') || low === 'in' || low.startsWith('in-')) return 'id';
  if (low === 'en' || low.startsWith('en-')) return 'en';
  return null;
}

function detectLanguage(list, fallback) {
  const arr = Array.isArray(list) ? list : [];
  for (const tag of arr) {
    const matched = matchLanguage(tag);
    if (matched) return matched;
  }
  const fb = matchLanguage(fallback);
  if (fb) return fb;
  return 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined') {
  module.exports = { messages, matchLanguage, detectLanguage };
}
