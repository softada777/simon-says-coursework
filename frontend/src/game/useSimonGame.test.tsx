import { renderHook, act } from '@testing-library/react';
import { useSimonGame } from './useSimonGame';

jest.mock('./timing', () => ({
  playSound: jest.fn(),
  calculateShowDuration: jest.fn().mockReturnValue(300),
}));

describe('useSimonGame', () => {
  it('должен инициализироваться в состоянии idle', () => {
    const { result } = renderHook(() => useSimonGame('easy'));
    expect(result.current.gameStatus).toBe('idle');
  });

  it('должен переходить в состояние playing при вызове startGame', () => {
    const { result } = renderHook(() => useSimonGame('easy'));
    act(() => {
      result.current.startGame();
    });
    expect(result.current.gameStatus).toBe('playing');
    expect(result.current.sequence.length).toBe(1); 
  });
});