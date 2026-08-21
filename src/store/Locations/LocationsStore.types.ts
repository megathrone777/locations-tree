export interface TLocationsStoreState {
  draggingLocation: null | TLocation;
  isLoading: boolean;
  locations: TLocation[];
}

export interface TLocationsStoreActions {
  loadLocations: () => Promise<void>;
  setLocations: (locations: TLocation[]) => void;
  toggleBuilding: (i: TLocation["i"]) => void;
  toggleFloor: (i: TLocation["i"]) => void;
  toggleRoom: (i: TLocation["i"]) => void;
}

export type TLocationsStore = TLocationsStoreState & TLocationsStoreActions;
