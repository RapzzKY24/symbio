import { View, Text, Image, StyleSheet } from "react-native";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../theme";
import { MyListing } from "../data/types";

interface Props {
  item: MyListing;
}

export default function MyListingCard({ item }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.photo} />
      <View style={styles.mid}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.views}>{item.views}</Text>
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
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    ...shadow.card,
  },
  photo: {
    width: 76,
    height: 76,
    borderRadius: radii.md,
    backgroundColor: "#DCE6DF",
  },
  mid: {
    flex: 1,
    gap: 5,
  },
  title: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.xl,
    color: colors.textPrimary,
  },
  price: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl2,
    color: colors.primary,
  },
  views: {
    fontFamily: fonts.regular,
    fontSize: fontSize.md,
    color: colors.textMuted,
  },
});
