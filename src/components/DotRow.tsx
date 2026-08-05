import { View, StyleSheet } from "react-native";
import { colors, spacing } from "../theme";

interface Props {
  active: number;
  total?: number;
}

export default function DotRow({ active, total = 3 }: Props) {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={[styles.dot, { backgroundColor: i === active ? colors.primary : colors.inactiveDot }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing.md,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 999,
  },
});