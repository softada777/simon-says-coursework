import { saveGameResult, getGameResults, clearGameResults } from './storage';

describe('storage.ts', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('должен сохранять результат в localStorage', () => {
    saveGameResult(5);
    const results = getGameResults();
    expect(results).toHaveLength(1);
    expect(results[0].score).toBe(5);
    expect(results[0].date).toBeDefined();
  });

  it('должен возвращать пустой массив, если хранилище пустое', () => {
    expect(getGameResults()).toEqual([]);
  });

  it('должен очищать историю', () => {
    saveGameResult(3);
    clearGameResults();
    expect(getGameResults()).toEqual([]);
  });
});