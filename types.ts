export enum Theme {
  DARK = 'dark',
  LIGHT = 'light',
}

export enum Language {
  FR = 'fr',
  MG = 'mg',
}

export enum AngleUnit {
  DEG = 'deg',
  RAD = 'rad',
}

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export interface AppState {
  theme: Theme;
  language: Language;
  angleUnit: AngleUnit;
  history: HistoryItem[];
  memory: number;
}

export interface CalculatorState {
  input: string;
  result: string;
  error: string | null;
  isEvaluated: boolean;
}