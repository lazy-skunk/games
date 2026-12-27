import { expect, it } from "vite-plus/test";

import { enterDigit, isSolved, resetPuzzle } from "./numberPlaceGame";

it("checks completion without changing the original puzzle", () => {
  const game = {
    difficulty: "easy" as const,
    initial: [[1, 0]],
    cells: [
      [
        { fixed: true, value: 1 },
        { fixed: false, value: 0 },
      ],
    ],
    solution: [[1, 2]],
  };
  const solved = enterDigit(game, 0, 1, 2);
  expect(isSolved(solved)).toBe(true);
  expect(isSolved(game)).toBe(false);
  expect(resetPuzzle(solved)).toEqual(game);
});
