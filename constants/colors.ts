export const Colors = {
  // Primary Colors - Fintech Blue Theme
  primary: "#1E40AF", // Deep Blue
  primaryLight: "#3B82F6", // Blue
  primaryDark: "#1E3A8A", // Dark Blue

  // Secondary Colors
  secondary: "#10B981", // Emerald Green (Success)
  secondaryLight: "#34D399",
  secondaryDark: "#059669",

  // Neutral Colors
  white: "#FFFFFF",
  black: "#000000",
  gray50: "#F9FAFB",
  gray100: "#F3F4F6",
  gray200: "#E5E7EB",
  gray300: "#D1D5DB",
  gray400: "#9CA3AF",
  gray500: "#6B7280",
  gray600: "#4B5563",
  gray700: "#374151",
  gray800: "#1F2937",
  gray900: "#111827",

  // Status Colors
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
  info: "#3B82F6",

  // Background Colors
  background: "#FFFFFF",
  backgroundSecondary: "#F9FAFB",
  surface: "#FFFFFF",
  surfaceSecondary: "#F3F4F6",

  // Text Colors
  textPrimary: "#111827",
  textSecondary: "#6B7280",
  textTertiary: "#9CA3AF",
  textOnPrimary: "#FFFFFF",
  textOnDark: "#FFFFFF",

  // Border Colors
  border: "#E5E7EB",
  borderLight: "#F3F4F6",
  borderDark: "#D1D5DB",

  // Input Colors
  inputBackground: "#FFFFFF",
  inputBorder: "#D1D5DB",
  inputBorderFocus: "#3B82F6",
  inputPlaceholder: "#9CA3AF",

  // Button Colors
  buttonPrimary: "#1E40AF",
  buttonPrimaryHover: "#1E3A8A",
  buttonSecondary: "#F3F4F6",
  buttonSecondaryHover: "#E5E7EB",
  buttonDisabled: "#D1D5DB",

  // Shadow Colors
  shadowLight: "rgba(0, 0, 0, 0.05)",
  shadowMedium: "rgba(0, 0, 0, 0.1)",
  shadowDark: "rgba(0, 0, 0, 0.15)",
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
} as const;

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  full: 9999,
} as const;

export const FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const FontWeights = {
  normal: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
  bold: "700" as const,
};







