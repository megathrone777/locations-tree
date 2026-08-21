import { create } from "zustand";

import { locationsUtils } from "@/utils";

import type { TLocationsStore } from "./LocationsStore.types";

const LocationsStore = create<TLocationsStore>()((set) => ({
  draggingLocation: null,
  isLoading: false,

  loadLocations: async () => {
    set({ isLoading: true });

    try {
      const response = await fetch(`${import.meta.env.PUBLIC_API_BASE_URL}/locations`, {
        headers: {
          Pass: import.meta.env.PUBLIC_API_PASS,
        },
      });

      if (response && response.ok) {
        const responseBody = await response.json();
        const locations = Array.isArray(responseBody) ? responseBody : [];

        set({ isLoading: false, locations: locationsUtils.generateGrid(locations) });
      }
    } catch {
      set({ isLoading: false, locations: [] });
    }
  },

  locations: [],
  setLocations: (locations) => set({ locations }),

  toggleBuilding: (i) => {
    set(({ locations: prevLocations }) => {
      const locations: TLocation[] = [...prevLocations];
      const foundIndex: number = locations.findIndex(
        ({ i: locationId }): boolean => locationId === i
      );

      if (foundIndex !== -1) {
        locations[foundIndex] = {
          ...locations[foundIndex],
          isExpanded: !locations[foundIndex].isExpanded,
        };
      }

      return {
        locations,
      };
    });
  },

  toggleFloor: () => {},
  toggleRoom: () => {},
}));

export { LocationsStore };
