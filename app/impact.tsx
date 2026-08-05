import { View, Text, ScrollView, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import StatusBar from "../src/components/StatusBar";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../src/theme";

const STATS = [
  { value: "128,4 ton", label: "Total limbah didaur ulang" },
  { value: "12,4 t", label: "CO₂ dihemat" },
  { value: "Rp 128 jt", label: "Nilai ekonomi" },
];

const BADGES = [
  { name: "Pahlawan Daur Ulang", sub: "100 ton didaur ulang", icon: "shield-checkmark" },
  { name: "Eco Partner", sub: "12 transaksi hijau", icon: "leaf" },
  { name: "Trusted Seller", sub: "Rating 4,9", icon: "star" },
];

export default function Impact() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.wrapper}>
      <StatusBar />
      <View style={styles.head}>
        <View>
          <Text style={styles.title}>Dampak</Text>
          <Text style={styles.sub}>Kontribusi Anda untuk bumi</Text>
        </View>
        <View style={styles.levelChip}>
          <Ionicons name="trophy" size={14} color={colors.statusAmber} />
          <Text style={styles.levelText}>Level Emas</Text>
        </View>
      </View>
      <LinearGradient colors={["#1B5E20", colors.gradientEnd]} style={styles.hero}>
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.heroLabel}>PERINGKAT ANDA</Text>
            <Text style={styles.heroValue}>Pahlawan Daur Ulang</Text>
          </View>
          <Ionicons name="medal" size={40} color="rgba(255,255,255,0.8)" />
        </View>
        <View style={styles.heroDivider} />
        <View style={styles.heroChips}>
          <View style={styles.heroChip}><Text style={styles.heroChipText}>🌱 1.240 pohon setara</Text></View>
          <View style={styles.heroChip}><Text style={styles.heroChipText}>✓ 42 transaksi</Text></View>
        </View>
      </LinearGradient>
      <View style={styles.statGrid}>
        {STATS.map((s) => (
          <View key={s.label} style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="leaf" size={20} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>
      <View style={styles.badgeSection}>
        <Text style={styles.sectionTitle}>Lencana Anda</Text>
        <View style={styles.badgeRow}>
          {BADGES.map((b) => (
            <View key={b.name} style={styles.badgeCard}>
              <View style={styles.badgeCircle}>
                <Ionicons name={b.icon as any} size={26} color={colors.primary} />
              </View>
              <Text style={styles.badgeName}>{b.name}</Text>
              <Text style={styles.badgeSub}>{b.sub}</Text>
              <View style={styles.badgeChip}>
                <Ionicons name="checkmark-circle" size={12} color={colors.primary} />
                <Text style={styles.badgeChipText}>Diraih</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, gap: spacing.xl3 },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: spacing.md },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl6, letterSpacing: -0.5, color: colors.textPrimary },
  sub: { fontFamily: fonts.regular, fontSize: fontSize.lg, color: colors.textSecondary },
  levelChip: { flexDirection: "row", alignItems: "center", gap: spacing.sm, backgroundColor: colors.levelChip, borderRadius: radii.md, paddingHorizontal: spacing.xl, paddingVertical: spacing.lg },
  levelText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.statusText },
  hero: { borderRadius: radii.xl3, padding: spacing.xl4, gap: spacing.xl3, ...shadow.button },
  heroTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  heroLabel: { fontFamily: fonts.semibold, fontSize: fontSize.sm, color: "rgba(255,255,255,0.85)" },
  heroValue: { fontFamily: fonts.bold, fontSize: fontSize.xl5, color: colors.white },
  heroDivider: { height: 1, backgroundColor: "rgba(255,255,255,0.25)" },
  heroChips: { flexDirection: "row", gap: spacing.md },
  heroChip: { backgroundColor: "rgba(255,255,255,0.15)", borderRadius: radii.pill, paddingHorizontal: spacing.xl, paddingVertical: spacing.sm },
  heroChipText: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.white },
  statGrid: { flexDirection: "row", gap: spacing.xl },
  statCard: { flex: 1, alignItems: "center", backgroundColor: colors.white, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.border, padding: spacing.xl2, gap: spacing.md, ...shadow.card },
  statIcon: { width: 40, height: 40, borderRadius: radii.sm, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center" },
  statValue: { fontFamily: fonts.bold, fontSize: fontSize.xl3, letterSpacing: -0.4, color: colors.textPrimary, textAlign: "center" },
  statLabel: { fontFamily: fonts.regular, fontSize: fontSize.sm, color: colors.textSecondary, textAlign: "center" },
  badgeSection: { gap: spacing.xl2 },
  sectionTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.textPrimary },
  badgeRow: { flexDirection: "row", gap: spacing.lg },
  badgeCard: { flex: 1, alignItems: "center", backgroundColor: colors.white, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.border, padding: spacing.xl2, gap: spacing.md },
  badgeCircle: { width: 64, height: 64, borderRadius: radii.pill, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center" },
  badgeName: { fontFamily: fonts.bold, fontSize: fontSize.md, color: colors.textPrimary, textAlign: "center" },
  badgeSub: { fontFamily: fonts.regular, fontSize: fontSize.xs, color: colors.textMuted, textAlign: "center" },
  badgeChip: { flexDirection: "row", alignItems: "center", gap: spacing.xs, backgroundColor: "#E9F7EF", borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  badgeChipText: { fontFamily: fonts.semibold, fontSize: fontSize.xs, color: colors.primary },
});