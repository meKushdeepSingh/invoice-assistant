import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors, FontSizes, FontWeights, Spacing } from "../constants/colors";

interface LogoProps {
  size?: "small" | "medium" | "large";
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = "medium",
  showText = true,
}) => {
  const logoSize = {
    small: 40,
    medium: 60,
    large: 80,
  }[size];

  const textSize = {
    small: FontSizes.lg,
    medium: FontSizes.xl,
    large: FontSizes.xxl,
  }[size];

  return (
    <View style={styles.container}>
      <View style={[styles.logoIcon, { width: logoSize, height: logoSize }]}>
        <Text style={[styles.logoIconText, { fontSize: logoSize * 0.4 }]}>
          IA
        </Text>
      </View>
      {showText && (
        <Text style={[styles.logoText, { fontSize: textSize }]}>
          Invoice Assistant
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  logoIcon: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  logoIconText: {
    color: Colors.textOnPrimary,
    fontWeight: FontWeights.bold,
  },
  logoText: {
    color: Colors.textPrimary,
    fontWeight: FontWeights.bold,
    textAlign: "center",
  },
});

