import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, fonts, fontSize, spacing } from "../theme";

export default function StatusBar() {
  return (
    <View style={styles.container}>
      <Text style={styles.time}>09:41</Text>
      <View style={styles.right}>
        <Ionicons name="cellular" size={16} color={colors.textPrimary} />
        <Ionicons name="wifi" size={16} color={colors.textPrimary} />
        <Ionicons name="battery-full" size={18} color={colors.textPrimary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 62,
    paddingHorizontal: spacing.xl7,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  time: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.xl2,
    color: colors.textPrimary,
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
});