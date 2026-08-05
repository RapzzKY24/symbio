import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../src/components/StatusBar";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../src/theme";

const ROWS = ["Balingan PET Cacah", "Scrap Besi Borongan", "Kardus Bekas Grade A"];

export default function MapScreen() {
  const router = useRouter();
  return (
    <View style={styles.screen}>
      <StatusBar />
      <View style={styles.mapArea}>
        <View style={styles.roads} />
        <View style={[styles.park, { left: 20, top: 120, width: 120, height: 90 }]} />
        <View style={[styles.park, { right: 30, bottom: 60, width: 90, height: 70 }]} />
        <View style={[styles.water, { left: -20, top: 300 }]} />
        <View style={styles.pinRow}>
          <View style={styles.pinSelected}>
            <Ionicons name="location" size={18} color={colors.white} />
          </View>
          <View style={styles.pin}><Ionicons name="location" size={16} color={colors.white} /></View>
          <View style={styles.pin}><Ionicons name="location" size={16} color={colors.white} /></View>
        </View>
      </View>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <Text style={styles.searchText}>Cari limbah atau lokasi di peta...</Text>
        <Pressable style={styles.filterBtn}>
          <Ionicons name="options" size={16} color={colors.white} />
        </Pressable>
      </View>
      <View style={styles.zoomBtn}>
        <View style={styles.zoomHalf}><Ionicons name="add" size={18} color={colors.textPrimary} /></View>
        <View style={styles.zoomDivider} />
        <View style={styles.zoomHalf}><Ionicons name="remove" size={18} color={colors.textPrimary} /></View>
      </View>
      <Pressable style={styles.locBtn}>
        <Ionicons name="locate" size={20} color={colors.textPrimary} />
      </Pressable>
      <View style={styles.sheet}>
        <View style={styles.grabBar} />
        <View style={styles.sheetHead}>
          <Text style={styles.sheetTitle}>Terdekat dengan Anda</Text>
          <Text style={styles.sheetCount}>4 hasil</Text>
        </View>
        <ScrollView style={styles.sheetList}>
          {ROWS.map((name) => (
            <View key={name} style={styles.sheetRow}>
              <View style={styles.rowPhoto} />
              <View style={styles.rowMid}>
                <Text style={styles.rowName}>{name}</Text>
                <Text style={styles.rowMeta}>Rp 4.800/kg • 3,2 km</Text>
              </View>
              <Pressable style={styles.detailBtn} onPress={() => router.push("/listing/l1")}>
                <Text style={styles.detailText}>Detail</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  mapArea: { position: "absolute", top: 62, left: 0, right: 0, height: 560, backgroundColor: colors.mapBg, overflow: "hidden" },
  roads: { position: "absolute", top: 200, left: 0, right: 0, height: 70, backgroundColor: colors.white },
  park: { position: "absolute", borderRadius: 16, backgroundColor: colors.mapPark },
  water: { position: "absolute", width: 160, height: 120, borderRadius: 40, backgroundColor: colors.mapWater },
  pinRow: { position: "absolute", top: 260, left: 40, flexDirection: "row", alignItems: "center", gap: spacing.xl },
  pinSelected: { width: 42, height: 42, borderRadius: radii.pill, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center", ...shadow.card },
  pin: { width: 32, height: 32, borderRadius: radii.pill, backgroundColor: colors.accent, alignItems: "center", justifyContent: "center" },
  searchBar: { position: "absolute", top: 76, left: spacing.xl3, right: spacing.xl3, flexDirection: "row", alignItems: "center", gap: spacing.lg, backgroundColor: colors.white, borderRadius: radii.lg, paddingVertical: spacing.lg, paddingHorizontal: spacing.xl2, ...shadow.card },
  searchText: { flex: 1, fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textMuted },
  filterBtn: { width: 34, height: 34, borderRadius: spacing.sm, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  zoomBtn: { position: "absolute", top: 330, right: spacing.xl3, backgroundColor: colors.white, borderRadius: radii.md, overflow: "hidden", ...shadow.card },
  zoomHalf: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  zoomDivider: { height: 1, backgroundColor: colors.border },
  locBtn: { position: "absolute", top: 396, right: spacing.xl3, width: 46, height: 46, borderRadius: radii.pill, backgroundColor: colors.white, alignItems: "center", justifyContent: "center", ...shadow.card },
  sheet: { position: "absolute", left: 0, right: 0, bottom: 0, backgroundColor: colors.white, borderTopLeftRadius: radii.xl4, borderTopRightRadius: radii.xl4, paddingHorizontal: spacing.xl5, paddingTop: spacing.xl2, paddingBottom: spacing.xl6, gap: spacing.xl3, ...shadow.tab },
  grabBar: { alignSelf: "center", width: 44, height: 5, borderRadius: radii.pill, backgroundColor: "#DDE5DF" },
  sheetHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sheetTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.textPrimary },
  sheetCount: { fontFamily: fonts.semibold, fontSize: spacing.xl, color: colors.accent },
  sheetList: { gap: spacing.xl2 },
  sheetRow: { flexDirection: "row", alignItems: "center", gap: spacing.xl },
  rowPhoto: { width: 64, height: 64, borderRadius: radii.md, backgroundColor: "#DCE6DF" },
  rowMid: { flex: 1, gap: 3 },
  rowName: { fontFamily: fonts.semibold, fontSize: fontSize.xl, color: colors.textPrimary },
  rowMeta: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  detailBtn: { backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: spacing.xl2, paddingVertical: spacing.sm },
  detailText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.white },
});