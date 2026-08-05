import { View, Text, ScrollView, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import StatusBar from "../src/components/StatusBar";
import MatchCard from "../src/components/MatchCard";
import { matches } from "../src/data/mock";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../src/theme";

const OVERVIEW = [
  { value: "95%", label: "Kecocokan" },
  { value: "3", label: "Jarak < 5 km" },
  { value: "Rp 12 jt", label: "Hemat / bln" },
  { value: "2,1 t", label: "CO₂ / bln" },
];

export default function AIMatching() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.wrapper}>
      <StatusBar />
      <View style={styles.head}>
        <View>
          <Text style={styles.title}>AI Matching</Text>
          <Text style={styles.sub}>Rekomendasi cerdas untuk bisnis Anda</Text>
        </View>
        <View style={styles.aiChip}>
          <Ionicons name="sparkles" size={14} color={colors.white} />
          <Text style={styles.aiChipText}>AI</Text>
        </View>
      </View>
      <LinearGradient colors={[colors.gradientStart, colors.gradientEnd]} style={styles.hero}>
        <View style={styles.heroLeft}>
          <Text style={styles.heroTitle}>3 pembeli cocok ditemukan</Text>
          <Text style={styles.heroSub}>Berdasarkan material dan lokasi Anda</Text>
        </View>
        <Ionicons name="sparkles" size={56} color="rgba(255,255,255,0.5)" />
      </LinearGradient>
      <View style={styles.overview}>
        {OVERVIEW.map((o) => (
          <View key={o.label} style={styles.ovCard}>
            <Text style={styles.ovValue}>{o.value}</Text>
            <Text style={styles.ovLabel}>{o.label}</Text>
          </View>
        ))}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Rekomendasi untuk Anda</Text>
        <View style={styles.list}>
          {matches.map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </View>
      </View>
      <View style={styles.updated}>
        <Ionicons name="time" size={16} color={colors.textMuted} />
        <Text style={styles.updatedText}>Diperbarui oleh AI • 2 menit lalu</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, gap: spacing.xl5 },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: spacing.md },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl6, letterSpacing: -0.5, color: colors.textPrimary },
  sub: { fontFamily: fonts.regular, fontSize: fontSize.lg, color: colors.textSecondary },
  aiChip: { flexDirection: "row", alignItems: "center", gap: spacing.sm, backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: spacing.lg, paddingVertical: spacing.lg, ...shadow.button },
  aiChipText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.white },
  hero: { flexDirection: "row", alignItems: "center", gap: spacing.xl2, borderRadius: radii.xl3, padding: spacing.xl5 },
  heroLeft: { flex: 1, gap: spacing.sm },
  heroTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.white },
  heroSub: { fontFamily: fonts.regular, fontSize: fontSize.md, color: "rgba(255,255,255,0.85)" },
  overview: { flexDirection: "row", gap: spacing.lg },
  ovCard: { flex: 1, alignItems: "center", backgroundColor: colors.surface, borderRadius: radii.md, paddingVertical: spacing.xl, gap: spacing.xs },
  ovValue: { fontFamily: fonts.bold, fontSize: fontSize.lg, color: colors.primary },
  ovLabel: { fontFamily: fonts.regular, fontSize: fontSize.xs, color: colors.textSecondary, textAlign: "center" },
  section: { gap: spacing.xl2 },
  sectionTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.textPrimary },
  list: { gap: spacing.xl },
  updated: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.sm },
  updatedText: { fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textMuted },
});