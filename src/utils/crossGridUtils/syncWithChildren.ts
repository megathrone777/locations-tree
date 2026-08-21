import { Children } from "react";

import { getItemById } from "./getItemById";

import type React from "react";
import type { TCrossItem } from "cross-grid";

const synchWithChildren = <T extends TCrossItem = TCrossItem>(
  crossItems: T[],
  children: React.ReactElement | React.ReactElement[]
): T[] => {
  crossItems = crossItems || [];

  const newCrossItems: T[] = [];

  Children.forEach(children, (child: React.ReactElement, index: number) => {
    if (!child || !child.key) return;
    const existingItem = getItemById(crossItems, `${child.key}`);

    if (existingItem) {
      newCrossItems.push({ ...existingItem });
      return;
    }

    const newCrossItem = {
      flexGrow: 0,
      flexShrink: 1,
      i: `${child.key}`,
      order: index,
    } as T;

    newCrossItems.push(newCrossItem);
  });

  return newCrossItems;
};

export { synchWithChildren };
