import { View, Text, Image, StyleSheet } from "react-native";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../theme";
import { SearchResult } from "../data/types";

interface Props {
  result: SearchResult;
}

export default function SearchResultCard({ result }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: result.image }} style={styles.photo} />
      <View style={styles.mid}>
        <Text style={styles.name} numberOfLines={1}>{result.title}</Text>
        <Text style={styles.supplier} numberOfLines={1}>{result.company}</Text>
        <View style={styles.row}>
          <Text style={styles.rating}>{result.rating}</Text>
          <Text style={styles.reviews}>· {result.reviewCount} penilaian</Text>
          <Text style={styles.distance}>{result.distanceKm} km</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{`Rp ${result.pricePerKg}`}</Text>
          <View style={styles.co2Badge}>
            <Text style={styles.co2Text}>{result.badge}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xl,
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    ...shadow.card,
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: radii.md,
    backgroundColor: "#DCE6DF",
  },
  mid: {
    flex: 1,
    gap: 5,
  },
  name: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.xl2,
    color: colors.textPrimary,
  },
  supplier: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  rating: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.md,
    color: colors.danger,
  },
  reviews: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: colors.textMuted,
  },
  distance: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: colors.textMuted,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl3,
    color: colors.textPrimary,
  },
  co2Badge: {
    backgroundColor: colors.dangerSoft,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  co2Text: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.xs,
    color: colors.danger,
  },
});
