import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { Theme, useTheme } from "../theme";

export function LoadingView({ message = "Loading forecast…" }: { message?: string }) {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={theme.colors.accent} />
      <Text style={styles.muted}>{message}</Text>
    </View>
  );
}

export function ErrorView({ message, onRetry }: { message: string; onRetry?: () => void }) {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.center}>
      <Text style={styles.emoji}>🌥️</Text>
      <Text style={styles.errorText}>{message}</Text>
      {onRetry ? (
        <Pressable style={styles.button} onPress={onRetry} accessibilityRole="button">
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function EmptyView({ message, icon = "🌤️" }: { message: string; icon?: string }) {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.center}>
      <Text style={styles.emoji}>{icon}</Text>
      <Text style={styles.muted}>{message}</Text>
    </View>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.banner}>
      <Text style={styles.bannerText}>{message}</Text>
    </View>
  );
}

function createStyles(theme: Theme) {
  const { colors, radius, spacing } = theme;
  return StyleSheet.create({
    center: {
      alignItems: "center",
      justifyContent: "center",
      padding: spacing.lg,
      gap: spacing.sm,
    },
    muted: {
      color: colors.textMuted,
      fontSize: 14,
      textAlign: "center",
    },
    emoji: {
      fontSize: 40,
    },
    errorText: {
      color: colors.text,
      fontSize: 15,
      textAlign: "center",
    },
    button: {
      marginTop: spacing.sm,
      backgroundColor: colors.accent,
      borderRadius: radius.pill,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
    },
    buttonText: {
      color: "#ffffff",
      fontWeight: "700",
    },
    banner: {
      backgroundColor: colors.surfaceAlt,
      borderColor: colors.warning,
      borderWidth: 1,
      borderRadius: radius.card,
      padding: spacing.sm + 2,
      marginBottom: spacing.md,
    },
    bannerText: {
      color: colors.warning,
      fontSize: 13,
      textAlign: "center",
    },
  });
}
