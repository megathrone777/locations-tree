import React from "react";

import { CrossGrid } from "@/components";
import { useLocationsStore } from "@/hooks";

import { Building } from "./Building";
import { Search } from "./Search";

import { wrapperClass } from "./Locations.css";

import type { TCrossItemCallback } from "cross-grid";

const Locations: React.FC = () => {
  const { locations: buildings, setLocations } = useLocationsStore("locations", "setLocations");

  const handleDragStop: TCrossItemCallback<TLocation> = (crossItems) => {
    setLocations(crossItems);
  };

  return (
    <div className={wrapperClass}>
      <Search />

      <CrossGrid.Layout<TLocation>
        crossItems={buildings}
        crossGridAcceptsDrop={false}
        draggableHandle="[data-drag-handler-building]"
        enableCrossGridDrag={false}
        flexDirection="column"
        gap={24}
        isBounded
        isDraggable
        onDragStop={handleDragStop}
      >
        {buildings.map<React.ReactElement>(
          ({ children: floors, i, isExpanded, ...building }: TLocation) => (
            <div key={i}>
              <Building {...{ i, isExpanded, ...building }}>
                {isExpanded && (
                  <CrossGrid.Layout<TLocation>
                    crossItems={floors}
                    crossGridAcceptsDrop
                    draggableHandle=".drag-handler-floor"
                    enableCrossGridDrag
                    flexDirection="column"
                    gap={12}
                    isBounded
                    isDraggable
                    onDragStop={handleDragStop}
                  >
                    {floors.map<React.ReactElement>(
                      ({ i: floorId, name: floorName }: TLocation) => (
                        <div key={floorId}>
                          <div>Floor - {floorName}</div>
                        </div>
                      )
                    )}
                  </CrossGrid.Layout>
                )}
              </Building>
            </div>
          )
        )}
      </CrossGrid.Layout>
    </div>
  );
};

export { Locations };
