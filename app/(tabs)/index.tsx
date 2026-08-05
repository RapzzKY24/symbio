import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../../src/components/StatusBar";
import Logo from "../../src/components/Logo";
import ListingCard from "../../src/components/ListingCard";
import { listings, categories } from "../../src/data/mock";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../../src/theme";

export default function Home() {
  const router = useRouter();
  const featured = listings.slice(0, 2);

  return (
    <View style={styles.screen}>
      <StatusBar />
      <ScrollView contentContainerStyle={styles.wrapper}>
        <View style={styles.header}>
          <Logo size={36} />
          <Pressable style={styles.iconBtn} onPress={() => router.push("/notifications" as Parameters<typeof router.push>[0])}>
            <Ionicons name="notifications" size={20} color={colors.textPrimary} />
          </Pressable>
        </View>
        <Pressable style={styles.search} onPress={() => router.push("/search" as Parameters<typeof router.push>[0])}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <Text style={styles.searchText}>Cari limbah, material, atau vendor...</Text>
        </Pressable>
        <View style={styles.hero}>
          <View style={styles.heroLeft}>
            <Text style={styles.heroTitle}>Limbah jadi sumber daya</Text>
            <Text style={styles.heroSub}>128,4 ton berhasil didaur ulang</Text>
            <View style={styles.heroChip}>
              <Text style={styles.heroChipText}>Pelajari dampak →</Text>
            </View>
          </View>
          <Ionicons name="leaf" size={64} color="rgba(255,255,255,0.35)" />
        </View>
        <View style={styles.categoryRow}>
          {categories.map((cat) => (
            <Pressable key={cat.id} style={styles.category}>
              <Ionicons name={cat.icon as any} size={16} color={colors.primary} />
              <Text style={styles.categoryText}>{cat.name}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Listing Terbaru</Text>
            <Text style={styles.sectionLink} onPress={() => router.push("/discover" as Parameters<typeof router.push>[0])}>Lihat semua</Text>
          </View>
          <View style={styles.grid}>
            {featured.map((listing) => (
              <ListingCard key={listing.id} listing={listing} fillContainer onPress={() => router.push(`/listing/${listing.id}` as Parameters<typeof router.push>[0])} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, gap: spacing.xl7, paddingBottom: spacing.xl6 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: spacing.md },
  iconBtn: { width: 40, height: 40, borderRadius: radii.pill, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  search: {
    flexDirection: "row", alignItems: "center", gap: spacing.lg,
    backgroundColor: colors.surface, borderRadius: radii.lg, paddingVertical: spacing.xl2, paddingHorizontal: spacing.xl3,
  },
  searchText: { fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textMuted },
  hero: {
    flexDirection: "row", alignItems: "center", gap: spacing.lg,
    backgroundColor: colors.primary, borderRadius: radii.xl3, padding: spacing.xl5, ...shadow.button,
  },
  heroLeft: { flex: 1, gap: spacing.sm },
  heroTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl4, color: colors.white },
  heroSub: { fontFamily: fonts.regular, fontSize: fontSize.md, color: "rgba(255,255,255,0.85)" },
  heroChip: { alignSelf: "flex-start", backgroundColor: "rgba(255,255,255,0.15)", borderRadius: radii.pill, paddingHorizontal: spacing.xl, paddingVertical: spacing.sm, marginTop: spacing.sm },
  heroChipText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.white },
  categoryRow: { flexDirection: "row", gap: spacing.lg },
  category: {
    flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.sm,
    backgroundColor: colors.primarySoft, borderRadius: radii.pill, paddingVertical: spacing.lg, paddingHorizontal: spacing.xl,
  },
  categoryText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.primary },
  section: { gap: spacing.xl2 },
  sectionHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.textPrimary },
  sectionLink: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.primary },
  grid: { flexDirection: "row", gap: spacing.xl },
});
