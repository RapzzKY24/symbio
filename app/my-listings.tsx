import { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../src/components/StatusBar";
import MyListingCard from "../src/components/MyListingCard";
import { myListings } from "../src/data/mock";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../src/theme";

const TABS = ["Aktif", "Terjual", "Draf"];

export default function MyListings() {
  const router = useRouter();
  const [tab, setTab] = useState("Aktif");
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.wrapper}>
      <StatusBar />
      <View style={styles.head}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={19} color={colors.textPrimary} />
        </Pressable>
        <Text style={styles.title}>Daftar Limbah Saya</Text>
        <Pressable style={styles.addBtn} onPress={() => router.push("/publish")}>
          <Ionicons name="add" size={16} color={colors.white} />
          <Text style={styles.addText}>Tambah</Text>
        </Pressable>
      </View>
      <View style={styles.tabs}>
        {TABS.map((t) => (
          <Pressable key={t} style={[styles.tab, tab === t && styles.tabActive]} onPress={() => setTab(t)}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.toolbar}>
        <Text style={styles.toolCount}>3 listing aktif</Text>
        <Text style={styles.sort}>Urutkan: Terbaru ▾</Text>
      </View>
      <View style={styles.list}>
        {myListings.map((item) => (
          <MyListingCard key={item.id} item={item} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, gap: spacing.xl4 },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.xl, paddingTop: spacing.md },
  backBtn: { width: 42, height: 42, borderRadius: radii.md, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  title: { flex: 1, fontFamily: fonts.bold, fontSize: fontSize.xl4, color: colors.textPrimary },
  addBtn: { flexDirection: "row", alignItems: "center", gap: spacing.sm, backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: spacing.xl2, paddingVertical: spacing.xl, ...shadow.button },
  addText: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.white },
  tabs: { flexDirection: "row", backgroundColor: colors.surface, borderRadius: radii.md, padding: spacing.xs },
  tab: { flex: 1, alignItems: "center", paddingVertical: spacing.lg, borderRadius: radii.md },
  tabActive: { backgroundColor: colors.primary },
  tabText: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textSecondary },
  tabTextActive: { color: colors.white },
  toolbar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  toolCount: { fontFamily: fonts.regular, fontSize: fontSize.lg, color: colors.textSecondary },
  sort: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.primary },
  list: { gap: spacing.xl },
});