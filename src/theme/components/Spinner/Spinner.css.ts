import { recipe, type RecipeVariants } from "@/theme";

export const wrapperClass = recipe(({ animations, colors }) => ({
  base: {
    animationDuration: "500ms",
    animationIterationCount: "infinite",
    animationName: animations.spin,
    animationTimingFunction: "linear",
    borderColor: colors.amber,
    borderRadius: "50%",
    borderStyle: "solid",
    borderTopColor: "transparent",
    insetInline: 0,
    marginInline: "auto",
    position: "absolute",
    top: "50%",
  },

  defaultVariants: {
    size: "normal",
  },

  variants: {
    size: {
      normal: {
        borderWidth: 10,
        height: 60,
        width: 60,
      },

      small: {
        borderWidth: 4,
        height: 22,
        width: 22,
      },
    },
  },
}));

export type TSpinnerVariants = RecipeVariants<typeof wrapperClass>;
