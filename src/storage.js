// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'typescript-test-game-theme',
  language: 'typescript-test-game-language',
  questionMode: 'typescript-test-game-question-mode',
  questionTopics: 'typescript-test-game-question-topics',
  gameMode: 'typescript-test-game-game-mode',
  timer: 'typescript-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
