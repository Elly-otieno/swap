export const colors = {
  primary: "#00a851",
  backgroundLight: "#f5f8f7",
  backgroundDark: "#0f2319",
  cardLight: "#ffffff",
  cardDark: "#1a2f25",
  textPrimary: "#333333",
  textSecondary: "#757575",
  border: "#E0E0E0",
  white: "#FFFFFF",
  danger: "#DC2626",
} as const;

export type AppColor = keyof typeof colors;