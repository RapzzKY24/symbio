import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import StatusBar from "../src/components/StatusBar";
import { notifications } from "../src/data/mock";
import { colors, fonts, fontSize, radii, spacing } from "../src/theme";

const GROUPS = ["Hari Ini", "Kemarin", "Minggu Ini"];

export default function Notifications() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.wrapper}>
      <StatusBar />
      <View style={styles.head}>
        <View>
          <Text style={styles.title}>Notifikasi</Text>
        </View>
        <Pressable style={styles.markBtn}>
          <Text style={styles.markText}>Tandai dibaca</Text>
        </Pressable>
      </View>
      {GROUPS.map((group) => (
        <View key={group} style={styles.group}>
          <Text style={styles.groupTitle}>{group}</Text>
          <View style={styles.groupList}>
            {notifications.filter((n) => n.group === group).map((n) => (
              <Pressable key={n.id} style={styles.item}>
                <View style={styles.itemIcon}>
                  <Ionicons name="notifications" size={16} color={colors.primary} />
                </View>
                <View style={styles.itemMid}>
                  <Text style={styles.itemTitle} numberOfLines={2}>{n.title}</Text>
                  <Text style={styles.itemBody} numberOfLines={2}>{n.body}</Text>
                </View>
                <Text style={styles.itemTime}>{n.time}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, gap: spacing.xl4 },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: spacing.md },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl6, letterSpacing: -0.5, color: colors.textPrimary },
  markBtn: { backgroundColor: colors.primarySoft, borderRadius: radii.pill, paddingHorizontal: spacing.xl, paddingVertical: spacing.lg },
  markText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.primary },
  group: { gap: spacing.xl },
  groupTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl2, color: colors.textPrimary },
  groupList: { gap: spacing.lg },
  item: { flexDirection: "row", alignItems: "center", gap: spacing.xl },
  itemIcon: { width: 36, height: 36, borderRadius: radii.pill, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center" },
  itemMid: { flex: 1, gap: 2 },
  itemTitle: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textPrimary },
  itemBody: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  itemTime: { fontFamily: fonts.regular, fontSize: fontSize.sm, color: colors.textMuted },
});