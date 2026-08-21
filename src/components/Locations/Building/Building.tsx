import React from "react";

import { BuildingHeader } from "./BuildingHeader";

import { wrapperClass, contentClass } from "./Building.css";

import type { TProps } from "./Building.types";

const Building: React.FC<TProps> = ({ children, i, isExpanded, name, numberOfFloors }) => (
  <div className={wrapperClass}>
    <BuildingHeader {...{ i, isExpanded, name, numberOfFloors }} />

    <div>
      <div className={contentClass}>{children}</div>
    </div>
  </div>
);

export { Building };

// style={{
//   minHeight: floorsTotal > 0 ? floorsTotal * rowHeight + 92 : 60,
//   rowGap: floorsTotal > 0 ? 16 : 0,
// }}
