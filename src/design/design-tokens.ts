// Design Tokens - Centralized design system constants

// ============================================================================
// COLORS
// ============================================================================

export const Colors = {
  // Primary Colors
  primary: "#428bca",
  primaryDark: "#013364",
  primaryLight: "#2196F3",

  // Secondary Colors
  secondary: "#428bca",
  secondaryDark: "#013364",

  // Success Colors
  success: "#27ae60",
  successLight: "#4CAF50",
  successDark: "#2ecc71",
  // Optional accent for success tints
  successAccent: "#33cc66",

  // Warning Colors
  warning: "#f39c12",
  warningLight: "#FF9800",
  warningDark: "#e67e22",
  // Optional amber variant if needed
  warningAmber: "#ffc107",

  // Error Colors
  error: "#e74c3c",
  errorLight: "#f44336",
  errorDark: "#c0392b",

  // Info Colors
  info: "#3498db",
  infoLight: "#5dade2",

  // Neutral Colors
  white: "#ffffff",
  black: "#000000",
  gray: {
    50: "#f9f9f9",
    100: "#f5f5f5",
    200: "#eeeeee",
    300: "#e0e0e0",
    400: "#bdbdbd",
    500: "#9e9e9e",
    600: "#757575",
    700: "#616161",
    800: "#424242",
    900: "#212121",
  },
  slate: {
    400: "#94a3b8",
    700: "#334155",
  },

  // Background Colors
  background: {
    primary: "#013364",
    secondary: "#2c3e50",
    tertiary: "#34495e",
    light: "#ffffff",
    dark: "#333333",
    overlay: "#f0f0f0",
  },

  // Text Colors
  text: {
    primary: "#013364",
    secondary: "#cbcaca",
    white: "#ffffff",
    black: "#000000",
    muted: "#95a5a6",
  },

  // Border Colors
  border: {
    primary: "#428bca",
    secondary: "#cbcaca",
    white: "#ffffff",
    success: "#4CAF50",
    error: "#e74c3c",
  },

  // Status Colors
  status: {
    playing: "#27ae60",
    paused: "#e74c3c",
    muted: "#e74c3c",
    unmuted: "#27ae60",
  },

  // Item & Rarity Colors
  rarity: {
    common: "#6B7280",
    uncommon: "#10B981",
    rare: "#3B82F6",
    epic: "#428bca",
    legendary: "#F59E0B",
  },

  // Item UI Colors
  item: {
    cardBg: "#ffffff",
    cardBorder: "#e0e0e0",
    text: "#013364",
    textMuted: "#cbcaca",
    success: "#23C55E",
    // Accent link/selection blue
    accent: "#428bca",
  },

  // Platform/common utility colors
  gold: "#FFD700",
  disabled: "#607D8B",

  // Overlays
  overlay: {
    medium: "rgba(0,0,0,0.6)",
    backdrop: "rgba(0,0,0,0.8)",
    heavy: "rgba(0,0,0,0.9)",
  },

  // Common translucent whites for surfaces
  translucent: {
    white5: "rgba(255, 255, 255, 0.05)",
    white6: "rgba(255, 255, 255, 0.06)",
    white8: "rgba(255, 255, 255, 0.08)",
    white10: "rgba(255, 255, 255, 0.1)",
    white20: "rgba(255, 255, 255, 0.2)",
    white30: "rgba(255, 255, 255, 0.3)",
  },

  // Primary tints
  tint: {
    primary85: "rgba(66, 139, 202, 0.85)",
    blue16: "rgba(59,130,246,0.16)",
    accentBlue15: "rgba(103,161,255,0.15)",
  },

  // Deep indigo accent color
  indigo: "#5B21B6",
} as const

// ============================================================================
// STAT COLORS
// ============================================================================

export const StatColors = {
  money: "#2ecc71",          // green (match existing)
  criminality: "#e74c3c",    // red (match existing)
  voters: "#3498db",         // blue
} as const

// ============================================================================
// TYPOGRAPHY
// ============================================================================

export const Typography = {
  // Font Sizes
  fontSize: {
    xs: 10,
    sm: 12,
    base: 14,
    md: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 28,
    "4xl": 32,
    "5xl": 50,
  },

  // Font Weights
  fontWeight: {
    normal: "normal" as const,
    bold: "bold" as const,
    "600": "600" as const,
    "700": "700" as const,
    "800": "800" as const,
  },

  // Line Heights
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },

  // Typography variants
  h1: { fontSize: 32, fontWeight: "800" as const, letterSpacing: 0.2 },
  h2: { fontSize: 18, fontWeight: "700" as const },
  h3: { fontSize: 16, fontWeight: "700" as const },
  body: { fontSize: 14, fontWeight: "600" as const },
  caption: { fontSize: 12, fontWeight: "600" as const },
} as const

// ============================================================================
// SPACING
// ============================================================================

export const Spacing = {
  // Base spacing unit (4px)
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  "2xl": 30,
  "3xl": 40,
  "4xl": 50,

  // Padding
  padding: {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    "2xl": 30,
    "3xl": 40,
  },

  // Margins
  margin: {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    "2xl": 30,
    "3xl": 40,
  },
} as const

// ============================================================================
// BORDER RADIUS
// ============================================================================

export const BorderRadius = {
  none: 0,
  sm: 3,
  base: 4,
  md: 8,
  lg: 10,
  xl: 12,
  "2xl": 15,
  "3xl": 20,
  "4xl": 25,
  "5xl": 30,
  full: 9999,
  pill: 999,
} as const

// ============================================================================
// ITEM LAYOUT
// ============================================================================

export const ItemLayout = {
  minTap: 44,
  gridGap: 8,
  cardMinWidth: 140,
  cardAspect: 1.18,
} as const

// ============================================================================
// SHADOWS
// ============================================================================

export const Shadows = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  card: {
    elevation: 4,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
} as const

// ============================================================================
// LAYOUT
// ============================================================================

export const Layout = {
  // Screen dimensions
  screen: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  // Component dimensions
  button: {
    height: 50,
    minWidth: 50,
  },

  // Modal dimensions
  modal: {
    borderRadius: 16,
    padding: 28,
    minWidth: 280,
  },
} as const

// ============================================================================
// OPACITY
// ============================================================================

export const Opacity = {
  disabled: 0.7,
  active: 0.8,
  hover: 0.9,
} as const

// ============================================================================
// ANIMATION
// ============================================================================

export const Animation = {
  duration: {
    fast: 200,
    normal: 400,
    slow: 600,
  },

  easing: {
    ease: "ease" as const,
    easeIn: "ease-in" as const,
    easeOut: "ease-out" as const,
    easeInOut: "ease-in-out" as const,
  },
} as const

// ============================================================================
// Z-INDEX
// ============================================================================

export const ZIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
  overlay: 20,
} as const

// ============================================================================
// EXPORT ALL TOKENS
// ============================================================================

export const DesignTokens = {
  Colors,
  StatColors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  Layout,
  Animation,
  ItemLayout,
  ZIndex,
  Opacity,
} as const

export default DesignTokens
