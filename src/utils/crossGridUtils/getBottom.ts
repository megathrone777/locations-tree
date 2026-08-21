import type { TCrossItem } from "cross-grid";

const getBottom = <T extends TCrossItem = TCrossItem>(crossItems: T[]): number => {
  let max = 0;

  for (let i = 0, len = crossItems.length; i < len; i++) {
    max = Math.max(max, crossItems[i].order);
  }

  return max;
};

export { getBottom };
