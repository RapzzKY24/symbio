import { View, Text, Pressable, Image, StyleSheet } from "react-native";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../theme";
import { formatPrice } from "../lib/format";
import { Listing } from "../data/types";

interface Props {
  listing: Listing;
  onPress?: () => void;
  fillContainer?: boolean;
}

export default function ListingCard({ listing, onPress, fillContainer }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, fillContainer && { flex: 1 }]}
    >
      <View style={styles.imageBox}>
        <Image source={{ uri: listing.image }} style={styles.image} />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{listing.category}</Text>
        </View>
      </View>
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>{listing.title}</Text>
        <Text style={styles.company} numberOfLines={1}>{listing.company}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(listing.pricePerKg)}</Text>
          <Text style={styles.unit}>/ kg</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
    ...shadow.card,
  },
  imageBox: {
    height: 122,
    backgroundColor: "#DCE6DF",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  badge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: colors.iconBadgeBg,
    borderRadius: radii.pill,
    paddingVertical: 6,
    paddingHorizontal: 9,
  },
  badgeText: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.xs,
    color: colors.primaryDark,
  },
  body: {
    padding: spacing.xl,
    gap: spacing.sm,
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.xl,
    color: colors.textPrimary,
    lineHeight: 18,
  },
  company: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    paddingTop: 2,
  },
  price: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl2,
    color: colors.primary,
  },
  unit: {
    fontFamily: fonts.regular,
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
});
