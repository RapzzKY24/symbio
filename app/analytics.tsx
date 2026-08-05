import { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import StatusBar from "../src/components/StatusBar";
import { kpis, materialTop } from "../src/data/mock";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../src/theme";

const PERIODS = ["Mingguan", "Bulanan", "Tahunan"];

export default function Analytics() {
  const [period, setPeriod] = useState("Bulanan");
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.wrapper}>
      <StatusBar />
      <View style={styles.head}>
        <View>
          <Text style={styles.title}>Analitik</Text>
          <Text style={styles.sub}>Kinerja bisnis Anda</Text>
        </View>
        <Pressable style={styles.periodFilter}>
          <Text style={styles.periodFilterText}>Bulan ini ▾</Text>
        </Pressable>
      </View>
      <View style={styles.periodTabs}>
        {PERIODS.map((p) => (
          <Pressable key={p} style={[styles.periodTab, period === p && styles.periodTabActive]} onPress={() => setPeriod(p)}>
            <Text style={[styles.periodTabText, period === p && styles.periodTabTextActive]}>{p}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.kpiGrid}>
        {kpis.map((k) => (
          <View key={k.id} style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>{k.label}</Text>
            <Text style={styles.kpiValue}>{k.value}</Text>
            <Text style={styles.kpiSub}>{k.sub}</Text>
          </View>
        ))}
      </View>
      <View style={styles.chartCard}>
        <Text style={styles.cardTitle}>Pendapatan</Text>
        <Text style={styles.cardValue}>Rp 128,4 jt</Text>
        <View style={styles.barChart}>
          {[35, 55, 42, 70, 60, 88, 75].map((h, i) => (
            <View key={i} style={[styles.bar, { height: h }, i === 5 && styles.barHighlight]} />
          ))}
        </View>
      </View>
      <View style={styles.chartCard}>
        <Text style={styles.cardTitle}>Material terlaris</Text>
        <View style={styles.materialList}>
          {materialTop.map((m) => (
            <View key={m.id} style={styles.materialRow}>
              <Text style={styles.materialName}>{m.name}</Text>
              <View style={styles.materialBar}>
                <View style={[styles.materialFill, { width: `${m.percent}%` }]} />
              </View>
              <Text style={styles.materialValue}>{m.value}</Text>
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
  periodFilter: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, paddingHorizontal: spacing.lg, paddingVertical: spacing.lg },
  periodFilterText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.textPrimary },
  periodTabs: { flexDirection: "row", backgroundColor: colors.surface, borderRadius: radii.md, padding: spacing.xs, gap: spacing.sm },
  periodTab: { flex: 1, alignItems: "center", paddingVertical: spacing.lg, borderRadius: radii.md },
  periodTabActive: { backgroundColor: colors.primary },
  periodTabText: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textSecondary },
  periodTabTextActive: { color: colors.white },
  kpiGrid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xl },
  kpiCard: { width: "48%", backgroundColor: colors.white, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.border, padding: spacing.xl2, gap: 4, ...shadow.card },
  kpiLabel: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  kpiValue: { fontFamily: fonts.bold, fontSize: fontSize.xl3, letterSpacing: -0.4, color: colors.textPrimary },
  kpiSub: { fontFamily: fonts.regular, fontSize: fontSize.sm, color: colors.textMuted },
  chartCard: { backgroundColor: colors.white, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.border, padding: spacing.xl3, gap: spacing.xl },
  cardTitle: { fontFamily: fonts.semibold, fontSize: fontSize.xl, color: colors.textPrimary },
  cardValue: { fontFamily: fonts.bold, fontSize: fontSize.xl4, color: colors.textPrimary },
  barChart: { flexDirection: "row", alignItems: "flex-end", gap: spacing.sm, height: 120 },
  bar: { flex: 1, borderRadius: 8, backgroundColor: colors.primarySoft },
  barHighlight: { backgroundColor: colors.accent },
  materialList: { gap: spacing.xl },
  materialRow: { flexDirection: "row", alignItems: "center", gap: spacing.lg },
  materialName: { width: 90, fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textPrimary },
  materialBar: { flex: 1, height: 8, borderRadius: radii.pill, backgroundColor: colors.surface, overflow: "hidden" },
  materialFill: { height: "100%", borderRadius: radii.pill, backgroundColor: colors.primary },
  materialValue: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.textSecondary },
});