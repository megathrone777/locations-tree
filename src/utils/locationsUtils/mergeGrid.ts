const mergeGrid = (crossGrid: TLocationsGrid, crossItems: TLocation[]): TLocationsGrid => ({
  ...crossGrid,
  ...Object.fromEntries(
    crossItems
      .filter(({ i }) => crossGrid[i])
      .map(({ i, order }) => [i, { ...crossGrid[i], order }])
  ),
});

export { mergeGrid };
