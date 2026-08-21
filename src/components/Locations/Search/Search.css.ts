import { style } from "@/theme";

export const wrapperClass = style({
  maxWidth: 380,
  position: "relative",
});

export const inputClass = style(({ colors, fonts, transitionTimingFunction }) => ({
  backgroundColor: "white",
  border: `1px solid ${colors.gray}`,
  borderRadius: 8,
  boxShadow: "0 0 0 1px transparent",
  color: colors.black,
  display: "block",
  fontSize: 14,
  fontWeight: fonts.medium,
  height: 37,
  minHeight: 37,
  outline: "none",
  paddingInline: "40px 16px",
  selectors: {
    "&:focus::placeholder": {
      color: "transparent",
    },
  },
  transition: `box-shadow 150ms ${transitionTimingFunction}`,
  width: "100%",

  ":focus": {
    borderColor: colors.cyan,
    boxShadow: `0 0 0 1px ${colors.cyan}`,
  },

  "::placeholder": {
    color: colors.grayDarkest,
    fontWeight: fonts.normal,
  },
}));

export const iconClass = style(({ colors }) => ({
  color: colors.grayDarkest,
  height: 16,
  left: 16,
  pointerEvents: "none",
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
}));

// className="
//   block
//   border border-gray-300
//   ring-1 ring-transparent
//   focus:border-primary focus:ring-primary focus:placeholder-transparent
//   placeholder-gray-500 placeholder-font-normal
//   ps-10
//   px-4
//   py-2
//   rounded-lg
//   text-sm text-gray-900
//   transition-shadow
//   w-full
// "
