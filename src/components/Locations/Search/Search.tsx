import React, { useId, useState } from "react";

import { useDebouncedCallback } from "@/hooks";
import { Icon, Spinner } from "@/ui";

import { iconClass, inputClass, wrapperClass } from "./Search.css";

const Search: React.FC = () => {
  const inputId = useId();
  const [foundLocations, setFoundLocations] = useState<TLocation[] | null>(null);
  const [inputValue, setInputValue] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getResults = useDebouncedCallback(async (searchQuery: string) => {
    if (searchQuery.length === 0) return;
    console.log("get results", searchQuery);

    setIsLoading(false);
  }, 400);

  // const getResults = async (searchQuery: string): Promise<void> => {
  //   if (inputValue.length === 0) return;

  // try {
  //   const { data: buildings, status } = await client.get<TBuilding[]>(
  //     apiEndpoints.LOCATIONS.LIST({
  //       assignedNumberOfRooms: false,
  //       deviceCounts: false,
  //       hasDevices: false,
  //       heatingScheduleDetails: false,
  //       numberOfRooms: false,
  //       roomTemperature: false,
  //       searchQuery,
  //       tags: false,
  //     })
  //   );

  //   if (buildings && !!buildings.length && status === 200) {
  //     const resultsGrid: FlexLayoutGrid = gridLayoutUtils.generateFlexGrid(buildings);
  //     const newFoundItems: FlexLayoutItem[] = Object.values(
  //       gridLayoutUtils.flattenFlexGridByType(resultsGrid, "room")
  //     );

  //     if (newFoundItems && !!newFoundItems.length) {
  //       setFoundItems(newFoundItems);
  //     } else {
  //       setFoundItems([]);
  //     }
  //   }
  // } catch (error) {
  //   console.error("Cannot get search results: ", error);

  //   setFoundItems([]);
  // } finally {
  //   toggleLoading(false);
  // }
  // };

  const handleInputChange = ({ currentTarget }: React.SyntheticEvent<HTMLInputElement>): void => {
    const { value } = currentTarget;

    if (value.length === 0) {
      setIsLoading(false);
      setFoundLocations(null);
    }

    if (value.length > 0) {
      setIsLoading(value !== inputValue);
    }

    setInputValue(value);
    getResults(value);
  };

  // const handleLayoutSelect = (layoutItem: FlexLayoutItem): void => {
  //   const { buildingId, i: roomId, parentId: floorId } = layoutItem;

  //   if (buildingId && floorId && roomId) {
  //     dispatch(
  //       LocationsGridActions.selectRoom({
  //         buildingId,
  //         floorId,
  //         layoutItem,
  //       })
  //     );
  //     setFoundItems(null);
  //     setInputValue("");
  //   }
  // };

  const handleResetClick = (): void => {
    setInputValue("");
    setFoundLocations(null);
  };

  console.log(foundLocations);

  return (
    <div className={wrapperClass}>
      <Icon
        className={iconClass}
        id="search"
      />

      <input
        autoComplete="off"
        className={inputClass}
        id={inputId}
        onChange={handleInputChange}
        placeholder="Raum suchen..."
        spellCheck={false}
        type="text"
        value={inputValue}
      />

      {isLoading ? (
        <div
          className="
              -translate-y-1/2
              h-6
              absolute
              right-2.5
              top-1/2
              z-10
              [&>span]:flex [&>span]:items-center
            "
        >
          <Spinner size="small" />
        </div>
      ) : (
        <>
          {inputValue.length > 0 && (
            <button
              // className="
              //   -translate-y-1/2
              //   absolute
              //   right-3
              //   text-gray-900
              //   top-1/2
              // "
              onClick={handleResetClick}
              style={{ position: "absolute", right: 0 }}
              type="button"
            >
              <Icon
                className="h-4"
                id="close"
              />
            </button>
          )}
        </>
      )}

      {/* {foundItems && (
        <SearchResults
          {...{ foundItems }}
          onSelect={handleLayoutSelect}
        />
      )} */}
    </div>
  );
};

export { Search };
