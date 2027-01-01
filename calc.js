'use strict';

// Single-source-of-truth adapter delegating all Indonesia PLN Prepaid Electricity Token
// (ESDM 2025-Q1 2027 Residential Tariffs R-1/R-2/R-3, UU HKPD No. 1/2022 PBJT-TL,
// Perda DKI Jakarta No. 1/2024 2.4%, UU No. 10/2020 Bea Meterai > Rp 5M)
// exact BigInt calculations to calculator-kit + descriptor.
const IdPlnTokenCalc = (() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const CK = isNodeCjs
  ? require('./calc-kit.js')
  : (typeof CalculatorKit !== 'undefined' ? CalculatorKit : null);
const DESCRIPTOR = isNodeCjs
  ? require('./calc-descriptor.js')
  : (typeof CalculatorDescriptor !== 'undefined' ? CalculatorDescriptor : null);

if (!CK || !DESCRIPTOR) {
  throw new Error('CalculatorKit runtime and CalculatorDescriptor must be loaded before calc.js');
}

const kitEngine = CK.createCalculatorEngine(DESCRIPTOR);
const PLN_PARAMS = DESCRIPTOR.params.idPln2026;
const ACTIVE_RULESET = DESCRIPTOR.ruleSets[DESCRIPTOR.ruleSets.length - 1];

const LAW_META = Object.freeze({
  region: 'ID',
  jurisdiction: DESCRIPTOR.LAW_META.jurisdiction,
  taxYear: Number(DESCRIPTOR.LAW_META.taxYear),
  effectiveFrom: DESCRIPTOR.LAW_META.effectiveFrom,
  effectiveTo: DESCRIPTOR.LAW_META.effectiveTo,
  reviewDue: DESCRIPTOR.LAW_META.reviewDue,
  timeZone: DESCRIPTOR.LAW_META.timeZone,
  authority: DESCRIPTOR.LAW_META.authority,
  officialUrl: DESCRIPTOR.LAW_META.officialUrl
});

function isLawReviewDue(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: LAW_META.timeZone || 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(now).map(p => [p.type, p.value])
  );
  const localDay = Number(`${parts.year}${parts.month}${parts.day}`);
  return localDay >= Number(LAW_META.reviewDue.replaceAll('-', ''));
}

const CALC_MODES = Object.freeze(['forward', 'reverse']);
const VA_CLASSES = Object.freeze([
  'r1_450',
  'r1_900_sub',
  'r1m_900',
  'r1_1300',
  'r1_2200',
  'r2_3500',
  'r3_6600'
]);

const MAX_TOKEN_NOMINAL_RP = Number(PLN_PARAMS.maxTokenNominalRp);
const MAX_TARGET_KWH_X100 = Number(PLN_PARAMS.maxTargetKwhX100);
const MAX_PBJT_BPS = Number(PLN_PARAMS.maxPbjtBps);
const MAX_ADMIN_FEE_RP = Number(PLN_PARAMS.maxAdminFeeRp);
const MIN_DAILY_KWH_X10 = Number(PLN_PARAMS.minDailyKwhX10);
const MAX_DAILY_KWH_X10 = Number(PLN_PARAMS.maxDailyKwhX10);
const METERAI_THRESHOLD_RP = Number(PLN_PARAMS.meteraiThresholdRp);
const METERAI_AMOUNT_RP = Number(PLN_PARAMS.meteraiAmountRp);

const STANDARD_DENOMS_RP = Object.freeze([
  20000, 50000, 100000, 200000, 500000, 1000000, 5000000, 10000000
]);

const DEFAULT_STATE = Object.freeze({
  calcMode: 'forward',
  vaClass: 'r1_1300',
  tokenNominalRp: 100000,
  targetKwhX100: 10000,
  pbjtBps: 240,
  adminFeeRp: 2500,
  dailyKwhX10: 50
});

// Exact integer-Rupiah formatter (sign-after-rounding: -0.4 -> "Rp 0", -1 -> "−Rp 1").
function fmtIdr(amount, lang = 'id') {
  const num = Number(amount) || 0;
  const roundedMag = Math.round(Math.abs(num));
  const neg = num < 0 && roundedMag > 0 ? '−' : '';
  const intStr = new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(roundedMag);
  return lang === 'id' ? `${neg}Rp\u00A0${intStr}` : `${neg}IDR\u00A0${intStr}`;
}

function fmtIdrSen(senAmount, lang = 'id') {
  const sen = Math.round(Number(senAmount) || 0);
  const mag = Math.abs(sen);
  const neg = sen < 0 && mag > 0 ? '−' : '';
  const whole = Math.floor(mag / 100);
  const frac = mag % 100;
  const intStr = new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    maximumFractionDigits: 0
  }).format(whole);
  const decSep = lang === 'id' ? ',' : '.';
  const fracStr = frac === 0 ? '' : `${decSep}${String(frac).padStart(2, '0')}`;
  return lang === 'id' ? `${neg}Rp\u00A0${intStr}${fracStr}` : `${neg}IDR\u00A0${intStr}${fracStr}`;
}

function fmtScaledDec(scaledInt, digits, lang = 'id') {
  const val = Math.round(Number(scaledInt) || 0);
  const mag = Math.abs(val);
  const neg = val < 0 && mag > 0 ? '−' : '';
  const scale = 10 ** digits;
  const whole = Math.floor(mag / scale);
  const frac = mag % scale;
  const intStr = new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    maximumFractionDigits: 0
  }).format(whole);
  if (digits === 0) return `${neg}${intStr}`;
  const decSep = lang === 'id' ? ',' : '.';
  return `${neg}${intStr}${decSep}${String(frac).padStart(digits, '0')}`;
}

function formatScaledInputComma(scaledInt, digits) {
  const mag = Math.max(0, Math.round(Number(scaledInt) || 0));
  if (digits === 0) return String(mag);
  const scale = 10 ** digits;
  const whole = Math.floor(mag / scale);
  const frac = mag % scale;
  return `${whole},${String(frac).padStart(digits, '0')}`;
}

function parseWholeIntStrict(raw, { min = 0, max = MAX_TOKEN_NOMINAL_RP } = {}) {
  if (typeof raw !== 'string') {
    return { ok: false, status: 'invalid', reason: 'not-string', value: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, status: 'missing', reason: 'empty', value: null };
  }
  if (trimmed.includes(',') || trimmed.includes('.') || /\s/.test(trimmed)) {
    return { ok: false, status: 'invalid', reason: 'fractional-or-grouped', value: null };
  }
  const parsed = CK.parseStrictInputNumber(trimmed, {
    digits: 0,
    decimal: ',',
    allowGrouping: false,
    allowSpaceGrouping: false,
    signed: false,
    min: BigInt(min),
    max: BigInt(max)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, status: parsed.status, reason: parsed.reason || parsed.status, value: null };
  }
  return {
    ok: true,
    status: 'ok',
    reason: null,
    value: CK.toSafeIntegerOrThrow(parsed.value)
  };
}

function parseCommaDecimalStrict(raw, { digits = 2, min = 0, max = MAX_TARGET_KWH_X100 } = {}) {
  if (typeof raw !== 'string') {
    return { ok: false, status: 'invalid', reason: 'not-string', value: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, status: 'missing', reason: 'empty', value: null };
  }
  if (trimmed.includes('.') || /\s/.test(trimmed)) {
    return { ok: false, status: 'invalid', reason: 'dot-or-grouped', value: null };
  }
  const parsed = CK.parseStrictInputNumber(trimmed, {
    digits,
    decimal: ',',
    group: '.',
    allowGrouping: false,
    allowSpaceGrouping: false,
    signed: false,
    min: BigInt(min),
    max: BigInt(max)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, status: parsed.status, reason: parsed.reason || parsed.status, value: null };
  }
  return {
    ok: true,
    status: 'ok',
    reason: null,
    value: CK.toSafeIntegerOrThrow(parsed.value)
  };
}

function clampInt(val, min, max, fallback) {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.min(max, Math.max(min, Math.round(val)));
}

function normalizeStateRuntime(raw) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  return {
    calcMode: CALC_MODES.includes(obj.calcMode) ? obj.calcMode : DEFAULT_STATE.calcMode,
    vaClass: VA_CLASSES.includes(obj.vaClass) ? obj.vaClass : DEFAULT_STATE.vaClass,
    tokenNominalRp: clampInt(obj.tokenNominalRp, 0, MAX_TOKEN_NOMINAL_RP, DEFAULT_STATE.tokenNominalRp),
    targetKwhX100: clampInt(obj.targetKwhX100, 0, MAX_TARGET_KWH_X100, DEFAULT_STATE.targetKwhX100),
    pbjtBps: clampInt(obj.pbjtBps, 0, MAX_PBJT_BPS, DEFAULT_STATE.pbjtBps),
    adminFeeRp: clampInt(obj.adminFeeRp, 0, MAX_ADMIN_FEE_RP, DEFAULT_STATE.adminFeeRp),
    dailyKwhX10: clampInt(obj.dailyKwhX10, MIN_DAILY_KWH_X10, MAX_DAILY_KWH_X10, DEFAULT_STATE.dailyKwhX10)
  };
}

function encodeScenarioHash(cleanState) {
  const s = normalizeStateRuntime(cleanState);
  const params = {
    m: s.calcMode,
    v: s.vaClass
  };
  if (s.calcMode === 'reverse') {
    params.k = String(s.targetKwhX100);
  } else {
    params.n = String(s.tokenNominalRp);
  }
  params.p = String(s.pbjtBps);
  params.a = String(s.adminFeeRp);
  params.d = String(s.dailyKwhX10);
  return '#' + new URLSearchParams(params).toString();
}

function parseScenarioHash(hashStr) {
  if (typeof hashStr !== 'string' || hashStr.length < 2) return null;
  try {
    const raw = hashStr.startsWith('#') ? hashStr.slice(1) : hashStr;
    const p = new URLSearchParams(raw);
    if (!p.has('m') && !p.has('v') && !p.has('n') && !p.has('k') && !p.has('p')) return null;

    const m = p.get('m') ?? DEFAULT_STATE.calcMode;
    const v = p.get('v') ?? DEFAULT_STATE.vaClass;
    if (!CALC_MODES.includes(m) || !VA_CLASSES.includes(v)) return null;

    const parseBounded = (key, min, max, fallback) => {
      if (!p.has(key)) return fallback;
      const val = p.get(key);
      if (!/^\d+$/.test(val)) return null;
      const n = Number(val);
      if (!Number.isSafeInteger(n) || n < min || n > max) return null;
      return n;
    };

    // Ignore inactive mode's parameter to prevent hidden field leakage or cross-mode coupling.
    const n = m === 'forward'
      ? parseBounded('n', 0, MAX_TOKEN_NOMINAL_RP, DEFAULT_STATE.tokenNominalRp)
      : DEFAULT_STATE.tokenNominalRp;
    const k = m === 'reverse'
      ? parseBounded('k', 0, MAX_TARGET_KWH_X100, DEFAULT_STATE.targetKwhX100)
      : DEFAULT_STATE.targetKwhX100;
    const pb = parseBounded('p', 0, MAX_PBJT_BPS, DEFAULT_STATE.pbjtBps);
    const a = parseBounded('a', 0, MAX_ADMIN_FEE_RP, DEFAULT_STATE.adminFeeRp);
    const d = parseBounded('d', MIN_DAILY_KWH_X10, MAX_DAILY_KWH_X10, DEFAULT_STATE.dailyKwhX10);
    if (n === null || k === null || pb === null || a === null || d === null) return null;

    return normalizeStateRuntime({
      calcMode: m,
      vaClass: v,
      tokenNominalRp: n,
      targetKwhX100: k,
      pbjtBps: pb,
      adminFeeRp: a,
      dailyKwhX10: d
    });
  } catch {
    return null;
  }
}

function nearestStandardDenom(nominalRp) {
  if (nominalRp <= 0) return 0;
  for (const d of STANDARD_DENOMS_RP) {
    if (d >= nominalRp) return d;
  }
  return null;
}

const RUNTIME_FIELD_SPECS = Object.freeze([
  { stateKey: 'tokenNominalRp', descKey: 'tokenNominalRp', domId: 'tokenNominalInput', kind: 'int', min: 0, max: MAX_TOKEN_NOMINAL_RP },
  { stateKey: 'targetKwhX100', descKey: 'targetKwh', domId: 'targetKwhInput', kind: 'dec', digits: 2, min: 0, max: MAX_TARGET_KWH_X100 },
  { stateKey: 'pbjtBps', descKey: 'pbjtRatePct', domId: 'pbjtRateInput', kind: 'dec', digits: 2, min: 0, max: MAX_PBJT_BPS },
  { stateKey: 'adminFeeRp', descKey: 'adminFeeRp', domId: 'adminFeeInput', kind: 'int', min: 0, max: MAX_ADMIN_FEE_RP },
  { stateKey: 'dailyKwhX10', descKey: 'dailyKwh', domId: 'dailyKwhInput', kind: 'dec', digits: 1, min: MIN_DAILY_KWH_X10, max: MAX_DAILY_KWH_X10 }
]);

const DESC_TO_DOM = Object.freeze(
  Object.fromEntries(RUNTIME_FIELD_SPECS.map(f => [f.descKey, f.domId]))
);

function projectSnapshotToResult(cleanState, snapshot, dateCtx) {
  const out = snapshot.outputs;
  const intOut = k => CK.toSafeIntegerOrThrow(out[k]);
  const effectiveNominalRp = intOut('effectiveNominalRp');
  const recommendedDenomRp = nearestStandardDenom(effectiveNominalRp);
  return {
    ok: true,
    status: 'ok',
    actionsAllowed: true,
    errorField: null,
    errorDomId: null,
    reason: null,
    dateCtx,
    snapshot,
    ruleSetId: snapshot.ruleSetId,
    evaluationDate: snapshot.evaluationDate,
    calcMode: cleanState.calcMode,
    vaClass: cleanState.vaClass,
    pbjtBps: cleanState.pbjtBps,
    dailyKwhX10: cleanState.dailyKwhX10,
    tariffSen: intOut('tariffSen'),
    isSubsidized: intOut('isSubsidizedFlag') === 1,
    effectiveNominalRp,
    netElectricityValueRp: intOut('netElectricityValueRp'),
    pbjtTaxRp: intOut('pbjtTaxRp'),
    stampDutyRp: intOut('stampDutyRp'),
    appliedAdminFeeRp: intOut('appliedAdminFeeRp'),
    totalPaidRp: intOut('totalPaidRp'),
    kwhReceivedX100: intOut('kwhReceivedX100'),
    effectiveRateSen: intOut('effectiveRateSen'),
    nominalRateSen: intOut('nominalRateSen'),
    estimatedDaysX10: intOut('estimatedDaysX10'),
    totalOverheadRp: intOut('totalOverheadRp'),
    overheadBps: intOut('overheadBps'),
    netShareBps: intOut('netShareBps'),
    recommendedDenomRp
  };
}

function evaluateRuntimeWithDrafts(state, drafts = {}, options = {}) {
  const clean = normalizeStateRuntime(state);
  const rawInput = {
    calcMode: clean.calcMode,
    vaClass: clean.vaClass,
    tokenNominalRp: String(clean.tokenNominalRp),
    targetKwh: formatScaledInputComma(clean.targetKwhX100, 2),
    pbjtRatePct: formatScaledInputComma(clean.pbjtBps, 2),
    adminFeeRp: String(clean.adminFeeRp),
    dailyKwh: formatScaledInputComma(clean.dailyKwhX10, 1)
  };

  // Ignore drafts belonging to the hidden inactive mode field so switching modes never blocks.
  const inactiveStateKey = clean.calcMode === 'forward' ? 'targetKwhX100' : 'tokenNominalRp';
  for (const spec of RUNTIME_FIELD_SPECS) {
    if (spec.stateKey === inactiveStateKey) continue;
    if (Object.hasOwn(drafts, spec.stateKey)) {
      rawInput[spec.descKey] = drafts[spec.stateKey];
    }
  }

  const res = kitEngine.evaluate(rawInput, {
    evaluationDate: options.evaluationDate || ACTIVE_RULESET.from
  });

  if (!res.actionsAllowed) {
    return {
      ok: false,
      status: res.status,
      actionsAllowed: false,
      errorField: res.errorField,
      errorDomId: res.errorField ? (DESC_TO_DOM[res.errorField] || null) : null,
      reason: res.reason,
      dateCtx: res.dateCtx || null,
      snapshot: null
    };
  }
  return projectSnapshotToResult(clean, res.snapshot, res.dateCtx);
}

function computePlnToken(rawInputs, options = {}) {
  const res = kitEngine.evaluate(rawInputs, {
    evaluationDate: options.evaluationDate || ACTIVE_RULESET.from
  });
  if (!res.actionsAllowed) {
    return {
      ok: false,
      status: res.status,
      errorField: res.errorField,
      reason: res.reason
    };
  }
  const parsedNom = parseWholeIntStrict(String(rawInputs.tokenNominalRp ?? DEFAULT_STATE.tokenNominalRp), { min: 0, max: MAX_TOKEN_NOMINAL_RP });
  const parsedKwh = parseCommaDecimalStrict(String(rawInputs.targetKwh ?? formatScaledInputComma(DEFAULT_STATE.targetKwhX100, 2)), { digits: 2, min: 0, max: MAX_TARGET_KWH_X100 });
  const parsedPbjt = parseCommaDecimalStrict(String(rawInputs.pbjtRatePct ?? formatScaledInputComma(DEFAULT_STATE.pbjtBps, 2)), { digits: 2, min: 0, max: MAX_PBJT_BPS });
  const parsedAdm = parseWholeIntStrict(String(rawInputs.adminFeeRp ?? DEFAULT_STATE.adminFeeRp), { min: 0, max: MAX_ADMIN_FEE_RP });
  const parsedDay = parseCommaDecimalStrict(String(rawInputs.dailyKwh ?? formatScaledInputComma(DEFAULT_STATE.dailyKwhX10, 1)), { digits: 1, min: MIN_DAILY_KWH_X10, max: MAX_DAILY_KWH_X10 });
  const clean = normalizeStateRuntime({
    calcMode: rawInputs.calcMode,
    vaClass: rawInputs.vaClass,
    tokenNominalRp: parsedNom.ok ? parsedNom.value : DEFAULT_STATE.tokenNominalRp,
    targetKwhX100: parsedKwh.ok ? parsedKwh.value : DEFAULT_STATE.targetKwhX100,
    pbjtBps: parsedPbjt.ok ? parsedPbjt.value : DEFAULT_STATE.pbjtBps,
    adminFeeRp: parsedAdm.ok ? parsedAdm.value : DEFAULT_STATE.adminFeeRp,
    dailyKwhX10: parsedDay.ok ? parsedDay.value : DEFAULT_STATE.dailyKwhX10
  });
  return projectSnapshotToResult(clean, res.snapshot, res.dateCtx);
}

const api = {
  LAW_META,
  isLawReviewDue,
  CALC_MODES,
  VA_CLASSES,
  MAX_TOKEN_NOMINAL_RP,
  MAX_TARGET_KWH_X100,
  MAX_PBJT_BPS,
  MAX_ADMIN_FEE_RP,
  MIN_DAILY_KWH_X10,
  MAX_DAILY_KWH_X10,
  METERAI_THRESHOLD_RP,
  METERAI_AMOUNT_RP,
  STANDARD_DENOMS_RP,
  DEFAULT_STATE,
  fmtIdr,
  fmtIdrSen,
  fmtScaledDec,
  formatScaledInputComma,
  parseWholeIntStrict,
  parseCommaDecimalStrict,
  normalizeStateRuntime,
  encodeScenarioHash,
  parseScenarioHash,
  evaluateRuntimeWithDrafts,
  computePlnToken
};

if (isNodeCjs) {
  module.exports = api;
}
return api;
})();
