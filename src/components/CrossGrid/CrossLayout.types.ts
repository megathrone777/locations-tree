import type { TCrossItem, TCrossLayout } from "cross-grid";

export interface TState<T extends TCrossItem = TCrossItem> {
  activeDrag: null | T;
  children: React.ReactElement | React.ReactElement[];
  crossItems: T[];
  currentOrder: null | string[];
  disableTransitions: boolean;
  hiddenDragItem: null | string;
  isDropActive: boolean;
  isDropSource: boolean;
  oldCrossItems: null | T[];
  oldDragItem: null | T;
  transforms: Map<string, { x: number; y: number }>;
}

export interface TProps<T extends TCrossItem = TCrossItem> extends TCrossLayout<T> {
  children: React.ReactElement | React.ReactElement[];
}
