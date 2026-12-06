import React from "react";
import { StyleSheet, Text } from "react-native";
import { describeWeatherCode } from "../utils/weatherCode";

interface WeatherIconProps {
  code: number;
  size?: number;
}

export function WeatherIcon({ code, size = 28 }: WeatherIconProps) {
  const condition = describeWeatherCode(code);
  return (
    <Text
      style={{ fontSize: size, lineHeight: Math.round(size * 1.35), textAlign: "center" }}
      accessibilityLabel={condition.label}
      accessibilityRole="image"
    >
      {condition.icon}
    </Text>
  );
}
