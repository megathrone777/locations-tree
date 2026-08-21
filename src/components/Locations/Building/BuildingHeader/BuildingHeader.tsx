import React from "react";

import { CrossGrid } from "@/components";
import { Icon } from "@/ui";

import { Hero } from "./Hero";

import { dragHandlerClass, dragIconClass, wrapperClass } from "./BuildingHeader.css";

import type { TCrossItem } from "cross-grid";
import type { TProps } from "./BuildingHeader.types";

const BuildingHeader: React.FC<TProps> = ({ i, isExpanded, name, numberOfFloors }) => {
  const dropZoneId = `building-dropzone-${i}`;

  const acceptsDrop = (_: TCrossItem, sourceId: string): boolean => {
    // if (!draggingGrid) return false;
    // if (draggingGrid.type !== "floor") return false;

    return Boolean(`building-dropzone-${sourceId}` != dropZoneId);
  };

  return (
    <CrossGrid.Droppable
      {...{ acceptsDrop }}
      // activeClassName="bg-cyan-100"
      // className={`
      //   h-18
      //   min-h-18
      //   overflow-hidden
      //   rounded-t-lg
      //   transition-[background-color]
      //   w-full
      //   hover:bg-gray-50
      //   ${isExpanded ? "" : "rounded-b-lg"}
      // `}
      id={dropZoneId}
      // onDrop={handleFloorDrop}
      // style={{}}
    >
      {(): React.ReactElement => (
        <div className={wrapperClass}>
          <button
            className={dragHandlerClass}
            data-drag-handler-building
            type="button"
          >
            <Icon
              className={dragIconClass}
              id="drag"
            />
          </button>

          <Hero {...{ i, name, numberOfFloors }} />

          <p>
            {name} - {isExpanded ? "opened" : "closed"}
          </p>
        </div>
      )}
    </CrossGrid.Droppable>
  );
};

export { BuildingHeader };
