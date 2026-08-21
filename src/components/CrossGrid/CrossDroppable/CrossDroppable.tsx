import React, { useEffect, useRef, useState } from "react";

import { useCrossGridStore } from "@/hooks";
import { CrossGridStore } from "@/store";

import { crossDroppableClass } from "./CrossDroppable.css";

import type { TCrossItem, TRenderProps } from "cross-grid";
import type { TProps, TState } from "./CrossDroppable.types";

const CrossDroppable: React.FC<TProps> = ({
  acceptsDrop = true,
  children,
  className = "",
  id,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<TState>({ mouseX: null, mouseY: null });
  const { mouseX, mouseY } = state;

  // Unlike CrossLayout/CrossItem (which only read the store imperatively, inside effects and
  // event handlers), this component needs to re-render when a drag happening elsewhere in the
  // tree starts hovering it — hence the reactive subscription here.
  const { activeDropTargetId, dragState } = useCrossGridStore("activeDropTargetId", "dragState");

  const isActive = activeDropTargetId === id;
  const isSource = dragState?.sourceId === id;
  const draggedItem = dragState?.crossItem ?? null;

  const renderProps: TRenderProps = { draggedItem, isActive, isSource, mouseX, mouseY };

  const handleDragEnter = (crossItem: TCrossItem, x: number, y: number): void => {
    setState({ mouseX: x, mouseY: y });
    onDragEnter?.(crossItem, x, y);
  };

  const handleDragOver = (crossItem: TCrossItem, x: number, y: number): void => {
    setState({ mouseX: x, mouseY: y });
    onDragOver?.(crossItem, x, y);
  };

  const handleDragLeave = (crossItem: TCrossItem): void => {
    setState({ mouseX: null, mouseY: null });
    onDragLeave?.(crossItem);
  };

  const handleDrop = (crossItem: TCrossItem, x: number, y: number): void => {
    setState({ mouseX: null, mouseY: null });
    onDrop?.(crossItem, x, y);
  };

  // The register effect below only re-runs when `id` changes, but the handlers it registers
  // must still call through to this render's onDragEnter/onDragOver/onDragLeave/onDrop props —
  // this ref keeps them current without re-registering (and re-triggering onDragLeave/re-enter
  // callbacks on the caller's side) on every render.
  const latestHandlersRef = useRef({
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
  });
  latestHandlersRef.current = { handleDragEnter, handleDragLeave, handleDragOver, handleDrop };

  const isFirstConfigSyncRef = useRef(true);

  useEffect(() => {
    if (!containerRef.current) return;

    const { registerDropTarget, unregisterDropTarget } = CrossGridStore.getState();

    registerDropTarget(id, containerRef.current, {
      acceptsDrop,
      element: containerRef.current,
      id,
      onDragEnter: (crossItem, x, y) => latestHandlersRef.current.handleDragEnter(crossItem, x, y),
      onDragLeave: (crossItem) => latestHandlersRef.current.handleDragLeave(crossItem),
      onDragOver: (crossItem, x, y) => latestHandlersRef.current.handleDragOver(crossItem, x, y),
      onDrop: (crossItem, x, y) => latestHandlersRef.current.handleDrop(crossItem, x, y),
    });

    return () => {
      unregisterDropTarget(id);
    };
  }, [id]);

  useEffect(() => {
    if (isFirstConfigSyncRef.current) {
      isFirstConfigSyncRef.current = false;
      return;
    }

    CrossGridStore.getState().updateDropTargetConfig(id, { acceptsDrop });
  }, [acceptsDrop, id]);

  const mergedClassName = [crossDroppableClass({ isActive, isSource }), className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={mergedClassName}
      ref={containerRef}
      style={style}
    >
      {typeof children === "function" ? children(renderProps) : children}
    </div>
  );
};

export { CrossDroppable };
