import type { TCrossItem } from "cross-grid";

const getItemById = <T extends TCrossItem = TCrossItem>(crossItems: T[], id: string): T | null => {
  for (let i = 0, len = crossItems.length; i < len; i++) {
    if (crossItems[i].i === id) return crossItems[i];
  }

  return null;
};

export { getItemById };
