import { View, Text, StyleSheet } from "react-native";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../theme";
import { MatchResult } from "../data/types";

interface Props {
  match: MatchResult;
}

export default function MatchCard({ match }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.row1}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{match.name.slice(0, 1)}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>{match.name}</Text>
          <Text style={styles.type}>{match.type} • {match.city}</Text>
        </View>
        <View style={styles.percent}>
          <Text style={styles.percentText}>{match.percent}%</Text>
        </View>
      </View>
      <View style={styles.metrics}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{match.distanceKm}</Text>
          <Text style={styles.metricLabel}>Jarak</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{match.percent}%</Text>
          <Text style={styles.metricLabel}>Kecocokan</Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Kecocokan {match.percent}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.xl2,
    ...shadow.card,
  },
  row1: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xl,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl3,
    color: colors.primary,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.xl,
    color: colors.textPrimary,
  },
  type: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  percent: {
    width: 48,
    height: 48,
    borderRadius: radii.pill,
    borderWidth: 3,
    borderColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  percentText: {
    fontFamily: fonts.bold,
    fontSize: fontSize.lg,
    color: colors.accent,
  },
  metrics: {
    flexDirection: "row",
  },
  metric: {
    flex: 1,
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.xs,
    gap: spacing.xs,
  },
  metricValue: {
    fontFamily: fonts.bold,
    fontSize: fontSize.lg,
    color: colors.textPrimary,
  },
  metricLabel: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  footer: {
    alignItems: "center",
  },
  footerText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
});
