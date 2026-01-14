import { AppState, Theme, Language, AngleUnit, HistoryItem } from '../types';

const STORAGE_KEY = 'mada_calc_data_v1';

const INITIAL_STATE: AppState = {
  theme: Theme.DARK,
  language: Language.FR,
  angleUnit: AngleUnit.DEG,
  history: [],
  memory: 0,
};

export const saveState = (state: AppState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to save state", e);
  }
};

export const loadState = (): AppState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...INITIAL_STATE, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error("Failed to load state", e);
  }
  return INITIAL_STATE;
};