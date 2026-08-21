import type { TCrossItem } from "cross-grid";

declare global {
  type TLocationType = "building" | "floor" | "room";

  interface TLocation extends TCrossItem {
    assignedNumberOfRooms: number;
    children: TLocation[];
    completedFloors: number;
    id: number;
    name: string;
    numberOfDevices: number;
    numberOfDevicesOnline: number;
    numberOfFloors: number;
    numberOfRooms: number;
    parentId: TLocation["id"] | null;
    roomsAssigned: number;
    tag: string;
    totalRooms: number;
    type: TLocationType;
    y: number;
  }

  type TLocationsGrid = Record<TLocation["i"], TLocation>;
}

export {};
