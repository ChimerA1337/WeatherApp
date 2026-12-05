import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { WeatherProvider } from "../src/state/WeatherStore";
import { colors } from "../src/theme";

export default function RootLayout() {
  return (
    <WeatherProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="day/[date]"
          options={{
            headerShown: true,
            title: "Day details",
            headerStyle: { backgroundColor: colors.surface },
            headerTintColor: colors.text,
          }}
        />
      </Stack>
    </WeatherProvider>
  );
}
