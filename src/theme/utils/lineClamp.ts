import type { StyleArg } from "@/theme";

const lineClamp = (lines: number): StyleArg => ({
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: lines,
  display: "-webkit-box",
  overflow: "hidden",
});

export { lineClamp };
