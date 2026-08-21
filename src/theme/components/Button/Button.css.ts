import { style, recipe, type RecipeVariants } from "@/theme";

export const wrapperClass = recipe(({ colors, devices, fonts }) => ({
  base: {
    borderRadius: 6,
    display: "inline-flex",
    fontWeight: fonts.medium,
  },

  defaultVariants: {
    size: "medium",
    template: "primary",
  },

  variants: {
    size: {
      large: {
        "@media": {
          [devices.mobile]: { height: 36 },
        },

        height: 42,
      },
      medium: { height: 36 },
      small: { height: 32 },
    },

    template: {
      primary: { background: colors.cyan, color: "white" },
      secondary: { background: colors.gray, color: colors.black },
    },
  },
}));

export const labelClass = style({
  cursor: "pointer",
});

export type TButtonVariants = RecipeVariants<typeof wrapperClass>;
