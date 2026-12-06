import React, { createContext, useContext, useMemo } from "react";
import { useColorScheme } from "react-native";
import { ThemePreference } from "./models/weather";

const darkColors = {
  background: "#0b1220",
  surface: "#16202f",
  surfaceAlt: "#1e2a3d",
  border: "#2a3a52",
  text: "#e8eef7",
  textMuted: "#93a4bd",
  accent: "#4da3ff",
  danger: "#ff6b6b",
  warning: "#ffc857",
};

const lightColors = {
  background: "#f4f7fb",
  surface: "#ffffff",
  surfaceAlt: "#e9eff7",
  border: "#d8e0ea",
  text: "#101828",
  textMuted: "#5b6b7f",
  accent: "#2f7fe0",
  danger: "#d64545",
  warning: "#b97d10",
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
};

const radius = {
  card: 14,
  pill: 999,
};

const typography = {
  appTitle: { fontSize: 18, fontWeight: "800" as const },
  screenTitle: { fontSize: 20, fontWeight: "800" as const },
  sectionTitle: { fontSize: 15, fontWeight: "700" as const },
  body: { fontSize: 15, fontWeight: "400" as const },
  caption: { fontSize: 12, fontWeight: "400" as const },
};

const darkShadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 6,
  elevation: 4,
};

const lightShadow = {
  shadowColor: "#1a2b45",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius: 8,
  elevation: 2,
};

const darkTheme = { colors: darkColors, spacing, radius, typography, shadow: darkShadow };
const lightTheme = { colors: lightColors, spacing, radius, typography, shadow: lightShadow };

export type Theme = typeof darkTheme;

const ThemeContext = createContext<Theme>(darkTheme);

export function ThemeProvider({
  preference,
  children,
}: {
  preference: ThemePreference;
  children: React.ReactNode;
}) {
  const systemScheme = useColorScheme();
  const theme = useMemo<Theme>(() => {
    if (preference === "system") {
      return systemScheme === "light" ? lightTheme : darkTheme;
    }
    return preference === "light" ? lightTheme : darkTheme;
  }, [preference, systemScheme]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
