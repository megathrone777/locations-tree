import { recipe, type RecipeVariants } from "@/theme";

export const crossDroppableClass = recipe(({ colors, transitionTimingFunction }) => ({
  base: {
    transitionDuration: "150ms",
    transitionProperty: "background-color, border-color, opacity",
    transitionTimingFunction,
  },

  variants: {
    isActive: {
      true: {
        backgroundColor: colors.cyanLightest,
        borderColor: colors.cyanLighter,
      },
    },

    isSource: {
      true: {
        opacity: 0.6,
      },
    },
  },
}));

export type TCrossDroppableVariants = RecipeVariants<typeof crossDroppableClass>;
