import { createRoot } from "react-dom/client";

import { Locations } from "@/components";
import { LocationsStore } from "@/store";
import "@/theme/global.css";

LocationsStore.getState().loadLocations();

const root = createRoot(document.getElementById("root")!);

root.render(<Locations />);
