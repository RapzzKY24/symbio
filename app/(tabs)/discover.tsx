import { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import ListingCard from "../../src/components/ListingCard";
import { discoverListings } from "../../src/data/mock";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../../src/theme";

const FILTERS = ["Semua", "Plastik", "Logam", "Kertas", "B3"];

export default function Discover() {
  const router = useRouter();
  const [filter, setFilter] = useState("Semua");

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.wrapper}>
      <View style={styles.head}>
        <Text style={styles.title}>Jelajah Pasar</Text>
        <Text style={styles.sub}>Temukan bahan baku daur ulang dari 2.300+ pemasok</Text>
      </View>
      <View style={styles.searchRow}>
        <Pressable style={styles.searchBox} onPress={() => router.push("/search" as Parameters<typeof router.push>[0])}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <Text style={styles.searchText}>PET, besi, kayu...</Text>
        </Pressable>
        <Pressable style={styles.filterBtn} onPress={() => router.push("/search" as Parameters<typeof router.push>[0])}>
          <Ionicons name="options" size={20} color={colors.white} />
        </Pressable>
      </View>
      <View style={styles.chips}>
        {FILTERS.map((f) => (
          <Pressable key={f} style={[styles.chip, filter === f && styles.chipActive]} onPress={() => setFilter(f)}>
            <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.grid}>
        {discoverListings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} fillContainer onPress={() => router.push(`/listing/${listing.id}` as Parameters<typeof router.push>[0])} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, gap: spacing.xl6 },
  head: { gap: spacing.xs, paddingTop: spacing.md },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl6, letterSpacing: -0.5, color: colors.textPrimary },
  sub: { fontFamily: fonts.regular, fontSize: fontSize.lg, color: colors.textSecondary },
  searchRow: { flexDirection: "row", gap: spacing.lg },
  searchBox: { flex: 1, flexDirection: "row", alignItems: "center", gap: spacing.lg, backgroundColor: colors.surface, borderRadius: radii.lg, paddingHorizontal: spacing.xl3, paddingVertical: spacing.xl2 },
  searchText: { fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textMuted },
  filterBtn: { width: 50, height: 50, borderRadius: radii.lg, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center", ...shadow.button },
  chips: { flexDirection: "row", gap: spacing.md },
  chip: { paddingHorizontal: spacing.xl2, paddingVertical: spacing.lg, borderRadius: radii.pill, backgroundColor: colors.surface },
  chipActive: { backgroundColor: colors.primary },
  chipText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.textSecondary },
  chipTextActive: { color: colors.white },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xl },
});
