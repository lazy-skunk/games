import { useState } from "react";

import type { Difficulty } from "./numberPlace";
import { createGameState, resetPuzzle, enterDigit, hasEntries, isSolved } from "./numberPlaceGame";

export function useNumberPlaceState() {
  const [state, setState] = useState(() => createGameState("easy"));
  const { cells, difficulty, solution: solutionBoard } = state;

  const [isVerifyResultVisible, setIsVerifyResultVisible] = useState(false);

  function startNewGame(nextDifficulty: Difficulty) {
    setState(createGameState(nextDifficulty));
    setIsVerifyResultVisible(false);
  }

  function resetToInitialPuzzle() {
    setState(resetPuzzle);
    setIsVerifyResultVisible(false);
  }

  function applyDigitInput(rowIndex: number, columnIndex: number, rawInput: string) {
    const digit = rawInput.replace(/[^1-9]/g, "").slice(0, 1);
    const value = digit ? parseInt(digit, 10) : 0;

    setIsVerifyResultVisible(false);
    setState((previous) => enterDigit(previous, rowIndex, columnIndex, value));
  }

  function toggleVerifyResultVisibility() {
    setIsVerifyResultVisible((previousValue) => !previousValue);
  }

  return {
    cells,
    difficulty,
    hasUserEditsSinceStart: hasEntries(state),
    isComplete: isSolved(state),
    isVerifyResultVisible,
    solutionBoard,
    applyDigitInput,
    startNewGame,
    resetToInitialPuzzle,
    toggleVerifyResultVisibility,
  };
}
