import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../theme";

export type TabKey = "home" | "discover" | "publish" | "inbox" | "profile";

const TABS: { key: TabKey; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: "home", label: "Beranda", icon: "home" },
  { key: "discover", label: "Jelajah", icon: "grid" },
  { key: "publish", label: "Terbit", icon: "add" },
  { key: "inbox", label: "Pesan", icon: "chatbubbles" },
  { key: "profile", label: "Profil", icon: "person" },
];

interface Props {
  active: TabKey;
  onPress: (key: TabKey) => void;
}

export default function TabBar({ active, onPress }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.container}>
        {TABS.map((tab) => {
          const isActive = active === tab.key;
          return (
            <Pressable key={tab.key} style={styles.item} onPress={() => onPress(tab.key)}>
              <View style={[styles.pill, isActive && styles.pillActive]}>
                <Ionicons name={tab.icon} size={22} color={isActive ? colors.accent : colors.textMuted} />
                <Text style={[styles.label, { color: isActive ? colors.accent : colors.textMuted }]}>
                  {tab.label}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    justifyContent: "center",
    paddingHorizontal: spacing.xl2,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl2,
    backgroundColor: "#FBFFFC",
    borderRadius: radii.pill,
    ...shadow.tab,
  },
  item: {
    alignItems: "center",
  },
  pill: {
    flexDirection: "column",
    alignItems: "center",
    gap: 2,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.pill,
  },
  pillActive: {
    backgroundColor: colors.accentSoft,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.xs,
  },
});
