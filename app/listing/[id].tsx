import { View, Text, ScrollView, Image, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import StatusBar from "../../src/components/StatusBar";
import Button from "../../src/components/Button";
import { listings } from "../../src/data/mock";
import { formatPrice } from "../../src/lib/format";
import { colors, fonts, fontSize, radii, spacing } from "../../src/theme";

export default function ListingDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const listing = listings.find((l) => l.id === id) ?? listings[0];

  return (
    <View style={styles.screen}>
      <StatusBar />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <Pressable style={styles.roundBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={19} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.topTitle}>Detail Listing</Text>
          <Pressable style={styles.roundBtn}>
            <Ionicons name="share-outline" size={19} color={colors.textPrimary} />
          </Pressable>
        </View>
        <View style={styles.hero}>
          <Image source={{ uri: listing.image }} style={styles.heroImage} />
          <View style={styles.catBadge}>
            <Text style={styles.catBadgeText}>Plastik • PET</Text>
          </View>
          <View style={styles.heartBtn}>
            <Ionicons name="heart" size={18} color={colors.danger} />
          </View>
        </View>
        <View style={styles.body}>
          <View style={styles.sellerRow}>
            <View style={styles.sellerAvatar}>
              <Ionicons name="business" size={20} color={colors.primary} />
            </View>
            <View style={styles.sellerInfo}>
              <Text style={styles.sellerName}>{listing.company}</Text>
              <Text style={styles.sellerMeta}>Produsen • Terverifikasi</Text>
            </View>
            <Text style={styles.follow}>Ikuti</Text>
          </View>
          <View style={styles.titleBlock}>
            <Text style={styles.title}>{listing.title}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.price}>{formatPrice(listing.pricePerKg)}</Text>
              <Text style={styles.unit}>/ kg</Text>
            </View>
          </View>
          <View style={styles.specs}>
            <View style={styles.spec}><Text style={styles.specValue}>5 ton</Text><Text style={styles.specLabel}>Min. order</Text></View>
            <View style={styles.spec}><Text style={styles.specValue}>Semarang</Text><Text style={styles.specLabel}>Lokasi</Text></View>
            <View style={styles.spec}><Text style={styles.specValue}>Karungan</Text><Text style={styles.specLabel}>Kemasan</Text></View>
          </View>
          <View style={styles.descBlock}>
            <Text style={styles.descTitle}>Deskripsi</Text>
            <Text style={styles.descBody}>PET cacah bersih hasil sortir pabrik, bebas label & kontaminan. Tersedia pengiriman rutin setiap minggu dengan sertifikat daur ulang.</Text>
          </View>
          <View style={styles.impact}>
            <View style={styles.impactIcon}>
              <Ionicons name="leaf" size={20} color={colors.primary} />
            </View>
            <View style={styles.impactText}>
              <Text style={styles.impactTitle}>−12,4 kg CO₂</Text>
              <Text style={styles.impactSub}>dengan membeli material ini</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.cta}>
        <Button label="Tawar" variant="outline" onPress={() => router.push("/transaction-request" as Parameters<typeof router.push>[0])} style={styles.tawar} />
        <Button label="Hubungi Penjual" icon="chatbubble" onPress={() => router.push("/chat/ch1" as Parameters<typeof router.push>[0])} style={styles.hub} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6 },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: spacing.xl2 },
  roundBtn: { width: 42, height: 42, borderRadius: radii.md, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  topTitle: { fontFamily: fonts.semibold, fontSize: fontSize.xl3, color: colors.textPrimary },
  hero: { height: 240, borderRadius: radii.xl3, overflow: "hidden" },
  heroImage: { width: "100%", height: "100%" },
  catBadge: { position: "absolute", top: 12, left: 12, backgroundColor: colors.iconBadgeBg, borderRadius: radii.pill, paddingHorizontal: spacing.xl, paddingVertical: spacing.md },
  catBadgeText: { fontFamily: fonts.semibold, fontSize: fontSize.sm, color: colors.primaryDark },
  heartBtn: { position: "absolute", top: 12, right: 12, width: 40, height: 40, borderRadius: radii.pill, backgroundColor: colors.iconBadgeBg, alignItems: "center", justifyContent: "center" },
  body: { gap: spacing.xl3 },
  sellerRow: { flexDirection: "row", alignItems: "center", gap: spacing.xl, paddingTop: spacing.xl3 },
  sellerAvatar: { width: 44, height: 44, borderRadius: radii.md, backgroundColor: colors.accentSoft, alignItems: "center", justifyContent: "center" },
  sellerInfo: { flex: 1, gap: 2 },
  sellerName: { fontFamily: fonts.semibold, fontSize: fontSize.xl2, color: colors.textPrimary },
  sellerMeta: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textMuted },
  follow: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.primary },
  titleBlock: { gap: spacing.xs },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl5, letterSpacing: -0.4, lineHeight: 28, color: colors.textPrimary },
  priceRow: { flexDirection: "row", alignItems: "baseline", gap: spacing.xs, paddingTop: spacing.sm },
  price: { fontFamily: fonts.bold, fontSize: fontSize.xl5, color: colors.primary },
  unit: { fontFamily: fonts.regular, fontSize: fontSize.lg, color: colors.textMuted },
  specs: { flexDirection: "row", gap: spacing.lg },
  spec: { flex: 1, alignItems: "center", backgroundColor: colors.surface, borderRadius: radii.lg, paddingVertical: spacing.xl2, paddingHorizontal: spacing.md, gap: spacing.md },
  specValue: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textPrimary },
  specLabel: { fontFamily: fonts.regular, fontSize: fontSize.sm, color: colors.textSecondary },
  descBlock: { gap: spacing.md },
  descTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.textPrimary },
  descBody: { fontFamily: fonts.regular, fontSize: fontSize.lg, lineHeight: 20, color: colors.textSecondary },
  impact: { flexDirection: "row", alignItems: "center", gap: spacing.xl, backgroundColor: colors.accentSoft, borderRadius: radii.lg, padding: spacing.xl2 },
  impactIcon: { width: 38, height: 38, borderRadius: radii.sm, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  impactText: { gap: 2 },
  impactTitle: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textPrimary },
  impactSub: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  cta: { flexDirection: "row", gap: spacing.xl, paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, paddingTop: spacing.xs, backgroundColor: colors.bg },
  tawar: { flex: 1 },
  hub: { flex: 2 },
});