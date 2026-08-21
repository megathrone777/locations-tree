import { style } from "@/theme";

export const wrapperClass = style(({ colors, transitionTimingFunction }) => ({
  alignItems: "center",
  backgroundColor: "transparent",
  borderRadius: 8,
  columnGap: 12,
  cursor: "pointer",
  display: "flex",
  height: 72,
  minHeight: 72,
  overflow: "hidden",
  paddingInline: 16,
  transition: `background-color 150ms ${transitionTimingFunction}`,

  ":hover": {
    backgroundColor: colors.grayLighter,
  },
}));

export const dragHandlerClass = style(({ colors }) => ({
  alignItems: "center",
  backgroundColor: "transparent",
  border: "none",
  borderRadius: 4,
  color: colors.grayDarker,
  cursor: "grab",
  display: "flex",
  height: 28,
  justifyContent: "center",
  minWidth: 28,
  paddingInline: 0,
  width: 28,

  ":hover": {
    backgroundColor: colors.cyanLightest,
    color: colors.cyan,
  },
}));

export const dragIconClass = style({
  height: 20,
});

//  hover:bg-cyan-100
//  active:cursor-grabbing active:bg-cyan-100 active:text-primary-0 active:hover:text-primary-0 active:hover:bg-cyan-100
//  disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-400
