import { create } from "zustand";

import type { TCrossGridStore, TDropTargetConfig } from "./CrossGridStore.types";

let previousOverTargetId: string | null = null;

const CrossGridStore = create<TCrossGridStore>()((set, get) => ({
  activeDropTargetId: null,
  dragState: null,
  dropTargets: new Map<string, TDropTargetConfig>(),

  endDrag: (droppedOnTargetId) => {
    const { dragState, dropTargets } = get();
    if (!dragState) return;

    if (droppedOnTargetId && droppedOnTargetId !== dragState.sourceId) {
      const targetConfig = dropTargets.get(droppedOnTargetId);
      const acceptsDrop =
        targetConfig &&
        (typeof targetConfig.acceptsDrop === "function"
          ? targetConfig.acceptsDrop(dragState.crossItem, dragState.sourceId)
          : targetConfig.acceptsDrop);

      if (targetConfig && acceptsDrop) {
        if (targetConfig.type === "grid" || targetConfig.type === "flex") {
          dropTargets.get(dragState.sourceId)?.onItemRemoved?.(dragState.crossItem.i);
        }

        if (targetConfig.type === "external") {
          targetConfig.onDrop?.(dragState.crossItem, dragState.mouseX, dragState.mouseY);
          dropTargets.get(dragState.sourceId)?.onItemRemoved?.(dragState.crossItem.i);
        }
      }
    } else if (previousOverTargetId) {
      const prevTarget = dropTargets.get(previousOverTargetId);
      if (prevTarget?.type === "external") prevTarget.onDragLeave?.(dragState.crossItem);
    }

    previousOverTargetId = null;
    set({ activeDropTargetId: null, dragState: null });
  },

  findInnermostTarget: (mouseX, mouseY, sourceId, crossItem) => {
    const { dragState, dropTargets } = get();
    const draggedNode = dragState?.draggedNode;
    const matchingTargets: { id: string; element: HTMLElement; isSource: boolean }[] = [];

    for (const [targetId, targetConfig] of dropTargets.entries()) {
      if (!targetConfig.element) continue;
      if (draggedNode && draggedNode.contains(targetConfig.element)) continue;

      const rect = targetConfig.element.getBoundingClientRect();
      const isOver =
        mouseX >= rect.left && mouseX <= rect.right && mouseY >= rect.top && mouseY <= rect.bottom;

      if (!isOver) continue;

      if (targetId === sourceId) {
        matchingTargets.push({ element: targetConfig.element, id: targetId, isSource: true });
        continue;
      }

      const acceptsDrop =
        typeof targetConfig.acceptsDrop === "function"
          ? targetConfig.acceptsDrop(crossItem, sourceId)
          : targetConfig.acceptsDrop;

      if (acceptsDrop) {
        matchingTargets.push({ element: targetConfig.element, id: targetId, isSource: false });
      }
    }

    if (matchingTargets.length === 0) return null;
    if (matchingTargets.length === 1) {
      return matchingTargets[0].isSource ? null : matchingTargets[0].id;
    }

    let innermostTarget: (typeof matchingTargets)[number] | null = null;

    for (const candidate of matchingTargets) {
      const containsOther = matchingTargets.some(
        (other) => other !== candidate && candidate.element.contains(other.element)
      );

      if (!containsOther) {
        innermostTarget = candidate;
        break;
      }
    }

    if (innermostTarget?.isSource) return null;
    return innermostTarget ? innermostTarget.id : null;
  },

  getDropState: (targetId) => {
    const { activeDropTargetId, dragState } = get();
    if (!dragState) return { draggedItem: null, isActive: false, isSource: false };

    return {
      draggedItem: dragState.crossItem,
      isActive: activeDropTargetId === targetId,
      isSource: dragState.sourceId === targetId,
    };
  },

  isDragging: () => get().dragState !== null,

  registerDropTarget: (id, element, type, config) => {
    get().dropTargets.set(id, { ...config, element, id, type });
  },

  setTransformItem: (transformItem) => set({ transformItem }),

  startDrag: (sourceId, crossItem, mouseX, mouseY, offsetX, offsetY, draggedNode) => {
    previousOverTargetId = null;

    set({
      activeDropTargetId: null,
      dragState: { crossItem, draggedNode, mouseX, mouseY, offsetX, offsetY, sourceId },
    });
  },

  unregisterDropTarget: (id) => {
    get().dropTargets.delete(id);
  },

  updateDrag: (mouseX, mouseY) => {
    const { dragState, dropTargets, findInnermostTarget } = get();
    if (!dragState) return;

    const currentOverTargetId = findInnermostTarget(
      mouseX,
      mouseY,
      dragState.sourceId,
      dragState.crossItem
    );

    if (currentOverTargetId !== previousOverTargetId) {
      if (previousOverTargetId) {
        const prevTarget = dropTargets.get(previousOverTargetId);
        if (prevTarget?.type === "external") prevTarget.onDragLeave?.(dragState.crossItem);
      }

      if (currentOverTargetId) {
        const currentTarget = dropTargets.get(currentOverTargetId);

        if (currentTarget?.type === "external") {
          currentTarget.onDragEnter?.(dragState.crossItem, mouseX, mouseY);
        }
      }

      previousOverTargetId = currentOverTargetId;
    } else if (currentOverTargetId) {
      const currentTarget = dropTargets.get(currentOverTargetId);
      if (currentTarget?.type === "external") {
        currentTarget.onDragOver?.(dragState.crossItem, mouseX, mouseY);
      }
    }

    set({ activeDropTargetId: currentOverTargetId, dragState: { ...dragState, mouseX, mouseY } });
  },

  updateDropTargetConfig: (id, updates) => {
    const existing = get().dropTargets.get(id);
    if (existing) get().dropTargets.set(id, { ...existing, ...updates });
  },
}));

export { CrossGridStore };
