import React, { useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useWeather } from "../../src/state/WeatherStore";
import { DayCard } from "../../src/components/DayCard";
import { EmptyView, ErrorBanner, ErrorView, LoadingView } from "../../src/components/StatusViews";
import { WeatherIcon } from "../../src/components/WeatherIcon";
import { Theme, useTheme } from "../../src/theme";
import { formatHour, formatTemperature, isValidLatitude, isValidLongitude } from "../../src/utils/format";
import { describeWeatherCode } from "../../src/utils/weatherCode";

export default function SearchScreen() {
  const router = useRouter();
  const theme = useTheme();
  const styles = createStyles(theme);
  const { state, settings, search, searchCoordinates, refresh, lastPlace, isFavorite, toggleFavorite } =
    useWeather();
  const { width } = useWindowDimensions();
  const isLandscape = width > 500;
  const insets = useSafeAreaInsets();

  const [place, setPlace] = useState("");
  const [mode, setMode] = useState<"place" | "coords">("place");
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [coordError, setCoordError] = useState<string | null>(null);

  const { status, forecast, error } = state;

  const onSearchPlace = () => {
    if (place.trim().length === 0) return;
    void search(place);
  };

  const onSearchCoords = () => {
    if (!isValidLatitude(lat) || !isValidLongitude(lon)) {
      setCoordError("Enter latitude (-90..90) and longitude (-180..180) as decimal numbers.");
      return;
    }
    setCoordError(null);
    void searchCoordinates(lat, lon);
  };

  const today = forecast?.days[0];
  const condition = forecast ? describeWeatherCode(forecast.current.weatherCode) : null;

  const topBar = (
    <View style={[styles.topBar, { paddingTop: insets.top + theme.spacing.sm }]}>
      <View style={styles.titleRow}>
        <Text style={[styles.appTitle, theme.typography.appTitle]}>Weather</Text>
        <View style={styles.segmented}>
          <Pressable
            style={[styles.segment, mode === "place" && styles.segmentActive]}
            onPress={() => setMode("place")}
          >
            <Text style={mode === "place" ? styles.segmentTextActive : styles.segmentText}>Place</Text>
          </Pressable>
          <Pressable
            style={[styles.segment, mode === "coords" && styles.segmentActive]}
            onPress={() => setMode("coords")}
          >
            <Text style={mode === "coords" ? styles.segmentTextActive : styles.segmentText}>Coords</Text>
          </Pressable>
        </View>
      </View>

      {mode === "place" ? (
        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Search for a city…"
            placeholderTextColor={theme.colors.textMuted}
            value={place}
            onChangeText={setPlace}
            onSubmitEditing={onSearchPlace}
            returnKeyType="search"
            autoCapitalize="words"
          />
          <Pressable style={styles.goButton} onPress={onSearchPlace} accessibilityRole="button">
            <Text style={styles.goButtonText}>Search</Text>
          </Pressable>
        </View>
      ) : (
        <View>
          <View style={styles.searchRow}>
            <TextInput
              style={[styles.input, styles.coordInput]}
              placeholder="Latitude"
              placeholderTextColor={theme.colors.textMuted}
              value={lat}
              onChangeText={setLat}
              keyboardType="numeric"
            />
            <TextInput
              style={[styles.input, styles.coordInput]}
              placeholder="Longitude"
              placeholderTextColor={theme.colors.textMuted}
              value={lon}
              onChangeText={setLon}
              keyboardType="numeric"
              onSubmitEditing={onSearchCoords}
              returnKeyType="search"
            />
            <Pressable style={styles.goButton} onPress={onSearchCoords} accessibilityRole="button">
              <Text style={styles.goButtonText}>Go</Text>
            </Pressable>
          </View>
          {coordError ? <Text style={styles.coordError}>{coordError}</Text> : null}
        </View>
      )}
    </View>
  );

  const header = (
    <View>
      {error ? <ErrorBanner message={error.message} /> : null}

      {forecast && condition ? (
        <View style={[styles.currentCard, theme.shadow, isLandscape && styles.currentCardLandscape]}>
          <View style={styles.currentMain}>
            <Text style={styles.placeName} numberOfLines={1}>
              {forecast.placeName}
            </Text>
            <Text style={styles.currentTemp}>
              {formatTemperature(forecast.current.temperature, settings.temperatureUnit)}
            </Text>
            <Text style={styles.currentCondition}>
              {condition.icon} {condition.label} · Wind {Math.round(forecast.current.windSpeed)} km/h
            </Text>
            <Text style={styles.fetchedAt}>
              Updated{" "}
              {new Date(forecast.fetchedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </Text>
          </View>
          <WeatherIcon code={forecast.current.weatherCode} size={56} />
          {lastPlace ? (
            <Pressable
              style={styles.favButton}
              onPress={() => void toggleFavorite(lastPlace)}
              accessibilityRole="button"
              accessibilityLabel={isFavorite(lastPlace.placeId) ? "Remove from favorites" : "Add to favorites"}
            >
              <Ionicons
                name={isFavorite(lastPlace.placeId) ? "heart" : "heart-outline"}
                size={26}
                color={isFavorite(lastPlace.placeId) ? "#ff6b8a" : theme.colors.textMuted}
              />
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {forecast && today && today.hourly.length > 0 ? (
        <View style={styles.hourlySection}>
          <Text style={styles.sectionTitle}>Today, hour by hour</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {today.hourly.map((hour) => (
              <View key={hour.time} style={styles.hourCell}>
                <Text style={styles.hourTime}>{formatHour(hour.time)}</Text>
                <WeatherIcon code={hour.weatherCode} size={20} />
                <Text style={styles.hourTemp}>
                  {formatTemperature(hour.temperature, settings.temperatureUnit)}
                </Text>
                <Text style={styles.hourPrecip}>💧{hour.precipitationProbability}%</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      ) : null}

      {forecast ? <Text style={styles.sectionTitle}>7-day forecast</Text> : null}
    </View>
  );

  return (
    <View style={styles.container}>
      {topBar}
      <FlatList
        data={forecast?.days ?? []}
        keyExtractor={(day) => day.date}
        renderItem={({ item }) => (
          <DayCard
            day={item}
            unit={settings.temperatureUnit}
            onPress={() => router.push(`/day/${item.date}`)}
          />
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={
          status === "loading" ? (
            <LoadingView />
          ) : error && !forecast ? (
            <ErrorView message={error.message} onRetry={() => void refresh()} />
          ) : (
            <EmptyView
              icon="🔭"
              message="Search for a city or enter coordinates to see the current weather and a 7-day forecast."
            />
          )
        }
        contentContainerStyle={styles.listContent}
        refreshing={status === "loading" && forecast !== null}
        onRefresh={() => void refresh()}
      />
    </View>
  );
}

function createStyles(theme: Theme) {
  const { colors, radius, spacing, typography } = theme;
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    topBar: {
      backgroundColor: colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      paddingHorizontal: spacing.md,
      paddingBottom: spacing.sm,
    },
    titleRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: spacing.sm,
    },
    appTitle: {
      color: colors.text,
    },
    listContent: {
      padding: spacing.md,
      paddingBottom: spacing.lg,
    },
    searchRow: {
      flexDirection: "row",
      gap: spacing.sm,
      marginBottom: spacing.sm,
    },
    segmented: {
      flexDirection: "row",
      backgroundColor: colors.background,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: colors.border,
      overflow: "hidden",
    },
    segment: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    segmentActive: {
      backgroundColor: colors.accent,
    },
    segmentText: {
      color: colors.textMuted,
      fontWeight: "600",
    },
    segmentTextActive: {
      color: "#ffffff",
      fontWeight: "700",
    },
    input: {
      flex: 1,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.card,
      color: colors.text,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm + 2,
      fontSize: 15,
    },
    coordInput: {
      flex: 0.8,
    },
    goButton: {
      backgroundColor: colors.accent,
      borderRadius: radius.card,
      paddingHorizontal: spacing.md,
      justifyContent: "center",
    },
    goButtonText: {
      color: "#ffffff",
      fontWeight: "700",
    },
    coordError: {
      color: colors.danger,
      fontSize: 13,
      marginBottom: spacing.sm,
    },
    currentCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surfaceAlt,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.card,
      padding: spacing.md,
      marginTop: spacing.sm,
      marginBottom: spacing.md,
    },
    currentCardLandscape: {
      alignSelf: "flex-start",
      minWidth: 320,
    },
    currentMain: {
      flex: 1,
      gap: 2,
    },
    placeName: {
      color: colors.text,
      fontSize: 17,
      fontWeight: "700",
    },
    currentTemp: {
      color: colors.text,
      fontSize: 44,
      fontWeight: "800",
    },
    currentCondition: {
      color: colors.textMuted,
      fontSize: 14,
    },
    fetchedAt: {
      color: colors.textMuted,
      fontSize: 12,
      marginTop: 2,
    },
    hourlySection: {
      marginBottom: spacing.md,
    },
    sectionTitle: {
      color: colors.text,
      ...typography.sectionTitle,
      marginBottom: spacing.sm,
    },
    hourCell: {
      alignItems: "center",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.card,
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: spacing.sm,
      marginRight: spacing.sm,
      gap: 2,
    },
    hourTime: {
      color: colors.textMuted,
      fontSize: 12,
    },
    hourTemp: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "700",
    },
    hourPrecip: {
      color: colors.textMuted,
      fontSize: 11,
    },
    favButton: {
      padding: spacing.xs,
      marginLeft: spacing.sm,
      backgroundColor: "transparent",
    },
  });
}
