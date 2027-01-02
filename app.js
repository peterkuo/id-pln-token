'use strict';

(() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const plnCalcMod = isNodeCjs
  ? require('./calc.js')
  : (typeof IdPlnTokenCalc !== 'undefined' ? IdPlnTokenCalc : null);

if (!plnCalcMod) {
  throw new Error('IdPlnTokenCalc (calc.js) must be loaded before app.js');
}

const {
  isLawReviewDue,
  CALC_MODES,
  VA_CLASSES,
  MAX_TOKEN_NOMINAL_RP,
  MAX_TARGET_KWH_X100,
  MAX_PBJT_BPS,
  MAX_ADMIN_FEE_RP,
  MIN_DAILY_KWH_X10,
  MAX_DAILY_KWH_X10,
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
  evaluateRuntimeWithDrafts
} = plnCalcMod;

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);

  // R266 Guardrail: include traceRuleVal and all derived outputs + dynamic hints for atomic retraction.
  const DERIVED_OUTPUT_IDS = Object.freeze([
    'primaryHeroOut',
    'subMetricOut',
    'nominalSummaryOut',
    'tdlRateOut',
    'totalPaidOut',
    'effectiveRateOut',
    'effectiveRateSub',
    'estDaysOut',
    'estDaysSub',
    'netShareOut',
    'netShareSub',
    'denomHintOut',
    'denomHintSub',
    'traceRuleVal'
  ]);

  const stateSchema = CalculatorKit.createStrictStateSchema({
    calcMode: { type: 'enum', options: [...CALC_MODES], default: DEFAULT_STATE.calcMode },
    vaClass: { type: 'enum', options: [...VA_CLASSES], default: DEFAULT_STATE.vaClass },
    tokenNominalRp: { type: 'int', min: 0, max: MAX_TOKEN_NOMINAL_RP, default: DEFAULT_STATE.tokenNominalRp },
    targetKwhX100: { type: 'int', min: 0, max: MAX_TARGET_KWH_X100, default: DEFAULT_STATE.targetKwhX100 },
    pbjtBps: { type: 'int', min: 0, max: MAX_PBJT_BPS, default: DEFAULT_STATE.pbjtBps },
    adminFeeRp: { type: 'int', min: 0, max: MAX_ADMIN_FEE_RP, default: DEFAULT_STATE.adminFeeRp },
    dailyKwhX10: { type: 'int', min: MIN_DAILY_KWH_X10, max: MAX_DAILY_KWH_X10, default: DEFAULT_STATE.dailyKwhX10 }
  }, {
    normalizeState: normalizeStateRuntime
  });

  const DENOM_BTN_MAP = [
    [20000, 'denom20kBtn'],
    [50000, 'denom50kBtn'],
    [100000, 'denom100kBtn'],
    [200000, 'denom200kBtn'],
    [500000, 'denom500kBtn'],
    [1000000, 'denom1mBtn']
  ];

  const REV_KWH_BTN_MAP = [
    [5000, 'rev50Btn'],
    [10000, 'rev100Btn'],
    [20000, 'rev200Btn'],
    [50000, 'rev500Btn']
  ];

  const PBJT_BTN_MAP = [
    [240, 'pbjtJakartaBtn'],
    [300, 'pbjtRef3Btn'],
    [800, 'pbjtBandungBtn'],
    [1000, 'pbjtSurabayaBtn']
  ];

  function renderReceiptRows(container, res, lang, t) {
    if (!container) return;
    container.textContent = '';
    const total = Math.max(res.totalPaidRp, 1);
    const pbjtStr = fmtScaledDec(res.pbjtBps, 2, lang);
    const items = [
      {
        label: t.rowNetElectricity,
        meta: `${fmtScaledDec(res.kwhReceivedX100, 2, lang)} kWh × ${fmtIdrSen(res.tariffSen, lang)}`,
        amount: res.netElectricityValueRp,
        tone: 'winner'
      },
      {
        label: t.rowPbjtTaxFmt.replaceAll('{pbjt}', pbjtStr),
        meta: `${fmtScaledDec(Math.round((res.pbjtTaxRp * 10000) / total), 2, lang)}%`,
        amount: res.pbjtTaxRp,
        tone: 'option'
      },
      {
        label: t.rowAdminFee,
        meta: `${fmtScaledDec(Math.round((res.appliedAdminFeeRp * 10000) / total), 2, lang)}%`,
        amount: res.appliedAdminFeeRp,
        tone: 'option'
      },
      {
        label: t.rowMeterai,
        meta: res.stampDutyRp > 0 ? 'UU No. 10/2020' : t.rowMeteraiZeroMeta,
        amount: res.stampDutyRp,
        tone: res.stampDutyRp > 0 ? 'warn' : 'option'
      }
    ];

    for (const item of items) {
      const rowEl = document.createElement('div');
      rowEl.className = 'tier-row' + (item.amount > 0 ? ' is-used' : '');

      const left = document.createElement('div');
      left.className = 'tier-info';
      const lbl = document.createElement('span');
      lbl.className = 'tier-label';
      lbl.textContent = item.label;
      const meta = document.createElement('small');
      meta.className = 'tier-meta num';
      meta.dir = 'ltr';
      meta.textContent = item.meta;
      left.append(lbl, meta);

      const track = document.createElement('div');
      track.className = 'bar-track';
      const fill = document.createElement('span');
      fill.className = 'bar-fill ' + (item.tone === 'winner' ? 'is-winner' : (item.tone === 'warn' ? 'is-warn' : 'bar-option'));
      const pct = item.amount > 0 ? Math.min(100, Math.max(3, (item.amount / total) * 100)) : 0;
      fill.style.width = `${pct.toFixed(1)}%`;
      track.append(fill);

      const val = document.createElement('strong');
      val.className = 'bar-val num' + (item.tone === 'winner' && item.amount > 0 ? ' accent-text' : '');
      val.dir = 'ltr';
      val.textContent = fmtIdr(item.amount, lang);

      rowEl.append(left, track, val);
      container.append(rowEl);
    }
  }

  const workbench = CalculatorKit.mountCalculatorWorkbench({
    appId: 'id-pln-token',
    release: typeof RELEASE === 'string' ? RELEASE : '',
    messages,
    matchLanguage,
    detectLanguage,
    stateSchema,
    normalizeState: normalizeStateRuntime,
    parseHashState: () => parseScenarioHash(location.hash),
    isLawReviewDue,
    inputs: [
      {
        id: 'tokenNominalInput',
        field: 'tokenNominalRp',
        parse: raw => parseWholeIntStrict(raw, { min: 0, max: MAX_TOKEN_NOMINAL_RP }),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'tokenNominalDown',
        stepUpId: 'tokenNominalUp',
        stepDelta: 50000,
        stepMin: 0,
        stepMax: MAX_TOKEN_NOMINAL_RP
      },
      {
        id: 'targetKwhInput',
        field: 'targetKwhX100',
        parse: raw => parseCommaDecimalStrict(raw, { digits: 2, min: 0, max: MAX_TARGET_KWH_X100 }),
        formatDisplay: val => formatScaledInputComma(val, 2),
        formatFocus: val => formatScaledInputComma(val, 2),
        stepDownId: 'targetKwhDown',
        stepUpId: 'targetKwhUp',
        stepDelta: 1000,
        stepMin: 0,
        stepMax: MAX_TARGET_KWH_X100
      },
      {
        id: 'pbjtRateInput',
        field: 'pbjtBps',
        parse: raw => parseCommaDecimalStrict(raw, { digits: 2, min: 0, max: MAX_PBJT_BPS }),
        formatDisplay: val => formatScaledInputComma(val, 2),
        formatFocus: val => formatScaledInputComma(val, 2),
        stepDownId: 'pbjtRateDown',
        stepUpId: 'pbjtRateUp',
        stepDelta: 50,
        stepMin: 0,
        stepMax: MAX_PBJT_BPS
      },
      {
        id: 'adminFeeInput',
        field: 'adminFeeRp',
        parse: raw => parseWholeIntStrict(raw, { min: 0, max: MAX_ADMIN_FEE_RP }),
        formatDisplay: val => String(Math.round(Number(val) || 0)),
        formatFocus: val => String(Math.round(Number(val) || 0)),
        stepDownId: 'adminFeeDown',
        stepUpId: 'adminFeeUp',
        stepDelta: 500,
        stepMin: 0,
        stepMax: MAX_ADMIN_FEE_RP
      },
      {
        id: 'dailyKwhInput',
        field: 'dailyKwhX10',
        parse: raw => parseCommaDecimalStrict(raw, { digits: 1, min: MIN_DAILY_KWH_X10, max: MAX_DAILY_KWH_X10 }),
        formatDisplay: val => formatScaledInputComma(val, 1),
        formatFocus: val => formatScaledInputComma(val, 1),
        stepDownId: 'dailyKwhDown',
        stepUpId: 'dailyKwhUp',
        stepDelta: 10,
        stepMin: MIN_DAILY_KWH_X10,
        stepMax: MAX_DAILY_KWH_X10
      }
    ],
    segmented: [
      {
        selector: '[data-calc-mode]',
        datasetKey: 'calcMode',
        field: 'calcMode'
      }
    ],
    renderView({ state, drafts, hasDraftError, lang, t }) {
      const vaSel = el('vaClassSelect');
      if (vaSel && vaSel.value !== state.vaClass) {
        vaSel.value = state.vaClass;
      }

      const isForward = state.calcMode === 'forward';
      const fwdGroup = el('forwardNominalGroup');
      const revGroup = el('reverseKwhGroup');
      if (fwdGroup) fwdGroup.hidden = !isForward;
      if (revGroup) revGroup.hidden = isForward;

      const heroLbl = el('heroLabel');
      if (heroLbl) {
        heroLbl.textContent = isForward ? t.heroLabelForward : t.heroLabelReverse;
      }

      // Ignore stale drafts belonging to the hidden inactive mode field (P2-01).
      const inactiveFieldKey = isForward ? 'targetKwhX100' : 'tokenNominalRp';
      const activeDraftKeys = Object.keys(drafts).filter(k => k !== inactiveFieldKey);
      for (const [val, btnId] of DENOM_BTN_MAP) {
        const btn = el(btnId);
        if (btn) btn.setAttribute('aria-pressed', String(!activeDraftKeys.includes('tokenNominalRp') && state.tokenNominalRp === val));
      }
      for (const [val, btnId] of REV_KWH_BTN_MAP) {
        const btn = el(btnId);
        if (btn) btn.setAttribute('aria-pressed', String(!activeDraftKeys.includes('targetKwhX100') && state.targetKwhX100 === val));
      }
      for (const [val, btnId] of PBJT_BTN_MAP) {
        const btn = el(btnId);
        if (btn) btn.setAttribute('aria-pressed', String(!activeDraftKeys.includes('pbjtBps') && state.pbjtBps === val));
      }

      const previousInvalid = document.querySelector('input[aria-invalid]');
      if (previousInvalid) {
        previousInvalid.removeAttribute('aria-invalid');
        previousInvalid.removeAttribute('aria-describedby');
      }
      const existingErr = el('fieldError');

      const res = evaluateRuntimeWithDrafts(state, drafts);
      const lawBannerEl = el('lawReview');
      if (lawBannerEl) {
        lawBannerEl.hidden = !(
          isLawReviewDue() ||
          Boolean(res?.dateCtx?.staleRuleFallback) ||
          Boolean(res?.dateCtx?.reviewDue)
        );
      }

      const pill = el('statusPill');
      const banner = el('insightBanner');
      const breakdownList = el('receiptBreakdownList');

      if (!res.ok || activeDraftKeys.length > 0) {
        const badInput = res.errorDomId ? el(res.errorDomId) : null;
        const minAttr = badInput?.dataset.min || '0';
        const maxAttr = badInput?.dataset.max || '';
        const isDecimalField = badInput?.getAttribute('inputmode') === 'decimal';
        const errMsg = res.status === 'notApplicable'
          ? t.dateNotApplicableHint
          : (isDecimalField ? t.invalidDecFmt : t.invalidIntFmt)
              .replaceAll('{min}', minAttr)
              .replaceAll('{max}', maxAttr);

        if (badInput && !badInput.closest('[hidden]')) {
          const errorNode = existingErr || document.createElement('small');
          errorNode.id = 'fieldError';
          errorNode.className = 'field-error';
          errorNode.setAttribute('role', 'alert');
          errorNode.textContent = errMsg;
          badInput.closest('.field').append(errorNode);
          badInput.setAttribute('aria-invalid', 'true');
          badInput.setAttribute('aria-describedby', errorNode.id);
        } else if (existingErr) {
          existingErr.remove();
        }

        // Retract all derived outputs + traceRuleVal + receipt rows cleanly (R266).
        for (const id of DERIVED_OUTPUT_IDS) {
          const node = el(id);
          if (node) node.textContent = '—';
        }
        if (breakdownList) breakdownList.textContent = '';

        pill.dataset.status = 'warn';
        pill.textContent = t.statusPaused;
        banner.dataset.tone = 'warn';
        banner.textContent = errMsg;
        return { actionsAllowed: false, snapshot: null };
      }

      if (existingErr) existingErr.remove();

      const traceNode = el('traceRuleVal');
      if (traceNode && res.snapshot) {
        traceNode.textContent = `${res.snapshot.ruleSetId} · ${res.snapshot.evaluationDate}`;
      }

      const vaShort = t[`vaShort_${res.vaClass}`] || res.vaClass;
      const pbjtStr = fmtScaledDec(res.pbjtBps, 2, lang);
      const kwhStr = fmtScaledDec(res.kwhReceivedX100, 2, lang);
      const daysStr = fmtScaledDec(res.estimatedDaysX10, 1, lang);
      const dailyStr = fmtScaledDec(res.dailyKwhX10, 1, lang);

      pill.dataset.status = res.stampDutyRp > 0 ? 'warn' : 'ok';
      pill.textContent = t.statusPillFmt
        .replaceAll('{vaShort}', vaShort)
        .replaceAll('{pbjt}', pbjtStr);

      el('primaryHeroOut').textContent = isForward
        ? `${kwhStr} kWh`
        : fmtIdr(res.effectiveNominalRp, lang);

      const meteraiPart = res.stampDutyRp > 0
        ? t.meteraiPartFmt.replaceAll('{meterai}', fmtIdr(res.stampDutyRp, lang))
        : '';
      const subTpl = isForward ? t.subMetricForwardFmt : t.subMetricReverseFmt;
      el('subMetricOut').textContent = subTpl
        .replaceAll('{total}', fmtIdr(res.totalPaidRp, lang))
        .replaceAll('{nominal}', fmtIdr(res.effectiveNominalRp, lang))
        .replaceAll('{admin}', fmtIdr(res.appliedAdminFeeRp, lang))
        .replaceAll('{meteraiPart}', meteraiPart)
        .replaceAll('{net}', fmtIdr(res.netElectricityValueRp, lang))
        .replaceAll('{pbjt}', fmtIdr(res.pbjtTaxRp, lang))
        .replaceAll('{kwh}', kwhStr);

      renderReceiptRows(breakdownList, res, lang, t);

      el('nominalSummaryOut').textContent = fmtIdr(res.effectiveNominalRp, lang);
      el('tdlRateOut').textContent = `${fmtIdrSen(res.tariffSen, lang)}/kWh`;
      el('totalPaidOut').textContent = fmtIdr(res.totalPaidRp, lang);

      el('effectiveRateOut').textContent = `${fmtIdrSen(res.effectiveRateSen, lang)}/kWh`;
      el('effectiveRateSub').textContent = t.kpiEffRateSubFmt
        .replaceAll('{nomRate}', fmtIdrSen(res.nominalRateSen, lang));

      el('estDaysOut').textContent = t.kpiDaysFmt.replaceAll('{days}', daysStr);
      el('estDaysSub').textContent = t.kpiDaysSubFmt.replaceAll('{daily}', dailyStr);

      el('netShareOut').textContent = `${fmtScaledDec(res.netShareBps, 2, lang)}%`;
      el('netShareSub').textContent = t.kpiNetShareSubFmt
        .replaceAll('{overhead}', fmtIdr(res.totalOverheadRp, lang))
        .replaceAll('{pct}', fmtScaledDec(res.overheadBps, 2, lang));

      if (res.recommendedDenomRp === 0) {
        el('denomHintOut').textContent = t.kpiDenomNone;
        el('denomHintSub').textContent = t.kpiDenomSubForwardOk;
      } else if (res.recommendedDenomRp === null) {
        el('denomHintOut').textContent = t.kpiDenomExceeds;
        el('denomHintSub').textContent = t.kpiDenomSubExceeds;
      } else {
        const denomText = fmtIdr(res.recommendedDenomRp, lang);
        el('denomHintOut').textContent = denomText;
        if (!isForward) {
          el('denomHintSub').textContent = t.kpiDenomSubReverseFmt.replaceAll('{denom}', denomText);
        } else {
          el('denomHintSub').textContent = res.stampDutyRp > 0
            ? t.kpiDenomSubForwardMeterai
            : t.kpiDenomSubForwardOk;
        }
      }

      if (res.effectiveNominalRp === 0) {
        banner.dataset.tone = 'info';
        banner.textContent = t.insightZero;
      } else if (isForward) {
        banner.dataset.tone = res.stampDutyRp > 0 ? 'warn' : 'ok';
        const divisorStr = fmtScaledDec(10000 + res.pbjtBps, 4, lang);
        banner.textContent = t.insightForwardFmt
          .replaceAll('{nominal}', fmtIdr(res.effectiveNominalRp, lang))
          .replaceAll('{pbjt}', pbjtStr)
          .replaceAll('{net}', fmtIdr(res.netElectricityValueRp, lang))
          .replaceAll('{divisor}', divisorStr)
          .replaceAll('{kwh}', kwhStr)
          .replaceAll('{admin}', fmtIdr(res.appliedAdminFeeRp, lang))
          + (res.stampDutyRp > 0 ? t.insightMeteraiNote : '');
      } else {
        banner.dataset.tone = (res.stampDutyRp > 0 || res.recommendedDenomRp === null) ? 'warn' : 'ok';
        const denomInsightStr = res.recommendedDenomRp === null
          ? t.kpiDenomSubExceeds
          : fmtIdr(res.recommendedDenomRp, lang);
        banner.textContent = t.insightReverseFmt
          .replaceAll('{kwh}', kwhStr)
          .replaceAll('{vaShort}', vaShort)
          .replaceAll('{pbjt}', pbjtStr)
          .replaceAll('{nominal}', fmtIdr(res.effectiveNominalRp, lang))
          .replaceAll('{net}', fmtIdr(res.netElectricityValueRp, lang))
          .replaceAll('{pbjtAmt}', fmtIdr(res.pbjtTaxRp, lang))
          .replaceAll('{denom}', denomInsightStr)
          + (res.stampDutyRp > 0 ? t.insightMeteraiNote : '');
      }

      return res;
    },
    buildSharePayload({ evalResult: res, state, lang, t, includePrivateScenario, isShareAction }) {
      const isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol);
      const baseUrl = isHttp ? location.origin + location.pathname : '';

      // Default-deny Share privacy (privacy.share: "none")
      if (isShareAction && !includePrivateScenario) {
        const pubText = t.sharePublicText;
        const copyText = baseUrl ? `${pubText}\n${baseUrl}` : pubText;
        return {
          title: document.title,
          text: pubText,
          url: baseUrl || undefined,
          copyText
        };
      }

      const modeLabel = state.calcMode === 'forward' ? t.modeForwardBtn : t.modeReverseBtn;
      const vaLabel = t[`va_${state.vaClass}`] || state.vaClass;
      const text = t.summaryTemplate
        .replaceAll('{mode}', modeLabel)
        .replaceAll('{va}', vaLabel)
        .replaceAll('{nominal}', fmtIdr(res.effectiveNominalRp, lang))
        .replaceAll('{pbjt}', fmtScaledDec(res.pbjtBps, 2, lang))
        .replaceAll('{pbjtAmt}', fmtIdr(res.pbjtTaxRp, lang))
        .replaceAll('{net}', fmtIdr(res.netElectricityValueRp, lang))
        .replaceAll('{kwh}', fmtScaledDec(res.kwhReceivedX100, 2, lang))
        .replaceAll('{admin}', fmtIdr(res.appliedAdminFeeRp, lang))
        .replaceAll('{meterai}', fmtIdr(res.stampDutyRp, lang))
        .replaceAll('{total}', fmtIdr(res.totalPaidRp, lang))
        .replaceAll('{effRate}', fmtIdrSen(res.effectiveRateSen, lang))
        .replaceAll('{days}', fmtScaledDec(res.estimatedDaysX10, 1, lang))
        .replaceAll('{daily}', fmtScaledDec(res.dailyKwhX10, 1, lang));

      const shareUrl = isHttp && includePrivateScenario ? baseUrl + encodeScenarioHash(state) : '';
      const bodyWithDisclaimer = `${text}\n${t.disclaimerShort}`;
      const copyText = shareUrl ? `${bodyWithDisclaimer}\n${shareUrl}` : bodyWithDisclaimer;
      return {
        title: document.title,
        text: bodyWithDisclaimer,
        url: shareUrl,
        copyText,
        copiedMessage: shareUrl ? t.copiedSuccess : t.copied
      };
    },
    buildCsvRows({ evalResult: res, state, t }) {
      const modeLabel = state.calcMode === 'forward' ? t.modeForwardBtn : t.modeReverseBtn;
      const vaLabel = t[`va_${state.vaClass}`] || state.vaClass;
      return [
        [{ kind: 'text', value: t.csvColItem }, { kind: 'text', value: t.csvColValue }, { kind: 'text', value: t.csvColUnit }],
        [{ kind: 'text', value: t.csvRowMode }, { kind: 'text', value: modeLabel }, { kind: 'text', value: t.csvUnitRule }],
        [{ kind: 'text', value: t.csvRowVa }, { kind: 'text', value: vaLabel }, { kind: 'text', value: t.csvUnitRule }],
        [{ kind: 'text', value: t.csvRowTdl }, { kind: 'validated-number', minor: BigInt(res.tariffSen), digits: 2 }, { kind: 'text', value: t.csvUnitIdrKwh }],
        [{ kind: 'text', value: t.csvRowNominal }, { kind: 'validated-number', minor: BigInt(res.effectiveNominalRp), digits: 0 }, { kind: 'text', value: t.csvUnitIdr }],
        [{ kind: 'text', value: t.csvRowPbjtRate }, { kind: 'validated-number', minor: BigInt(res.pbjtBps), digits: 2 }, { kind: 'text', value: t.csvUnitPct }],
        [{ kind: 'text', value: t.csvRowNetValue }, { kind: 'validated-number', minor: BigInt(res.netElectricityValueRp), digits: 0 }, { kind: 'text', value: t.csvUnitIdr }],
        [{ kind: 'text', value: t.csvRowPbjtAmt }, { kind: 'validated-number', minor: BigInt(res.pbjtTaxRp), digits: 0 }, { kind: 'text', value: t.csvUnitIdr }],
        [{ kind: 'text', value: t.csvRowAdmin }, { kind: 'validated-number', minor: BigInt(res.appliedAdminFeeRp), digits: 0 }, { kind: 'text', value: t.csvUnitIdr }],
        [{ kind: 'text', value: t.csvRowMeterai }, { kind: 'validated-number', minor: BigInt(res.stampDutyRp), digits: 0 }, { kind: 'text', value: t.csvUnitIdr }],
        [{ kind: 'text', value: t.csvRowTotalPaid }, { kind: 'validated-number', minor: BigInt(res.totalPaidRp), digits: 0 }, { kind: 'text', value: t.csvUnitIdr }],
        [{ kind: 'text', value: t.csvRowKwh }, { kind: 'validated-number', minor: BigInt(res.kwhReceivedX100), digits: 2 }, { kind: 'text', value: t.csvUnitKwh }],
        [{ kind: 'text', value: t.csvRowEffRate }, { kind: 'validated-number', minor: BigInt(res.effectiveRateSen), digits: 2 }, { kind: 'text', value: t.csvUnitIdrKwh }],
        [{ kind: 'text', value: t.csvRowDays }, { kind: 'validated-number', minor: BigInt(res.estimatedDaysX10), digits: 1 }, { kind: 'text', value: t.csvUnitDays }]
      ];
    }
  });

  // Wire VA class select dropdown
  const vaSelect = el('vaClassSelect');
  if (vaSelect) {
    vaSelect.onchange = () => {
      if (VA_CLASSES.includes(vaSelect.value)) {
        workbench.applyMutation({
          patch: { vaClass: vaSelect.value },
          mergeKey: 'va-select'
        });
      }
    };
  }

  // Wire quick token denomination chips (Forward mode)
  for (const [val, btnId] of DENOM_BTN_MAP) {
    const btn = el(btnId);
    if (!btn) continue;
    btn.onclick = () => {
      workbench.applyMutation({
        patch: { calcMode: 'forward', tokenNominalRp: val },
        clearFieldDrafts: ['tokenNominalRp'],
        mergeKey: `denom-${val}`
      });
    };
  }

  // Wire quick target kWh chips (Reverse mode)
  for (const [val, btnId] of REV_KWH_BTN_MAP) {
    const btn = el(btnId);
    if (!btn) continue;
    btn.onclick = () => {
      workbench.applyMutation({
        patch: { calcMode: 'reverse', targetKwhX100: val },
        clearFieldDrafts: ['targetKwhX100'],
        mergeKey: `rev-kwh-${val}`
      });
    };
  }

  // Wire regional PBJT-TL chips
  for (const [val, btnId] of PBJT_BTN_MAP) {
    const btn = el(btnId);
    if (!btn) continue;
    btn.onclick = () => {
      workbench.applyMutation({
        patch: { pbjtBps: val },
        clearFieldDrafts: ['pbjtBps'],
        mergeKey: `pbjt-${val}`
      });
    };
  }

  globalThis.webAppCanReload = () => Object.keys(workbench.getDrafts()).length === 0;
}

if (isNodeCjs) {
  module.exports = plnCalcMod;
}
})();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  function getFields() {
    var form = document.querySelector('main form') || document.querySelector('form') || document.querySelector('main') || document.body;
    if (!form) return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = v.closest('.kpi, .kpi-card, .metric, div');
      var lblEl = card ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1) {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = /^https?:$/.test(location.protocol);
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = document.documentElement.lang || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn) return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      btn.disabled = !!copyBtn.disabled;
      new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
        .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (navigator.share) {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      area.focus();
      area.select();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(initShareResult, 0); });
  else setTimeout(initShareResult, 0);
})();
