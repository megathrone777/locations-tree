import type { TCrossGrid, TCrossItem } from "cross-grid";

const filterByIds = <T extends TCrossItem = TCrossItem>(
  crossGrid: TCrossGrid<T>,
  removeIds: string[]
): TCrossGrid<T> =>
  Object.fromEntries(
    Object.entries(crossGrid).filter(([id]): boolean => !removeIds.includes(id))
  ) as TCrossGrid<T>;

export { filterByIds };
