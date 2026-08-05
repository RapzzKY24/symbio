import { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../src/components/StatusBar";
import Button from "../src/components/Button";
import FormInput from "../src/components/FormInput";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../src/theme";

export default function TransactionRequest() {
  const router = useRouter();
  const [qty, setQty] = useState(5);
  return (
    <View style={styles.screen}>
      <StatusBar />
      <ScrollView contentContainerStyle={styles.wrapper}>
        <View style={styles.head}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={19} color={colors.textPrimary} />
          </Pressable>
          <View>
            <Text style={styles.headTitle}>Ajukan Transaksi</Text>
            <Text style={styles.headSub}>Konfirmasi detail permintaan</Text>
          </View>
        </View>
        <View style={styles.wasteCard}>
          <View style={styles.wasteImg} />
          <View style={styles.wasteMid}>
            <Text style={styles.wasteName}>Balingan PET Cacah Bersih</Text>
            <Text style={styles.wasteMeta}>PT. Mitra Recyclindo • 3,2 km</Text>
          </View>
        </View>
        <Text style={styles.sectionTitle}>Penjual</Text>
        <View style={styles.sellerCard}>
          <View style={styles.sellerAvatar}><Text style={styles.sellerAvatarText}>MR</Text></View>
          <View style={styles.sellerMid}>
            <Text style={styles.sellerName}>PT. Mitra Recyclindo</Text>
            <Text style={styles.sellerMeta}>Produsen • Terverifikasi</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
        </View>
        <Text style={styles.sectionTitle}>Detail Permintaan</Text>
        <View style={styles.qtyRow}>
          <Text style={styles.qtyLabel}>Kuantitas</Text>
          <View style={styles.stepper}>
            <Pressable style={styles.stepBtn} onPress={() => setQty(Math.max(1, qty - 1))}>
              <Ionicons name="remove" size={16} color={colors.textSecondary} />
            </Pressable>
            <Text style={styles.qtyValue}>{qty} ton</Text>
            <Pressable style={styles.stepBtn} onPress={() => setQty(qty + 1)}>
              <Ionicons name="add" size={16} color={colors.textSecondary} />
            </Pressable>
          </View>
        </View>
        <FormInput label="Tanggal Jemput" value="Kamis, 14 Agustus 2026" icon="calendar" />
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Metode Pengiriman</Text>
          <View style={styles.delivRow}>
            <Pressable style={styles.delivOption}><Text style={styles.delivText}>Jemput</Text></Pressable>
            <Pressable style={[styles.delivOption, styles.delivActive]}><Text style={[styles.delivText, styles.delivTextActive]}>Kirim</Text></Pressable>
          </View>
        </View>
        <FormInput label="Harga yang Ditawarkan" value="Rp 4.300" icon="cash" />
        <View style={styles.carbonCard}>
          <View style={styles.carbonIcon}>
            <Ionicons name="leaf" size={20} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.carbonTitle}>−12,4 kg CO₂</Text>
            <Text style={styles.carbonSub}>per transaksi ini</Text>
          </View>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>Rp 21.500.000</Text>
        </View>
      </ScrollView>
      <View style={styles.cta}>
        <Button label="Kirim Permintaan Transaksi" icon="send" onPress={() => router.push("/request-detail" as Parameters<typeof router.push>[0])} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, gap: spacing.xl3 },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.xl, paddingTop: spacing.xl2 },
  backBtn: { width: 42, height: 42, borderRadius: radii.md, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  headTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl4, color: colors.textPrimary },
  headSub: { fontFamily: fonts.regular, fontSize: spacing.xl, color: colors.textSecondary },
  wasteCard: { flexDirection: "row", alignItems: "center", gap: spacing.xl, backgroundColor: colors.white, borderRadius: radii.lg, padding: spacing.xl, ...shadow.card },
  wasteImg: { width: 72, height: 72, borderRadius: radii.md, backgroundColor: "#DCE6DF" },
  wasteMid: { flex: 1, gap: 3 },
  wasteName: { fontFamily: fonts.semibold, fontSize: fontSize.xl, color: colors.textPrimary },
  wasteMeta: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  sectionTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.textPrimary, marginTop: spacing.md },
  sellerCard: { flexDirection: "row", alignItems: "center", gap: spacing.xl, backgroundColor: colors.surface, borderRadius: radii.lg, paddingHorizontal: spacing.xl2, paddingVertical: spacing.xl2 },
  sellerAvatar: { width: 44, height: 44, borderRadius: radii.pill, backgroundColor: colors.accentSoft, alignItems: "center", justifyContent: "center" },
  sellerAvatarText: { fontFamily: fonts.bold, fontSize: fontSize.xl2, color: colors.primary },
  sellerMid: { flex: 1 },
  sellerName: { fontFamily: fonts.semibold, fontSize: fontSize.xl, color: colors.textPrimary },
  sellerMeta: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  qtyRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  qtyLabel: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textPrimary },
  stepper: { flexDirection: "row", alignItems: "center", gap: spacing.xl, backgroundColor: colors.surface, borderRadius: radii.pill, padding: spacing.xs },
  stepBtn: { width: 30, height: 30, borderRadius: radii.pill, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  qtyValue: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textPrimary },
  field: { gap: spacing.md },
  fieldLabel: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textPrimary },
  delivRow: { flexDirection: "row", gap: spacing.lg },
  delivOption: { flex: 1, alignItems: "center", backgroundColor: colors.surface, borderRadius: radii.md, paddingVertical: spacing.xl2 },
  delivActive: { backgroundColor: colors.primary },
  delivText: { fontFamily: fonts.semibold, fontSize: fontSize.xl, color: colors.textSecondary },
  delivTextActive: { color: colors.white },
  carbonCard: { flexDirection: "row", alignItems: "center", gap: spacing.xl, backgroundColor: colors.accentSoft, borderRadius: radii.lg, padding: spacing.xl2 },
  carbonIcon: { width: 40, height: 40, borderRadius: radii.pill, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  carbonTitle: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textPrimary },
  carbonSub: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  totalRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: spacing.sm },
  totalLabel: { fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textSecondary },
  totalValue: { fontFamily: fonts.bold, fontSize: fontSize.xl5, letterSpacing: -0.4, color: colors.primary },
  cta: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, paddingTop: spacing.xs, backgroundColor: colors.bg },
});