import { useCallback, useEffect, useMemo, useState } from 'react';
import { AD_QC_8_GATES, PIPELINE_12_STAGES } from '../data/adsLegendaryPipelineData';

export const ADS_LEGENDARY_STUDIO_KEY = 'sc_ads_legendary_studio_v1';

export interface SavedFactoryCreative {
  id: string;
  title: string;
  market: 'Egypt' | 'Gulf' | 'Both';
  hookLine: string;
  fullScript: string;
  createdAt: string;
}

export interface AdsLegendaryStudioState {
  campaignName: string;
  stageChecks: Record<number, boolean[]>;
  qcItemChecks: Record<number, boolean[]>;
  qcDraftCopy: string;
  savedCreatives: SavedFactoryCreative[];
}

function createInitialStageChecks(): Record<number, boolean[]> {
  const map: Record<number, boolean[]> = {};
  for (const st of PIPELINE_12_STAGES) {
    map[st.stage] = st.exitGateCriteriaAr.map(() => false);
  }
  return map;
}

function createInitialQcChecks(): Record<number, boolean[]> {
  const map: Record<number, boolean[]> = {};
  for (const gate of AD_QC_8_GATES) {
    map[gate.gateNum] = gate.checklistItemsAr.map(() => false);
  }
  return map;
}

function createDefaultState(): AdsLegendaryStudioState {
  return {
    campaignName: '',
    stageChecks: createInitialStageChecks(),
    qcItemChecks: createInitialQcChecks(),
    qcDraftCopy: '',
    savedCreatives: [],
  };
}

function loadStudioState(): AdsLegendaryStudioState {
  const fallback = createDefaultState();
  try {
    const raw = window.localStorage.getItem(ADS_LEGENDARY_STUDIO_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AdsLegendaryStudioState>;

    const mergedStageChecks = { ...fallback.stageChecks };
    if (parsed.stageChecks && typeof parsed.stageChecks === 'object') {
      for (const st of PIPELINE_12_STAGES) {
        const arr = parsed.stageChecks[st.stage];
        if (Array.isArray(arr) && arr.length === st.exitGateCriteriaAr.length) {
          mergedStageChecks[st.stage] = arr.map(Boolean);
        }
      }
    }

    const mergedQcChecks = { ...fallback.qcItemChecks };
    if (parsed.qcItemChecks && typeof parsed.qcItemChecks === 'object') {
      for (const gate of AD_QC_8_GATES) {
        const arr = parsed.qcItemChecks[gate.gateNum];
        if (Array.isArray(arr) && arr.length === gate.checklistItemsAr.length) {
          mergedQcChecks[gate.gateNum] = arr.map(Boolean);
        }
      }
    }

    return {
      campaignName: typeof parsed.campaignName === 'string' ? parsed.campaignName : '',
      stageChecks: mergedStageChecks,
      qcItemChecks: mergedQcChecks,
      qcDraftCopy: typeof parsed.qcDraftCopy === 'string' ? parsed.qcDraftCopy : '',
      savedCreatives: Array.isArray(parsed.savedCreatives) ? parsed.savedCreatives.slice(0, 15) : [],
    };
  } catch {
    return fallback;
  }
}

export function useAdsLegendaryStudio(
  onAwardPoints?: (
    delta: number,
    actionKey: string,
    reasonEn: string,
    reasonAr: string,
    allowRepeat?: boolean
  ) => void
) {
  const [state, setState] = useState<AdsLegendaryStudioState>(loadStudioState);

  useEffect(() => {
    try {
      window.localStorage.setItem(ADS_LEGENDARY_STUDIO_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing errors cleanly
    }
  }, [state]);

  const setCampaignName = useCallback((campaignName: string) => {
    setState((prev) => ({ ...prev, campaignName }));
  }, []);

  const setQcDraftCopy = useCallback((qcDraftCopy: string) => {
    setState((prev) => ({ ...prev, qcDraftCopy }));
  }, []);

  const toggleStageCriterion = useCallback(
    (stageNum: number, idx: number) => {
      const currentArr = state.stageChecks[stageNum] || [];
      const wasDone = currentArr.length > 0 && currentArr.every(Boolean);
      const predictedArr = currentArr.map((val, i) => (i === idx ? !val : val));
      const willBeDone = predictedArr.length > 0 && predictedArr.every(Boolean);

      setState((prev) => {
        const cur = prev.stageChecks[stageNum] || [];
        const updated = cur.map((val, i) => (i === idx ? !val : val));
        return {
          ...prev,
          stageChecks: {
            ...prev.stageChecks,
            [stageNum]: updated,
          },
        };
      });

      if (!wasDone && willBeDone && onAwardPoints) {
        onAwardPoints(
          15,
          `al-stage-done-${stageNum}`,
          `Cleared Ads Pipeline Stage ${stageNum}`,
          `إتمام شروط خروج المرحلة ${stageNum} من خط الإعلانات`
        );
      }
    },
    [state.stageChecks, onAwardPoints]
  );

  const resetPipeline = useCallback(() => {
    setState((prev) => ({
      ...prev,
      stageChecks: createInitialStageChecks(),
    }));
  }, []);

  const toggleQcItem = useCallback(
    (gateNum: number, idx: number) => {
      const nextChecks: Record<number, boolean[]> = { ...state.qcItemChecks };
      const curArr = nextChecks[gateNum] || [];
      nextChecks[gateNum] = curArr.map((v, i) => (i === idx ? !v : v));

      const wasAllPassed = AD_QC_8_GATES.every((g) =>
        (state.qcItemChecks[g.gateNum] || []).every(Boolean)
      );
      const willAllPass = AD_QC_8_GATES.every((g) =>
        (nextChecks[g.gateNum] || []).every(Boolean)
      );

      setState((prev) => {
        const cur = prev.qcItemChecks[gateNum] || [];
        const updated = cur.map((v, i) => (i === idx ? !v : v));
        return {
          ...prev,
          qcItemChecks: {
            ...prev.qcItemChecks,
            [gateNum]: updated,
          },
        };
      });

      if (!wasAllPassed && willAllPass && onAwardPoints) {
        onAwardPoints(
          35,
          'al-qc-8-of-8-passed',
          'Cleared 8/8 Pre-Spend Ads QC Gates',
          'اجتياز جميع بوابات الجودة الثمانية 8/8 قبل الصرف',
          true
        );
      }
    },
    [state.qcItemChecks, onAwardPoints]
  );

  const setWholeQcGate = useCallback(
    (gateNum: number, passed: boolean) => {
      const nextChecks: Record<number, boolean[]> = { ...state.qcItemChecks };
      const curLen = (nextChecks[gateNum] || []).length;
      nextChecks[gateNum] = Array.from({ length: curLen }, () => passed);

      const wasAllPassed = AD_QC_8_GATES.every((g) =>
        (state.qcItemChecks[g.gateNum] || []).every(Boolean)
      );
      const willAllPass = AD_QC_8_GATES.every((g) =>
        (nextChecks[g.gateNum] || []).every(Boolean)
      );

      setState((prev) => {
        const len = (prev.qcItemChecks[gateNum] || []).length;
        return {
          ...prev,
          qcItemChecks: {
            ...prev.qcItemChecks,
            [gateNum]: Array.from({ length: len }, () => passed),
          },
        };
      });

      if (!wasAllPassed && willAllPass && onAwardPoints) {
        onAwardPoints(
          35,
          'al-qc-8-of-8-passed',
          'Cleared 8/8 Pre-Spend Ads QC Gates',
          'اجتياز جميع بوابات الجودة الثمانية 8/8 قبل الصرف',
          true
        );
      }
    },
    [state.qcItemChecks, onAwardPoints]
  );

  const resetQcAudit = useCallback(() => {
    setState((prev) => ({
      ...prev,
      qcItemChecks: createInitialQcChecks(),
    }));
  }, []);

  const saveFactoryCreative = useCallback(
    (creative: Omit<SavedFactoryCreative, 'id' | 'createdAt'>) => {
      const newItem: SavedFactoryCreative = {
        ...creative,
        id: `cr-${Date.now()}`,
        createdAt: new Date().toLocaleDateString('en-CA'),
      };
      setState((prev) => ({
        ...prev,
        savedCreatives: [newItem, ...prev.savedCreatives].slice(0, 15),
      }));
      if (onAwardPoints) {
        onAwardPoints(
          12,
          `al-factory-save-${Date.now()}`,
          'Saved Custom Fast-Cash Ad Creative',
          'حفظ إعلان كاش سريع من مصنع الإعلانات',
          true
        );
      }
    },
    [onAwardPoints]
  );

  const deleteSavedCreative = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savedCreatives: prev.savedCreatives.filter((c) => c.id !== id),
    }));
  }, []);

  // Derived metrics
  const pipelineMetrics = useMemo(() => {
    let completedStages = 0;
    let checkedCriteria = 0;
    let totalCriteria = 0;
    for (const st of PIPELINE_12_STAGES) {
      const arr = state.stageChecks[st.stage] || [];
      totalCriteria += arr.length;
      const doneCount = arr.filter(Boolean).length;
      checkedCriteria += doneCount;
      if (arr.length > 0 && doneCount === arr.length) {
        completedStages += 1;
      }
    }
    const pct = totalCriteria > 0 ? Math.round((checkedCriteria / totalCriteria) * 100) : 0;
    return {
      completedStages,
      totalStages: PIPELINE_12_STAGES.length,
      checkedCriteria,
      totalCriteria,
      pct,
    };
  }, [state.stageChecks]);

  const qcMetrics = useMemo(() => {
    const gateStatus: Record<number, { passed: boolean; done: number; total: number }> = {};
    let gatesPassed = 0;
    let itemsPassed = 0;
    let itemsTotal = 0;

    for (const gate of AD_QC_8_GATES) {
      const arr = state.qcItemChecks[gate.gateNum] || [];
      const done = arr.filter(Boolean).length;
      const total = arr.length;
      const passed = total > 0 && done === total;
      gateStatus[gate.gateNum] = { passed, done, total };
      if (passed) gatesPassed += 1;
      itemsPassed += done;
      itemsTotal += total;
    }

    return {
      gateStatus,
      gatesPassed,
      totalGates: AD_QC_8_GATES.length,
      itemsPassed,
      itemsTotal,
      readyToSpend: gatesPassed === AD_QC_8_GATES.length,
    };
  }, [state.qcItemChecks]);

  return {
    state,
    pipelineMetrics,
    qcMetrics,
    setCampaignName,
    setQcDraftCopy,
    toggleStageCriterion,
    resetPipeline,
    toggleQcItem,
    setWholeQcGate,
    resetQcAudit,
    saveFactoryCreative,
    deleteSavedCreative,
  };
}
