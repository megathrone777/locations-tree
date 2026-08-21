const locationDefaults: Pick<TLocation, "isExpanded" | "flexGrow" | "flexShrink"> = {
  flexGrow: 0,
  flexShrink: 1,
  isExpanded: false,
};

const generateGrid = (locations: TLocation[]): TLocation[] => {
  if (locations && !!locations.length) {
    return locations.map<TLocation>((building) => ({
      ...building,
      ...locationDefaults,
      children: building.children.map<TLocation>((floor) => ({
        ...floor,
        ...locationDefaults,
        children: floor.children.map<TLocation>((room) => ({
          ...room,
          ...locationDefaults,
          i: `${room.id}`,
          minHeight: 54,
          order: room.y,
        })),
        i: `${floor.id}`,
        minHeight: 62,
        order: floor.y,
      })),
      i: `${building.id}`,
      minHeight: 72,
      order: building.y,
    }));
  }

  return [];
};

export { generateGrid };
