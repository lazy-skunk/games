import { generatePuzzle, type Board, type Difficulty } from "./numberPlace";

export type Cell = {
  value: number;
  fixed: boolean;
};

type GameState = {
  cells: Cell[][];
  initial: Board;
  solution: Board;
  difficulty: Difficulty;
};

function toCells(board: Board): Cell[][] {
  return board.map((row) => row.map((value) => ({ value, fixed: value !== 0 })));
}

export function createGameState(difficulty: Difficulty): GameState {
  const { puzzle, solution } = generatePuzzle(difficulty);
  return {
    cells: toCells(puzzle),
    initial: puzzle,
    solution,
    difficulty,
  };
}

export function resetPuzzle(state: GameState) {
  return { ...state, cells: toCells(state.initial) };
}

export function enterDigit(state: GameState, row: number, column: number, value: number) {
  const cell = state.cells[row][column];
  if (cell.fixed || cell.value === value) return state;
  const cells = state.cells.slice();
  cells[row] = cells[row].slice();
  cells[row][column] = { ...cell, value };
  return { ...state, cells };
}

export function hasEntries({ cells }: GameState) {
  return cells.some((row) => row.some((cell) => !cell.fixed && cell.value !== 0));
}

export function isSolved({ cells, solution }: GameState) {
  return cells.every((row, r) => row.every((cell, c) => cell.value === solution[r][c]));
}

export function sharesUnit(row: number, column: number, [r, c]: [number, number]) {
  return (
    row === r ||
    column === c ||
    (Math.floor(row / 3) === Math.floor(r / 3) && Math.floor(column / 3) === Math.floor(c / 3))
  );
}

export function fixedDigits(cells: Cell[][], position: [number, number]) {
  const digits = new Set<number>();
  cells.forEach((row, r) =>
    row.forEach((cell, c) => {
      if (cell.fixed && cell.value !== 0 && sharesUnit(r, c, position)) digits.add(cell.value);
    }),
  );
  return digits;
}
