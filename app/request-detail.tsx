import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../src/components/StatusBar";
import Button from "../src/components/Button";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../src/theme";

const STEPS = [
  "Permintaan dikirim",
  "Menunggu konfirmasi Anda",
  "Penjemputan dijadwalkan",
  "Transaksi selesai",
];

export default function RequestDetail() {
  const router = useRouter();
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.wrapper}>
      <StatusBar />
      <View style={styles.head}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={19} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.headMid}>
          <Text style={styles.headTitle}>Detail Permintaan</Text>
          <Text style={styles.headSub}>No. PMT-2026-0821</Text>
        </View>
        <View style={styles.statusPill}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>Menunggu</Text>
        </View>
      </View>
      <View style={styles.buyerCard}>
        <View style={styles.buyerAvatar}><Text style={styles.buyerAvatarText}>MR</Text></View>
        <View style={styles.buyerMid}>
          <Text style={styles.buyerName}>PT. Mitra Recyclindo</Text>
          <Text style={styles.buyerMeta}>Pembeli • Semarang</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </View>
      <View style={styles.wasteRow}>
        <View style={styles.wasteImg} />
        <View style={styles.wasteMid}>
          <Text style={styles.wasteName}>Balingan PET Cacah Bersih</Text>
          <Text style={styles.wasteQty}>5 ton</Text>
        </View>
        <Text style={styles.wastePrice}>Rp 4.300</Text>
      </View>
      <View style={styles.detailCard}>
        <View style={styles.detailRow}><Text style={styles.detailLabel}>Kuantitas</Text><Text style={styles.detailValue}>5 ton</Text></View>
        <View style={styles.divider} />
        <View style={styles.detailRow}><Text style={styles.detailLabel}>Harga satuan</Text><Text style={styles.detailValue}>Rp 4.300 / kg</Text></View>
        <View style={styles.divider} />
        <View style={styles.detailRow}><Text style={styles.detailLabel}>Tanggal jemput</Text><Text style={styles.detailValue}>14 Agustus 2026</Text></View>
      </View>
      <View style={styles.statusCard}>
        <Text style={styles.tlTitle}>Status Pengiriman</Text>
        {STEPS.map((s, i) => (
          <View key={s} style={styles.step}>
            <View style={[styles.stepDot, i === 0 && styles.stepDotDone]}>
              {i === 0 ? <Ionicons name="checkmark" size={10} color={colors.white} /> : null}
            </View>
            <Text style={[styles.stepText, i === 0 && { color: colors.textPrimary }]}>{s}</Text>
          </View>
        ))}
      </View>
      <View style={styles.actions}>
        <Button label="Chat" variant="ghost" icon="chatbubble" onPress={() => router.push("/chat/ch1" as Parameters<typeof router.push>[0])} style={styles.actionBtn} />
        <Button label="Tolak" variant="outline" onPress={() => router.back()} style={styles.actionBtn} />
        <Button label="Terima" onPress={() => router.back()} style={styles.actionBtn} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, gap: spacing.xl3 },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.xl, paddingTop: spacing.xl2 },
  backBtn: { width: 42, height: 42, borderRadius: radii.md, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  headMid: { flex: 1 },
  headTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl4, color: colors.textPrimary },
  headSub: { fontFamily: fonts.regular, fontSize: spacing.xl, color: colors.textSecondary },
  statusPill: { flexDirection: "row", alignItems: "center", gap: spacing.sm, backgroundColor: colors.statusSoft, borderRadius: radii.pill, paddingHorizontal: spacing.sm, paddingVertical: spacing.sm },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.statusAmber },
  statusText: { fontFamily: fonts.bold, fontSize: fontSize.sm, color: colors.statusText },
  buyerCard: { flexDirection: "row", alignItems: "center", gap: spacing.xl, backgroundColor: colors.white, borderRadius: radii.xl, padding: spacing.xl2, ...shadow.card },
  buyerAvatar: { width: 48, height: 48, borderRadius: radii.pill, backgroundColor: colors.accentSoft, alignItems: "center", justifyContent: "center" },
  buyerAvatarText: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.primary },
  buyerMid: { flex: 1 },
  buyerName: { fontFamily: fonts.semibold, fontSize: fontSize.xl, color: colors.textPrimary },
  buyerMeta: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  wasteRow: { flexDirection: "row", alignItems: "center", gap: spacing.xl, backgroundColor: colors.surface, borderRadius: radii.lg, padding: spacing.xl },
  wasteImg: { width: 52, height: 52, borderRadius: radii.md, backgroundColor: "#BFDCF0" },
  wasteMid: { flex: 1, gap: 2 },
  wasteName: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textPrimary },
  wasteQty: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  wastePrice: { fontFamily: fonts.bold, fontSize: fontSize.lg, color: colors.primary },
  detailCard: { backgroundColor: colors.white, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.border },
  detailRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: spacing.xl3, paddingVertical: spacing.xl2 },
  detailLabel: { fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textSecondary },
  detailValue: { fontFamily: fonts.semibold, fontSize: fontSize.xl, color: colors.textPrimary },
  divider: { height: 1, backgroundColor: colors.border, marginHorizontal: spacing.xl3 },
  statusCard: { backgroundColor: colors.white, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.border, padding: spacing.xl3, gap: spacing.xl3 },
  tlTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.textPrimary },
  step: { flexDirection: "row", alignItems: "center", gap: spacing.xl },
  stepDot: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: colors.border, alignItems: "center", justifyContent: "center" },
  stepDotDone: { backgroundColor: colors.primary, borderColor: colors.primary },
  stepText: { fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textMuted },
  actions: { flexDirection: "row", gap: spacing.lg, marginTop: spacing.xs },
  actionBtn: { flex: 1 },
});