import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../../src/theme";

const MENU = [
  { icon: "bag-handle", label: "Pesanan Saya", route: "/transaction-request" },
  { icon: "refresh-circle", label: "Daftar Limbah Saya", route: "/my-listings" },
  { icon: "shield-checkmark", label: "Reputasi & Sertifikasi", route: "/impact" },
  { icon: "help-circle", label: "Pusat Bantuan", route: "/" },
  { icon: "log-out", label: "Keluar", route: "/login", danger: true },
];

const STATS = [
  { value: "42", label: "Transaksi" },
  { value: "12,4 t", label: "CO₂ dihemat" },
  { value: "4,9", label: "Rating" },
];

export default function Profile() {
  const router = useRouter();
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.wrapper}>
      <View style={styles.head}>
        <Text style={styles.title}>Profil</Text>
        <Pressable style={styles.setBtn}>
          <Ionicons name="settings" size={20} color={colors.textPrimary} />
        </Pressable>
      </View>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>SK</Text>
        </View>
        <View style={styles.pInfo}>
          <Text style={styles.pName}>PT. Santoso Karya</Text>
          <Text style={styles.pTag}>Produsen • Semarang, Jawa Tengah</Text>
          <View style={styles.pRow}>
            <Ionicons name="checkmark-circle" size={14} color={colors.accent} />
            <Text style={styles.pVerified}>Terverifikasi</Text>
          </View>
        </View>
      </View>
      <View style={styles.stats}>
        {STATS.map((s) => (
          <View key={s.label} style={styles.stat}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>
      <View style={styles.wallet}>
        <View style={styles.wIcon}>
          <Ionicons name="wallet" size={22} color={colors.white} />
        </View>
        <View style={styles.wInfo}>
          <Text style={styles.wLabel}>SALDO SYMBIO</Text>
          <Text style={styles.wValue}>Rp 8.450.000</Text>
        </View>
        <Pressable style={styles.wdBtn}>
          <Text style={styles.wdText}>Tarik</Text>
          <Ionicons name="arrow-forward" size={13} color={colors.primary} />
        </Pressable>
      </View>
      <View style={styles.menu}>
        <Text style={styles.menuTitle}>Akun</Text>
        {MENU.map((m) => (
          <Pressable key={m.label} style={styles.menuItem} onPress={() => router.push(m.route as Parameters<typeof router.push>[0])}>
            <Ionicons name={m.icon as any} size={20} color={m.danger ? colors.danger : colors.primary} />
            <Text style={[styles.menuLabel, m.danger && { color: colors.danger }]}>{m.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, gap: spacing.xl6 },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: spacing.md },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl6, letterSpacing: -0.5, color: colors.textPrimary },
  setBtn: { width: 44, height: 44, borderRadius: radii.md, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  profileCard: { flexDirection: "row", alignItems: "center", gap: spacing.xl3, backgroundColor: colors.white, borderRadius: radii.xl5, borderWidth: 1, borderColor: colors.border, padding: spacing.xl4, ...shadow.card },
  avatar: { width: 72, height: 72, borderRadius: spacing.xl7, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  avatarText: { fontFamily: fonts.bold, fontSize: fontSize.xl6, color: colors.white },
  pInfo: { flex: 1, gap: spacing.xs },
  pName: { fontFamily: fonts.semibold, fontSize: fontSize.xl3, color: colors.textPrimary },
  pTag: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  pRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  pVerified: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  stats: { flexDirection: "row", gap: spacing.lg },
  stat: { flex: 1, alignItems: "center", backgroundColor: colors.surface, borderRadius: radii.lg, paddingVertical: spacing.xl2, paddingHorizontal: spacing.sm, gap: 2 },
  statValue: { fontFamily: fonts.bold, fontSize: fontSize.xl4, color: colors.primary },
  statLabel: { fontFamily: fonts.regular, fontSize: fontSize.sm, color: colors.textSecondary, textAlign: "center" },
  wallet: { flexDirection: "row", alignItems: "center", gap: spacing.xl2, backgroundColor: colors.primary, borderRadius: radii.xl5, padding: spacing.xl4, ...shadow.button },
  wIcon: { width: 46, height: 46, borderRadius: radii.md, backgroundColor: "rgba(255,255,255,0.15)", alignItems: "center", justifyContent: "center" },
  wInfo: { flex: 1, gap: 3 },
  wLabel: { fontFamily: fonts.semibold, fontSize: fontSize.sm, letterSpacing: 1, color: "#B7E3BB" },
  wValue: { fontFamily: fonts.bold, fontSize: fontSize.xl5, letterSpacing: -0.4, color: colors.white },
  wdBtn: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: colors.white, borderRadius: radii.pill, paddingHorizontal: spacing.xl2, paddingVertical: spacing.lg },
  wdText: { fontFamily: fonts.semibold, fontSize: spacing.xl, color: colors.primary },
  menu: { gap: spacing.lg },
  menuTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.textPrimary },
  menuItem: { flexDirection: "row", alignItems: "center", gap: spacing.xl2, backgroundColor: colors.white, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.xl2 },
  menuLabel: { flex: 1, fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textPrimary },
});