import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../src/components/StatusBar";
import SearchResultCard from "../src/components/SearchResultCard";
import { searchResults } from "../src/data/mock";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../src/theme";

const CHIPS = ["Material", "Jarak", "Harga", "Kuantitas", "Terverifikasi"];

export default function Search() {
  const router = useRouter();
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.wrapper}>
      <StatusBar />
      <View style={styles.head}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={19} color={colors.textPrimary} />
        </Pressable>
        <View>
          <Text style={styles.title}>Cari Limbah</Text>
          <Text style={styles.sub}>Temukan material dari 1.240+ penjual</Text>
        </View>
      </View>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <Text style={styles.searchText}>Cari material, limbah, atau lokasi...</Text>
        <Pressable style={styles.filterBtn}>
          <Ionicons name="options" size={18} color={colors.white} />
        </Pressable>
      </View>
      <View style={styles.chips}>
        {CHIPS.map((c, i) => (
          <Pressable key={c} style={[styles.chip, i === 0 && styles.chipActive]}>
            <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{c}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.resultsRow}>
        <Text style={styles.resultsCount}>24 hasil ditemukan</Text>
        <Text style={styles.sortBy}>Terdekat ▾</Text>
      </View>
      <View style={styles.list}>
        {searchResults.map((r) => (
          <SearchResultCard key={r.id} result={r} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { padding: spacing.xl5, gap: spacing.xl3 },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.xl3 },
  backBtn: { width: 42, height: 42, borderRadius: radii.md, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl6, letterSpacing: -0.5, color: colors.textPrimary },
  sub: { fontFamily: fonts.regular, fontSize: fontSize.lg, color: colors.textSecondary },
  searchBar: { flexDirection: "row", alignItems: "center", gap: spacing.lg, backgroundColor: colors.white, borderRadius: radii.xl, paddingHorizontal: spacing.xl2, paddingVertical: spacing.xl2, borderWidth: 1, borderColor: colors.border, ...shadow.card },
  searchText: { flex: 1, fontFamily: fonts.regular, fontSize: fontSize.lg, color: colors.textMuted },
  filterBtn: { width: 38, height: 38, borderRadius: radii.sm, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  chip: { paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, borderRadius: radii.pill, backgroundColor: colors.surface },
  chipActive: { backgroundColor: colors.primary },
  chipText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.textSecondary },
  chipTextActive: { color: colors.white },
  resultsRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  resultsCount: { fontFamily: fonts.regular, fontSize: fontSize.lg, color: colors.textSecondary },
  sortBy: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.primary },
  list: { gap: spacing.xl },
});
