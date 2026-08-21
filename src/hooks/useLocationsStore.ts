import { useStore } from "zustand";
import { useShallow } from "zustand/react/shallow";

import { LocationsStore, type TLocationsStore } from "@/store";

const useLocationsStore = <K extends keyof TLocationsStore>(
  ...storeKeys: K[]
): Pick<TLocationsStore, K> =>
  useStore(
    LocationsStore,
    useShallow(
      (state) =>
        Object.fromEntries(storeKeys.map((key) => [key, state[key]])) as Pick<TLocationsStore, K>
    )
  );

export { useLocationsStore };
