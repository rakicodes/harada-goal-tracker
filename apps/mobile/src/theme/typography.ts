import { Platform } from "react-native";

export const fonts = {
  heading: Platform.select({ ios: "Georgia", android: "serif", default: "serif" }),
  body: undefined,
} as const;

export const fontWeights = {
  regular: "400",
  medium: "500",
  bold: "700",
} as const;