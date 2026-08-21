import { style } from "@/theme";

export const wrapperClass = style(({ colors, transitionTimingFunction }) => ({
  backgroundColor: "white",
  borderRadius: 8,
  boxShadow: `
    0 0 0 1px ${colors.gray},
    0 4px 6px -1px rgb(0 0 0 / 0.1),
    0 2px 4px -2px rgb(0 0 0 / 0.1)
  `,
  selectors: {
    "&:has([data-drag-handler-building]:active)": {
      boxShadow: `0 0 0 4px ${colors.cyanLighter}`,
      maxHeight: 72,
    },
  },
  transitionDuration: "150ms",
  transitionProperty: "box-shadow, opacity",
  transitionTimingFunction,

  ":hover": {
    boxShadow: `
      0 0 0 1px ${colors.gray},
      0 10px 15px -3px rgb(0 0 0 / 0.1),
      0 4px 6px -4px rgb(0 0 0 / 0.1)
    `,
  },
}));

// export const layoutClass = recipe(({ transitionTimingFunction }) => ({
//   base: {
//     overflow: "hidden",
//     transition: `height 200ms ${transitionTimingFunction}`,
//   },

//   variants: {
//     isExpanded: {
//       false: {
//         maxHeight: 0,
//       },

//       true: {
//         height: "calc(auto)",
//       },
//     },
//   },
// }));

export const contentClass = style(({ colors }) => ({
  borderTop: `1px solid ${colors.grayLightest}`,
}));

// export const wrapperClass = recipe(({ colors, devices, fonts }) => ({
//   base: {
//     borderRadius: 6,
//     display: "inline-flex",
//     fontWeight: fonts.medium,
//   },

//   defaultVariants: {
//     size: "medium",
//     template: "primary",
//   },

//   variants: {
//     size: {
//       large: {
//         "@media": {
//           [devices.mobile]: { height: 36 },
//         },

//         height: 42,
//       },
//       medium: { height: 36 },
//       small: { height: 32 },
//     },

//     template: {
//       primary: { background: colors.cyan, color: colors.white },
//       secondary: { background: colors.gray, color: colors.black },
//     },
//   },
// }));
