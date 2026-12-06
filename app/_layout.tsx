import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { WeatherProvider, useWeather } from "../src/state/WeatherStore";
import { ThemeProvider, useTheme } from "../src/theme";

function ThemedApp() {
  const { settings } = useWeather();
  const theme = useTheme();
  return (
    <ThemeProvider preference={settings.themePreference}>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="day/[date]"
          options={{
            headerShown: true,
            title: "Day details",
            headerStyle: { backgroundColor: theme.colors.surface },
            headerTintColor: theme.colors.text,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <WeatherProvider>
      <ThemedApp />
    </WeatherProvider>
  );
}
