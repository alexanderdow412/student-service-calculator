import { LevelData, ProjectedData, SummaryTotals, PercentageData, ABE_LEVELS, ESL_LEVELS } from './types';

/**
 * Calculates projected values for a single level based on percentage change
 */
export function calculateProjectedLevel(level: LevelData): ProjectedData {
  const baseServed = level.served;

  if (baseServed === 0) {
    return {
      served: 0,
      employment: 0,
      hse: 0,
      postSecondary: 0,
      levelGain: 0,
      anyOutcome: 0,
    };
  }

  // Calculate projected served based on percentage change
  // percentChange of 10 means +10%, -20 means -20%
  const multiplier = 1 + (level.percentChange / 100);
  const projectedServed = Math.round(baseServed * multiplier);

  // Calculate rates
  const employmentRate = level.employment / baseServed;
  const hseRate = level.hse / baseServed;
  const postSecondaryRate = level.postSecondary / baseServed;
  const levelGainRate = level.levelGain / baseServed;
  const anyOutcomeRate = level.anyOutcome / baseServed;

  // Apply rates to projected served
  return {
    served: projectedServed,
    employment: Math.round(employmentRate * projectedServed),
    hse: Math.round(hseRate * projectedServed),
    postSecondary: Math.round(postSecondaryRate * projectedServed),
    levelGain: Math.round(levelGainRate * projectedServed),
    anyOutcome: Math.round(anyOutcomeRate * projectedServed),
  };
}

/**
 * Calculates subtotals for ABE levels
 */
export function calculateABETotal(levels: LevelData[]): { baseline: LevelData; projected: ProjectedData } {
  const abeLevels = levels.filter(l => ABE_LEVELS.includes(l.level as any));

  const baseline: LevelData = {
    level: 'Total ABE',
    served: 0,
    employment: 0,
    hse: 0,
    postSecondary: 0,
    levelGain: 0,
    anyOutcome: 0,
    percentChange: 0,
  };

  const projected: ProjectedData = {
    served: 0,
    employment: 0,
    hse: 0,
    postSecondary: 0,
    levelGain: 0,
    anyOutcome: 0,
  };

  abeLevels.forEach(level => {
    baseline.served += level.served;
    baseline.employment += level.employment;
    baseline.hse += level.hse;
    baseline.postSecondary += level.postSecondary;
    baseline.levelGain += level.levelGain;
    baseline.anyOutcome += level.anyOutcome;

    const proj = calculateProjectedLevel(level);
    projected.served += proj.served;
    projected.employment += proj.employment;
    projected.hse += proj.hse;
    projected.postSecondary += proj.postSecondary;
    projected.levelGain += proj.levelGain;
    projected.anyOutcome += proj.anyOutcome;
  });

  return { baseline, projected };
}

/**
 * Calculates subtotals for ESL levels
 */
export function calculateESLTotal(levels: LevelData[]): { baseline: LevelData; projected: ProjectedData } {
  const eslLevels = levels.filter(l => ESL_LEVELS.includes(l.level as any));

  const baseline: LevelData = {
    level: 'Total ESL',
    served: 0,
    employment: 0,
    hse: 0,
    postSecondary: 0,
    levelGain: 0,
    anyOutcome: 0,
    percentChange: 0,
  };

  const projected: ProjectedData = {
    served: 0,
    employment: 0,
    hse: 0,
    postSecondary: 0,
    levelGain: 0,
    anyOutcome: 0,
  };

  eslLevels.forEach(level => {
    baseline.served += level.served;
    baseline.employment += level.employment;
    baseline.hse += level.hse;
    baseline.postSecondary += level.postSecondary;
    baseline.levelGain += level.levelGain;
    baseline.anyOutcome += level.anyOutcome;

    const proj = calculateProjectedLevel(level);
    projected.served += proj.served;
    projected.employment += proj.employment;
    projected.hse += proj.hse;
    projected.postSecondary += proj.postSecondary;
    projected.levelGain += proj.levelGain;
    projected.anyOutcome += proj.anyOutcome;
  });

  return { baseline, projected };
}

/**
 * Calculates overall totals and percentages
 */
export function calculateOverallTotals(levels: LevelData[]): SummaryTotals {
  const baseline = {
    served: 0,
    employment: 0,
    hse: 0,
    postSecondary: 0,
    levelGain: 0,
    anyOutcome: 0,
  };

  const projected = {
    served: 0,
    employment: 0,
    hse: 0,
    postSecondary: 0,
    levelGain: 0,
    anyOutcome: 0,
  };

  levels.forEach(level => {
    baseline.served += level.served;
    baseline.employment += level.employment;
    baseline.hse += level.hse;
    baseline.postSecondary += level.postSecondary;
    baseline.levelGain += level.levelGain;
    baseline.anyOutcome += level.anyOutcome;

    const proj = calculateProjectedLevel(level);
    projected.served += proj.served;
    projected.employment += proj.employment;
    projected.hse += proj.hse;
    projected.postSecondary += proj.postSecondary;
    projected.levelGain += proj.levelGain;
    projected.anyOutcome += proj.anyOutcome;
  });

  const baselinePercentages: PercentageData = {
    employment: baseline.served > 0 ? (baseline.employment / baseline.served) * 100 : 0,
    hse: baseline.served > 0 ? (baseline.hse / baseline.served) * 100 : 0,
    postSecondary: baseline.served > 0 ? (baseline.postSecondary / baseline.served) * 100 : 0,
    levelGain: baseline.served > 0 ? (baseline.levelGain / baseline.served) * 100 : 0,
    anyOutcome: baseline.served > 0 ? (baseline.anyOutcome / baseline.served) * 100 : 0,
  };

  const projectedPercentages: PercentageData = {
    employment: projected.served > 0 ? (projected.employment / projected.served) * 100 : 0,
    hse: projected.served > 0 ? (projected.hse / projected.served) * 100 : 0,
    postSecondary: projected.served > 0 ? (projected.postSecondary / projected.served) * 100 : 0,
    levelGain: projected.served > 0 ? (projected.levelGain / projected.served) * 100 : 0,
    anyOutcome: projected.served > 0 ? (projected.anyOutcome / projected.served) * 100 : 0,
  };

  return {
    baseline,
    projected,
    baselinePercentages,
    projectedPercentages,
  };
}

/**
 * Formats a percentage for display
 */
export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}
