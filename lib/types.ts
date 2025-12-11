// Core data types for the Student Service Calculator

export interface LevelData {
  level: string;
  served: number;
  employment: number;
  hse: number;
  postSecondary: number;
  levelGain: number;
  anyOutcome: number;
  // Projection state
  percentChange: number; // e.g., 10 for +10%, -20 for -20%
}

export interface ProjectedData {
  served: number;
  employment: number;
  hse: number;
  postSecondary: number;
  levelGain: number;
  anyOutcome: number;
}

export interface PercentageData {
  employment: number;
  hse: number;
  postSecondary: number;
  levelGain: number;
  anyOutcome: number;
}

export interface SummaryTotals {
  baseline: {
    served: number;
    employment: number;
    hse: number;
    postSecondary: number;
    levelGain: number;
    anyOutcome: number;
  };
  projected: {
    served: number;
    employment: number;
    hse: number;
    postSecondary: number;
    levelGain: number;
    anyOutcome: number;
  };
  baselinePercentages: PercentageData;
  projectedPercentages: PercentageData;
}

// Type for validation errors
export interface ValidationError {
  type: 'header' | 'data' | 'extra_columns';
  message: string;
  row?: number;
  column?: string;
}

// Raw CSV row from Papa Parse
export interface CSVRow {
  Level: string;
  Served: string;
  '# Employment': string;
  '# HSE': string;
  '#Post_Secondary': string;
  '#Level_Gain': string;
  Any_Outcome: string;
}

// Expected CSV headers
export const EXPECTED_HEADERS = [
  'Level',
  'Served',
  '# Employment',
  '# HSE',
  '#Post_Secondary',
  '#Level_Gain',
  'Any_Outcome',
] as const;

// Level names
export const ABE_LEVELS = ['ABE-1', 'ABE-2', 'ABE-3', 'ABE-4', 'ABE-5', 'ABE-6'] as const;
export const ESL_LEVELS = ['ESL-1', 'ESL-2', 'ESL-3', 'ESL-4', 'ESL-5', 'ESL-6'] as const;
export const SUBTOTAL_ROWS = ['Total ABE', 'Total ESL', 'OVERALL'] as const;
