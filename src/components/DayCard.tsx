import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { DayForecast, TemperatureUnit } from "../models/weather";
import { Theme, useTheme } from "../theme";
import { dayLabel, formatTemperature } from "../utils/format";
import { describeWeatherCode } from "../utils/weatherCode";
import { WeatherIcon } from "./WeatherIcon";

interface DayCardProps {
  day: DayForecast;
  unit: TemperatureUnit;
  onPress?: () => void;
}

export function DayCard({ day, unit, onPress }: DayCardProps) {
  const theme = useTheme();
  const styles = createStyles(theme);
  const condition = describeWeatherCode(day.weatherCode);
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${dayLabel(day.date)}: ${condition.label}, ${formatTemperature(day.tempMin, unit)} to ${formatTemperature(day.tempMax, unit)}`}
    >
      <Text style={styles.day} numberOfLines={1}>
        {dayLabel(day.date)}
      </Text>
      <WeatherIcon code={day.weatherCode} size={24} />
      <Text style={styles.condition} numberOfLines={1}>
        {condition.label}
      </Text>
      <Text style={styles.precip}>💧{day.precipitationProbabilityMax}%</Text>
      <View style={styles.temps}>
        <Text style={styles.tempMin}>{formatTemperature(day.tempMin, unit)}</Text>
        <Text style={styles.tempMax}>{formatTemperature(day.tempMax, unit)}</Text>
      </View>
    </Pressable>
  );
}

function createStyles(theme: Theme) {
  const { colors, radius, spacing } = theme;
  return StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderRadius: radius.card,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm + 2,
      marginBottom: spacing.sm,
      gap: spacing.sm,
    },
    day: {
      flex: 1,
      color: colors.text,
      fontSize: 15,
      fontWeight: "600",
    },
    condition: {
      width: 84,
      color: colors.textMuted,
      fontSize: 11,
    },
    precip: {
      width: 52,
      color: colors.textMuted,
      fontSize: 12,
      textAlign: "right",
    },
    temps: {
      flexDirection: "row",
      gap: spacing.sm,
      width: 88,
      justifyContent: "flex-end",
    },
    tempMin: {
      color: colors.textMuted,
      fontSize: 15,
    },
    tempMax: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "700",
    },
  });
}
