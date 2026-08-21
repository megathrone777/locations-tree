import type { TCrossGrid, TCrossItem } from "cross-grid";

const insertItemAt = <T extends TCrossItem = TCrossItem>(
  crossGrid: TCrossGrid<T>,
  newCrossItem: T,
  insertY: T["order"]
): TCrossGrid<T> => {
  const newCrossGrid: TCrossGrid<T> = {};

  for (const crossItem of Object.values(crossGrid)) {
    if (crossItem.order >= insertY) {
      newCrossGrid[crossItem.i] = { ...crossItem, order: crossItem.order + 1 };
    } else {
      newCrossGrid[`${crossItem.i}`] = { ...crossItem };
    }
  }

  newCrossGrid[newCrossItem.i] = newCrossItem;

  return newCrossGrid;
};

export { insertItemAt };
