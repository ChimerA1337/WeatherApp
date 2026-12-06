import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useWeather } from "../../src/state/WeatherStore";
import { EmptyView, ErrorView } from "../../src/components/StatusViews";
import { WeatherIcon } from "../../src/components/WeatherIcon";
import { Theme, useTheme } from "../../src/theme";
import { dayLabel, formatHour, formatTemperature } from "../../src/utils/format";
import { describeWeatherCode } from "../../src/utils/weatherCode";

export default function DayDetailScreen() {
  const { date } = useLocalSearchParams<{ date: string }>();
  const { state, settings, findDay } = useWeather();
  const theme = useTheme();
  const styles = createStyles(theme);
  const day = date ? findDay(date) : undefined;

  if (!day) {
    return (
      <View style={styles.container}>
        {state.error && !state.forecast ? (
          <ErrorView message={state.error.message} />
        ) : (
          <EmptyView icon="🗓️" message="No forecast data for this day yet. Search for a place first." />
        )}
      </View>
    );
  }

  const condition = describeWeatherCode(day.weatherCode);
  const unit = settings.temperatureUnit;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <WeatherIcon code={day.weatherCode} size={52} />
        <Text style={styles.dayTitle}>{dayLabel(day.date)}</Text>
        <Text style={styles.condition}>{condition.label}</Text>
        <View style={styles.tempRow}>
          <Text style={styles.tempMin}>{formatTemperature(day.tempMin, unit)}</Text>
          <Text style={styles.tempDash}>–</Text>
          <Text style={styles.tempMax}>{formatTemperature(day.tempMax, unit)}</Text>
        </View>
      </View>

      <View style={styles.statGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Precipitation</Text>
          <Text style={styles.statValue}>{day.precipitationProbabilityMax}%</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Max wind</Text>
          <Text style={styles.statValue}>{Math.round(day.windSpeedMax)} km/h</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Hourly detail</Text>
      {day.hourly.length === 0 ? (
        <Text style={styles.muted}>No hourly data for this day.</Text>
      ) : (
        day.hourly.map((hour) => {
          const hourCondition = describeWeatherCode(hour.weatherCode);
          return (
            <View key={hour.time} style={styles.hourRow}>
              <Text style={styles.hourTime}>{formatHour(hour.time)}</Text>
              <WeatherIcon code={hour.weatherCode} size={20} />
              <Text style={styles.hourCondition} numberOfLines={1}>
                {hourCondition.label}
              </Text>
              <Text style={styles.hourTemp}>{formatTemperature(hour.temperature, unit)}</Text>
              <Text style={styles.hourPrecip}>💧{hour.precipitationProbability}%</Text>
              <Text style={styles.hourWind}>💨{Math.round(hour.windSpeed)}</Text>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

function createStyles(theme: Theme) {
  const { colors, radius, spacing } = theme;
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: spacing.md,
      paddingBottom: spacing.lg,
    },
    headerCard: {
      alignItems: "center",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.card,
      padding: spacing.lg,
      gap: spacing.xs,
    },
    dayTitle: {
      color: colors.text,
      fontSize: 20,
      fontWeight: "800",
    },
    condition: {
      color: colors.textMuted,
      fontSize: 15,
    },
    tempRow: {
      flexDirection: "row",
      alignItems: "baseline",
      gap: spacing.sm,
      marginTop: spacing.sm,
    },
    tempMin: {
      color: colors.textMuted,
      fontSize: 22,
    },
    tempDash: {
      color: colors.textMuted,
      fontSize: 22,
    },
    tempMax: {
      color: colors.text,
      fontSize: 28,
      fontWeight: "800",
    },
    statGrid: {
      flexDirection: "row",
      gap: spacing.sm,
      marginTop: spacing.md,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.card,
      padding: spacing.md,
      alignItems: "center",
      gap: spacing.xs,
    },
    statLabel: {
      color: colors.textMuted,
      fontSize: 13,
    },
    statValue: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "700",
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "700",
      marginTop: spacing.lg,
      marginBottom: spacing.sm,
    },
    hourRow: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.card,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      marginBottom: spacing.xs + 2,
      gap: spacing.sm,
    },
    hourTime: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "600",
      width: 44,
    },
    hourCondition: {
      flex: 1,
      color: colors.textMuted,
      fontSize: 13,
    },
    hourTemp: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "700",
      width: 48,
      textAlign: "right",
    },
    hourPrecip: {
      color: colors.textMuted,
      fontSize: 12,
      width: 52,
      textAlign: "right",
    },
    hourWind: {
      color: colors.textMuted,
      fontSize: 12,
      width: 44,
      textAlign: "right",
    },
    muted: {
      color: colors.textMuted,
      fontSize: 14,
    },
  });
}
