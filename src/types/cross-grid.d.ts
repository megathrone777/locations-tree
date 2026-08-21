declare module "cross-grid" {
  import type React from "react";

  export interface TCrossPartialPosition {
    height: number;
    left: number;
    top: number;
    width: number;
  }

  export type TCrossPosition = Pick<TCrossPartialPosition, "left" | "top">;

  export interface TCrossDragEvent {
    event: Event;
    newPosition: TCrossPartialPosition;
    node: HTMLElement;
  }

  export type DragOverEvent = MouseEvent & {
    nativeEvent: {
      layerX: number;
      layerY: number;
    };
  };

  export type TCrossDirection = "row" | "column" | "row-reverse" | "column-reverse";
  export type TCrossJustifyContent =
    | "flex-start"
    | "flex-end"
    | "center"
    | "space-between"
    | "space-around"
    | "space-evenly";
  export type TCrossAlignItems = "flex-start" | "flex-end" | "center" | "stretch" | "baseline";

  export interface TCrossItem {
    className?: string;
    style?: React.CSSProperties;

    cancelSelector?: string;
    handleSelector?: string;

    flexGrow: number;
    flexShrink: number;
    order: number;

    i: string;
    isDraggable?: boolean;
    isExpanded?: boolean;
    isHidden?: boolean;
    isSuccess?: boolean;

    maxHeight?: number;
    maxWidth?: number;
    minHeight?: number;
    minWidth?: number;

    crossId?: string;
    enableCrossGridDrag?: boolean;
    transformOffset?: { x: number; y: number };
  }

  export interface TDragState {
    crossItem: TCrossItem;
    draggedNode?: HTMLElement;
    mouseX: number;
    mouseY: number;
    offsetX: number;
    offsetY: number;
    sourceId: string;
  }

  export interface TDropState {
    draggedItem: null | TCrossItem;
    isActive: boolean;
    isSource: boolean;
  }

  export interface TDropTargetConfig {
    acceptsDrop: ((crossItem: TCrossItem, sourceId: string) => boolean) | boolean;
    containerHeight?: number;
    flexDirection?: TCrossDirection;
    element: HTMLElement;
    gap?: number;
    id: string;

    onDragEnter?: (crossItem: TCrossItem, mouseX: number, mouseY: number) => void;
    onDragLeave?: (crossItem: TCrossItem) => void;
    onDragOver?: (crossItem: TCrossItem, mouseX: number, mouseY: number) => void;
    onDrop?: (crossItem: TCrossItem, mouseX: number, mouseY: number) => void;
    onItemRemoved?: (itemId: string) => void;
  }

  export interface TRenderProps {
    isActive: boolean;
    isSource: boolean;
    draggedItem: null | TCrossItem;
    mouseX: null | number;
    mouseY: null | number;
  }

  export type TTransformItem = (
    crossItem: TCrossItem,
    sourceConfig: TDropTargetConfig,
    targetConfig: TDropTargetConfig
  ) => TCrossItem;

  export type TCrossItemCallback<T extends TCrossItem = TCrossItem> = (
    layoutItems: T[],
    oldItem: T,
    newItem: T,
    placeholder: T | null,
    event: MouseEvent,
    element: HTMLElement
  ) => void;

  export type TCrossChildElement = React.ReactElement<
    { className?: string; style?: React.CSSProperties } & Record<string, unknown>
  >;

  type TCrossItemDragCallback = (
    i: TCrossItem["i"],
    order: TCrossItem["order"],
    eventData: TCrossDragEvent
  ) => void;

  interface TCrossGridElement {
    collectItemBounds: () => void;

    currentDragMousePosition?: {
      draggedId: TCrossItem["i"];
      mouseX: number;
      mouseY: number;
    };

    crossRef: {
      current: HTMLDivElement;
    };

    itemBounds: Map<string, DOMRect>;
    originalOrder: string[];
    updatePlaceholderPosition: (draggedId: TCrossItem["i"], mouseX: number, mouseY: number) => void;
  }

  export interface TCrossLayout<T extends TCrossItem = TCrossItem> {
    alignItems?: TCrossAlignItems;
    flexDirection?: TCrossDirection;
    gap?: number;
    justifyContent?: TCrossJustifyContent;

    crossItems: T[];
    className?: string;

    draggableCancel?: string;
    draggableHandle?: string;

    crossGridAcceptsDrop?: ((crossItem: T, sourceId: string) => boolean) | boolean;
    enableCrossGridDrag?: boolean;

    isBounded?: boolean;
    isDraggable?: boolean;

    onDrag?: TCrossItemCallback<T>;
    onDragStart?: TCrossItemCallback<T>;
    onDragStop?: TCrossItemCallback<T>;
    onItemsChange?: (newCrossItems: T[]) => void;

    id?: string;
    ref?: { current: TCrossGridElement | null };
    renderDroppingItem?: (crossItem: T) => React.ReactElement;
    style?: React.CSSProperties;
  }

  export type TCrossGrid<T extends TCrossItem = TCrossItem> = Record<string, T>;
}
