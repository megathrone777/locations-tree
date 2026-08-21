import type React from "react";
import type { TCrossItem, TRenderProps } from "cross-grid";

export interface TState {
  mouseX: null | number;
  mouseY: null | number;
}

export interface TProps {
  // Required unique identifier
  id: string;

  // Control whether this droppable accepts items
  acceptsDrop?: boolean | ((crossItem: TCrossItem, sourceId: string) => boolean);

  // Callback when item is dropped
  onDrop?: (crossItem: TCrossItem, mouseX: number, mouseY: number) => void;

  // Optional drag event callbacks
  onDragEnter?: (crossItem: TCrossItem, mouseX: number, mouseY: number) => void;
  onDragOver?: (crossItem: TCrossItem, mouseX: number, mouseY: number) => void;
  onDragLeave?: (crossItem: TCrossItem) => void;

  className?: string;
  style?: React.CSSProperties;

  // Children as render prop or React nodes
  children: React.ReactNode | ((props: TRenderProps) => React.ReactNode);
}
