import { style } from "@/theme";

export const wrapperClass = style({
  alignItems: "center",
  columnGap: 12,
  display: "flex",
  flexGrow: 1,
  height: "100%",
});

export const mediaClass = style(({ colors }) => ({
  alignItems: "center",
  backgroundColor: colors.blueLightest,
  borderRadius: 4,
  color: colors.blue,
  display: "flex",
  height: 40,
  justifyContent: "center",
  minWidth: 40,
  overflow: "hidden",
  width: 40,
}));

export const iconClass = style({
  height: 20,
});
