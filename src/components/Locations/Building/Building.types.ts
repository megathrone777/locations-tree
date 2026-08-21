import type { ReactNode } from "react";

export interface TProps extends Omit<TLocation, "children"> {
  children: ReactNode;
}
