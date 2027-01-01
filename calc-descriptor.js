'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "id-pln-token",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "B"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "ID",
    "jurisdiction": "ID-National",
    "taxYear": 2027,
    "effectiveFrom": "2025-01-01",
    "effectiveTo": "2027-03-31",
    "reviewDue": "2027-04-01",
    "authority": "Kementerian ESDM & PT PLN (Persero) · UU HKPD No. 1/2022",
    "officialUrl": "https://web.pln.co.id/pelanggan/tarif-tenaga-listrik/tariff-adjustment",
    "checkedAt": "2027-01-01",
    "timeZone": "Asia/Jakarta",
    "sources": [
      "Kementerian ESDM — Permen ESDM No. 7 Tahun 2024 (Lampiran II) & Penetapan Tariff Adjustment Tenaga Listrik PT PLN (Persero) 2025–Triwulan I 2027 (Jan–Mar 2027, tetap/tidak naik): Rumah Tangga Bersubsidi R-1/TR 450 VA Rp 415/kWh, R-1/TR 900 VA Subsidi Rp 605/kWh; Nonsubsidi R-1M/TR 900 VA RTM Rp 1.352/kWh, R-1/TR 1.300 VA Rp 1.444,70/kWh, R-1/TR 2.200 VA Rp 1.444,70/kWh, R-2/TR 3.500–5.500 VA Rp 1.699,53/kWh, R-3/TR ≥6.600 VA Rp 1.699,53/kWh.",
      "UU No. 1 Tahun 2022 tentang Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah (UU HKPD, Pasal 58): Pajak Barang dan Jasa Tertentu atas Tenaga Listrik (PBJT-TL, sebelumnya PPJ) maksimum 10%; Perda Provinsi DKI Jakarta No. 1 Tahun 2024 menetapkan 2,4% untuk konsumsi listrik rumah tangga/non-industri (3% untuk industri/migas); Perda Kota Bandung Pasal 29(3) 8%; Surabaya (Laporan PPID hlm. 93) 10%.",
      "Sistem Struk Token Prabayar PT PLN (Persero): Estimasi ritel standar dengan nominal token inklusif PBJT-TL (Nilai Stroom Bersih = round(Nominal Token / (1 + tarif PBJT-TL)), PBJT-TL = Nominal Token − Nilai Stroom Bersih, kWh = round(Nilai Stroom Bersih / TDL, 0,01 kWh)). Biaya admin bank/e-wallet ditambahkan di atas nominal token (beberapa kanal pembayaran dapat menerapkan potongan admin berbeda).",
      "UU No. 10 Tahun 2020 tentang Bea Meterai (Pasal 3 ayat (2) huruf g & Pasal 5): Bea meterai tunggal Rp 10.000 dikenakan pada transaksi dengan nilai nominal di atas Rp 5.000.000 (> Rp 5.000.000)."
    ],
    "exclusions": [
      "Berlaku untuk golongan pelanggan rumah tangga prabayar (R-1/TR, R-1M/TR, R-2/TR, R-3/TR) dengan tarif standar ESDM 2025–Triwulan I 2027. Tidak mencakup program diskon stimulus pemerintah 50% temporer Januari–Februari 2025, golongan bisnis (B-1/B-2/B-3), industri (I-1 s.d. I-4), sosial (S-1/S-2), pemerintah/PJU (P-1/P-2/P-3), maupun pelanggan pascabayar (biaya beban/rekening minimum)."
    ],
    "assumptions": [
      "Model estimasi ritel bank/e-wallet standar: seluruh perhitungan Rupiah (moneyDigits = 0), tarif sen/kWh (1/100 Rp), basis poin PBJT-TL (1/100%), dan kWh (1/100 kWh) menggunakan bilangan bulat BigInt eksak dengan pembulatan HALF_UP tanpa drift floating-point. Pembulatan struk/meteran resmi PLN (0,01 kWh) atau perlakuan biaya admin kanal tertentu dapat berbeda sekitar ±0,01 kWh / ±Rp 1. Pembelian Rp 0 atau 0,00 kWh menghasilkan Rp 0 total bayar tanpa biaya admin."
    ]
  },
  "ruleSets": [
    {
      "id": "id-pln-esdm-2026",
      "from": "2025-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "idPln2026"
    },
    {
      "id": "id-pln-esdm-2027-q1",
      "from": "2027-01-01",
      "toExclusive": "2027-04-01",
      "paramsRef": "idPln2026"
    }
  ],
  "format": {
    "currency": "IDR",
    "moneyDigits": 0,
    "decimal": ",",
    "group": ".",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "calcMode",
      "type": "enum",
      "options": [
        "forward",
        "reverse"
      ],
      "default": "forward",
      "privacy": "public",
      "required": true
    },
    {
      "id": "vaClass",
      "type": "enum",
      "options": [
        "r1_450",
        "r1_900_sub",
        "r1m_900",
        "r1_1300",
        "r1_2200",
        "r2_3500",
        "r3_6600"
      ],
      "default": "r1_1300",
      "privacy": "public",
      "required": true
    },
    {
      "id": "tokenNominalRp",
      "type": "integer",
      "min": "0",
      "max": "10000000",
      "default": "100000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "targetKwh",
      "type": "decimal",
      "scale": 2,
      "decimal": ",",
      "min": "0",
      "max": "2000000",
      "default": "100,00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "pbjtRatePct",
      "type": "decimal",
      "scale": 2,
      "decimal": ",",
      "min": "0",
      "max": "1000",
      "default": "2,40",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "adminFeeRp",
      "type": "integer",
      "min": "0",
      "max": "10000",
      "default": "2500",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "dailyKwh",
      "type": "decimal",
      "scale": 1,
      "decimal": ",",
      "min": "1",
      "max": "5000",
      "default": "5,0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "jakarta-100k",
      "kind": "synthetic",
      "values": {
        "calcMode": "forward",
        "vaClass": "r1_1300",
        "tokenNominalRp": "100000",
        "targetKwh": "100,00",
        "pbjtRatePct": "2,40",
        "adminFeeRp": "2500",
        "dailyKwh": "5,0"
      }
    },
    {
      "id": "bandung-200k",
      "kind": "synthetic",
      "values": {
        "calcMode": "forward",
        "vaClass": "r1_2200",
        "tokenNominalRp": "200000",
        "targetKwh": "100,00",
        "pbjtRatePct": "8,00",
        "adminFeeRp": "2500",
        "dailyKwh": "8,0"
      }
    },
    {
      "id": "surabaya-500k-r2",
      "kind": "synthetic",
      "values": {
        "calcMode": "forward",
        "vaClass": "r2_3500",
        "tokenNominalRp": "500000",
        "targetKwh": "100,00",
        "pbjtRatePct": "10,00",
        "adminFeeRp": "3000",
        "dailyKwh": "12,0"
      }
    },
    {
      "id": "reverse-100kwh",
      "kind": "synthetic",
      "values": {
        "calcMode": "reverse",
        "vaClass": "r1_1300",
        "tokenNominalRp": "100000",
        "targetKwh": "100,00",
        "pbjtRatePct": "2,40",
        "adminFeeRp": "2500",
        "dailyKwh": "5,0"
      }
    }
  ],
  "params": {
    "idPln2026": {
      "maxTokenNominalRp": "10000000",
      "maxTargetKwhX100": "2000000",
      "maxPbjtBps": "1000",
      "maxAdminFeeRp": "10000",
      "minDailyKwhX10": "1",
      "maxDailyKwhX10": "5000",
      "meteraiThresholdRp": "5000000",
      "meteraiAmountRp": "10000",
      "calcModes": {
        "forward": {
          "isForward": "1"
        },
        "reverse": {
          "isForward": "0"
        }
      },
      "vaClasses": {
        "r1_450": {
          "tariffSen": "41500",
          "isSubsidized": "1",
          "vaPower": "450"
        },
        "r1_900_sub": {
          "tariffSen": "60500",
          "isSubsidized": "1",
          "vaPower": "900"
        },
        "r1m_900": {
          "tariffSen": "135200",
          "isSubsidized": "0",
          "vaPower": "900"
        },
        "r1_1300": {
          "tariffSen": "144470",
          "isSubsidized": "0",
          "vaPower": "1300"
        },
        "r1_2200": {
          "tariffSen": "144470",
          "isSubsidized": "0",
          "vaPower": "2200"
        },
        "r2_3500": {
          "tariffSen": "169953",
          "isSubsidized": "0",
          "vaPower": "3500"
        },
        "r3_6600": {
          "tariffSen": "169953",
          "isSubsidized": "0",
          "vaPower": "6600"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "checkedNominalRp",
      "op": "round.clamp",
      "args": [
        "$in.tokenNominalRp"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxTokenNominalRp",
      "errorField": "tokenNominalRp"
    },
    {
      "id": "checkedTargetKwhX100",
      "op": "round.clamp",
      "args": [
        "$in.targetKwh"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxTargetKwhX100",
      "errorField": "targetKwh"
    },
    {
      "id": "checkedPbjtBps",
      "op": "round.clamp",
      "args": [
        "$in.pbjtRatePct"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxPbjtBps",
      "errorField": "pbjtRatePct"
    },
    {
      "id": "checkedAdminFeeRp",
      "op": "round.clamp",
      "args": [
        "$in.adminFeeRp"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxAdminFeeRp",
      "errorField": "adminFeeRp"
    },
    {
      "id": "checkedDailyKwhX10",
      "op": "round.clamp",
      "args": [
        "$in.dailyKwh"
      ],
      "hardMin": "$p.minDailyKwhX10",
      "hardMax": "$p.maxDailyKwhX10",
      "errorField": "dailyKwh"
    },
    {
      "id": "tariffSen",
      "op": "lookup.exact",
      "args": [
        "$p.vaClasses",
        "$in.vaClass"
      ],
      "field": "tariffSen"
    },
    {
      "id": "isSubsidizedFlag",
      "op": "lookup.exact",
      "args": [
        "$p.vaClasses",
        "$in.vaClass"
      ],
      "field": "isSubsidized"
    },
    {
      "id": "isForwardFlag",
      "op": "lookup.exact",
      "args": [
        "$p.calcModes",
        "$in.calcMode"
      ],
      "field": "isForward"
    },
    {
      "id": "isForward",
      "op": "logic.eq",
      "args": [
        "$n.isForwardFlag",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "pbjtDivisorBps",
      "op": "math.add",
      "args": [
        {
          "int": "10000"
        },
        "$n.checkedPbjtBps"
      ]
    },
    {
      "id": "fwdNetValueRp",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedNominalRp",
        {
          "int": "10000"
        },
        "$n.pbjtDivisorBps"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "fwdPbjtTaxRp",
      "op": "math.sub",
      "args": [
        "$n.checkedNominalRp",
        "$n.fwdNetValueRp"
      ]
    },
    {
      "id": "fwdKwhX100",
      "op": "math.mulDivRound",
      "args": [
        "$n.fwdNetValueRp",
        {
          "int": "10000"
        },
        "$n.tariffSen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "revNetValueRp",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedTargetKwhX100",
        "$n.tariffSen",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "revPbjtTaxRp",
      "op": "math.mulDivRound",
      "args": [
        "$n.revNetValueRp",
        "$n.checkedPbjtBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "revNominalRp",
      "op": "math.add",
      "args": [
        "$n.revNetValueRp",
        "$n.revPbjtTaxRp"
      ]
    },
    {
      "id": "effectiveNominalRp",
      "op": "logic.if",
      "args": [
        "$n.isForward",
        "$n.checkedNominalRp",
        "$n.revNominalRp"
      ]
    },
    {
      "id": "netElectricityValueRp",
      "op": "logic.if",
      "args": [
        "$n.isForward",
        "$n.fwdNetValueRp",
        "$n.revNetValueRp"
      ]
    },
    {
      "id": "pbjtTaxRp",
      "op": "logic.if",
      "args": [
        "$n.isForward",
        "$n.fwdPbjtTaxRp",
        "$n.revPbjtTaxRp"
      ]
    },
    {
      "id": "kwhReceivedX100",
      "op": "logic.if",
      "args": [
        "$n.isForward",
        "$n.fwdKwhX100",
        "$n.checkedTargetKwhX100"
      ]
    },
    {
      "id": "needsMeterai",
      "op": "logic.gt",
      "args": [
        "$n.effectiveNominalRp",
        "$p.meteraiThresholdRp"
      ]
    },
    {
      "id": "meteraiAmountBi",
      "op": "math.add",
      "args": [
        "$p.meteraiAmountRp",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "stampDutyRp",
      "op": "logic.if",
      "args": [
        "$n.needsMeterai",
        "$n.meteraiAmountBi",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "hasPurchase",
      "op": "logic.gt",
      "args": [
        "$n.effectiveNominalRp",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "appliedAdminFeeRp",
      "op": "logic.if",
      "args": [
        "$n.hasPurchase",
        "$n.checkedAdminFeeRp",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "subtotalWithMeteraiRp",
      "op": "math.add",
      "args": [
        "$n.effectiveNominalRp",
        "$n.stampDutyRp"
      ]
    },
    {
      "id": "totalPaidRp",
      "op": "math.add",
      "args": [
        "$n.subtotalWithMeteraiRp",
        "$n.appliedAdminFeeRp"
      ]
    },
    {
      "id": "hasKwh",
      "op": "logic.gt",
      "args": [
        "$n.kwhReceivedX100",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "safeKwhDenom",
      "op": "logic.if",
      "args": [
        "$n.hasKwh",
        "$n.kwhReceivedX100",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "rawEffectiveRateSen",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalPaidRp",
        {
          "int": "10000"
        },
        "$n.safeKwhDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveRateSen",
      "op": "logic.if",
      "args": [
        "$n.hasKwh",
        "$n.rawEffectiveRateSen",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rawNominalRateSen",
      "op": "math.mulDivRound",
      "args": [
        "$n.effectiveNominalRp",
        {
          "int": "10000"
        },
        "$n.safeKwhDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "nominalRateSen",
      "op": "logic.if",
      "args": [
        "$n.hasKwh",
        "$n.rawNominalRateSen",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "estimatedDaysX10",
      "op": "math.divRound",
      "args": [
        "$n.kwhReceivedX100",
        "$n.checkedDailyKwhX10"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "totalOverheadRp",
      "op": "math.sub",
      "args": [
        "$n.totalPaidRp",
        "$n.netElectricityValueRp"
      ]
    },
    {
      "id": "safeTotalPaidDenom",
      "op": "logic.if",
      "args": [
        "$n.hasPurchase",
        "$n.totalPaidRp",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "rawOverheadBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalOverheadRp",
        {
          "int": "10000"
        },
        "$n.safeTotalPaidDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "overheadBps",
      "op": "logic.if",
      "args": [
        "$n.hasPurchase",
        "$n.rawOverheadBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rawNetShareBps",
      "op": "math.sub",
      "args": [
        {
          "int": "10000"
        },
        "$n.overheadBps"
      ]
    },
    {
      "id": "netShareBps",
      "op": "logic.if",
      "args": [
        "$n.hasPurchase",
        "$n.rawNetShareBps",
        {
          "int": "0"
        }
      ]
    }
  ],
  "outputs": [
    {
      "id": "tariffSen",
      "ref": "$n.tariffSen",
      "type": "integer"
    },
    {
      "id": "isSubsidizedFlag",
      "ref": "$n.isSubsidizedFlag",
      "type": "integer"
    },
    {
      "id": "effectiveNominalRp",
      "ref": "$n.effectiveNominalRp",
      "type": "money"
    },
    {
      "id": "netElectricityValueRp",
      "ref": "$n.netElectricityValueRp",
      "type": "money"
    },
    {
      "id": "pbjtTaxRp",
      "ref": "$n.pbjtTaxRp",
      "type": "money"
    },
    {
      "id": "stampDutyRp",
      "ref": "$n.stampDutyRp",
      "type": "money"
    },
    {
      "id": "appliedAdminFeeRp",
      "ref": "$n.appliedAdminFeeRp",
      "type": "money"
    },
    {
      "id": "totalPaidRp",
      "ref": "$n.totalPaidRp",
      "type": "money"
    },
    {
      "id": "kwhReceivedX100",
      "ref": "$n.kwhReceivedX100",
      "type": "integer"
    },
    {
      "id": "effectiveRateSen",
      "ref": "$n.effectiveRateSen",
      "type": "integer"
    },
    {
      "id": "nominalRateSen",
      "ref": "$n.nominalRateSen",
      "type": "integer"
    },
    {
      "id": "estimatedDaysX10",
      "ref": "$n.estimatedDaysX10",
      "type": "integer"
    },
    {
      "id": "totalOverheadRp",
      "ref": "$n.totalOverheadRp",
      "type": "money"
    },
    {
      "id": "overheadBps",
      "ref": "$n.overheadBps",
      "type": "integer"
    },
    {
      "id": "netShareBps",
      "ref": "$n.netShareBps",
      "type": "integer"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "kwhReceivedX100",
          "totalPaidRp",
          "effectiveRateSen",
          "estimatedDaysX10"
        ]
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "ID-PLN-01-ZERO-NOMINAL-BOUNDARY",
      "ID-PLN-02-DEFAULT-100K-R1-1300-DKI-240",
      "ID-PLN-03-100K-R1-1300-PPJ-300",
      "ID-PLN-04-100K-R1-1300-BANDUNG-800",
      "ID-PLN-05-100K-R1-1300-SURABAYA-1000",
      "ID-PLN-06-20K-SMALL-TOKEN-R1-450-SUB",
      "ID-PLN-07-50K-R1-900-SUB-PPJ-300",
      "ID-PLN-08-200K-R1M-900-RTM-PPJ-500",
      "ID-PLN-09-500K-R1-2200-DKI-240",
      "ID-PLN-10-1M-R2-3500-SURABAYA-1000",
      "ID-PLN-11-500K-R3-6600-ZERO-PBJT-ZERO-ADMIN",
      "ID-PLN-12-METERAI-EXACT-5M-NO-DUTY",
      "ID-PLN-13-METERAI-5M-PLUS-1-APPLIES",
      "ID-PLN-14-REVERSE-ZERO-KWH-BOUNDARY",
      "ID-PLN-15-REVERSE-100KWH-R1-1300-DKI-240",
      "ID-PLN-16-REVERSE-100KWH-R2-3500-SURABAYA-1000",
      "ID-PLN-17-REVERSE-50KWH-R1-450-SUB-PPJ-300",
      "ID-PLN-18-REVERSE-3500KWH-R3-6600-TRIGGERS-METERAI",
      "ID-PLN-19-2027-Q1-100K-R1-1300-DKI-240"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
