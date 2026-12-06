import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useWeather } from "../../src/state/WeatherStore";
import { colors, radius, spacing } from "../../src/theme";
import { TemperatureUnit } from "../../src/models/weather";

const REFRESH_OPTIONS = [15, 30, 60, 120];
const UNIT_OPTIONS: TemperatureUnit[] = ["celsius", "fahrenheit"];

export default function SettingsScreen() {
  const { settings, updateSettings } = useWeather();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.sectionTitle}>Automatic refresh</Text>
      <View style={styles.card}>
        {REFRESH_OPTIONS.map((minutes) => {
          const active = settings.refreshIntervalMinutes === minutes;
          return (
            <Pressable
              key={minutes}
              style={[styles.optionRow, active && styles.optionRowActive]}
              onPress={() => void updateSettings({ refreshIntervalMinutes: minutes })}
              accessibilityRole="button"
            >
              <Text style={active ? styles.optionTextActive : styles.optionText}>
                Every {minutes} minutes
              </Text>
              {active ? <Text style={styles.checkmark}>✓</Text> : null}
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>Temperature unit</Text>
      <View style={styles.card}>
        {UNIT_OPTIONS.map((unit) => {
          const active = settings.temperatureUnit === unit;
          return (
            <Pressable
              key={unit}
              style={[styles.optionRow, active && styles.optionRowActive]}
              onPress={() => void updateSettings({ temperatureUnit: unit })}
              accessibilityRole="button"
            >
              <Text style={active ? styles.optionTextActive : styles.optionText}>
                {unit === "celsius" ? "Celsius (°C)" : "Fahrenheit (°F)"}
              </Text>
              {active ? <Text style={styles.checkmark}>✓</Text> : null}
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.note}>
        Data source: open-meteo.com · Places: nominatim.openstreetmap.org · The last forecast is cached locally and
        shown when you are offline.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingTop: spacing.lg + spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    overflow: "hidden",
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
  },
  optionRowActive: {
    backgroundColor: colors.surfaceAlt,
  },
  optionText: {
    color: colors.text,
    fontSize: 15,
  },
  optionTextActive: {
    color: colors.accent,
    fontSize: 15,
    fontWeight: "700",
  },
  checkmark: {
    color: colors.accent,
    fontWeight: "800",
  },
  note: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: spacing.lg,
    lineHeight: 18,
  },
});
