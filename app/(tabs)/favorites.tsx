import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useWeather } from "../../src/state/WeatherStore";
import { EmptyView } from "../../src/components/StatusViews";
import { colors, radius, spacing } from "../../src/theme";
import { GeoResult } from "../../src/models/weather";

export default function FavoritesScreen() {
  const router = useRouter();
  const { favorites, toggleFavorite, searchCoordinates } = useWeather();

  const openFavorite = (fav: GeoResult) => {
    void searchCoordinates(String(fav.latitude), String(fav.longitude));
    router.push("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favorite places</Text>
      <FlatList
        data={favorites}
        keyExtractor={(fav) => fav.placeId}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyView message="No favorites yet. Mark a place with the ♡ button on the search screen to find it here quickly." />
        }
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => openFavorite(item)} accessibilityRole="button">
            <View style={styles.rowText}>
              <Text style={styles.placeName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.coords} numberOfLines={1}>
                {item.country ? `${item.country} · ` : ""}
                {item.latitude.toFixed(3)}, {item.longitude.toFixed(3)}
              </Text>
            </View>
            <Pressable
              style={styles.removeButton}
              onPress={() => void toggleFavorite(item)}
              accessibilityRole="button"
              accessibilityLabel={`Remove ${item.name} from favorites`}
            >
              <Text style={styles.removeText}>Remove</Text>
            </Pressable>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: spacing.lg + spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  listContent: {
    padding: spacing.md,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  placeName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  coords: {
    color: colors.textMuted,
    fontSize: 13,
  },
  removeButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs + 2,
  },
  removeText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: "600",
  },
});
