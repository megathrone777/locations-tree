import type { TCrossItem } from "cross-grid";

const sortItemsByOrder = <T extends TCrossItem = TCrossItem>(crossItems: T[]): T[] =>
  crossItems.slice(0).sort((itemA, itemB): number => {
    if (itemA.order > itemB.order) return 1;
    if (itemA.order < itemB.order) return -1;
    return 0;
  });

export { sortItemsByOrder };
