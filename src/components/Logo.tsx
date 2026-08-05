import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, fonts, fontSize, radii, spacing } from "../theme";

interface Props {
  size?: number;
}

export default function Logo({ size = 40 }: Props) {
  return (
    <View style={styles.container}>
      <View style={[styles.mark, { width: size, height: size, borderRadius: radii.sm }]}>
        <Ionicons name="leaf" size={size * 0.55} color={colors.white} />
      </View>
      <Text style={styles.wordmark}>Symbio</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.lg,
  },
  mark: {
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  wordmark: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl5,
    letterSpacing: -0.5,
    color: colors.textPrimary,
  },
});