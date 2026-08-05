import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { chats } from "../../src/data/mock";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../../src/theme";

export default function Inbox() {
  const router = useRouter();
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.wrapper}>
      <View style={styles.head}>
        <View>
          <Text style={styles.title}>Pesan</Text>
          <Text style={styles.sub}>5 percakapan aktif</Text>
        </View>
        <Pressable style={styles.newBtn}>
          <Ionicons name="create" size={20} color={colors.white} />
        </Pressable>
      </View>
      <View style={styles.search}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <Text style={styles.searchText}>Cari percakapan...</Text>
      </View>
      <View style={styles.list}>
        {chats.map((chat) => (
          <Pressable key={chat.id} style={styles.conv} onPress={() => router.push(`/chat/${chat.id}` as Parameters<typeof router.push>[0])}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{chat.avatar}</Text>
            </View>
            <View style={styles.convMid}>
              <Text style={styles.convName} numberOfLines={1}>{chat.name}</Text>
              <Text style={styles.convSnippet} numberOfLines={1}>{chat.snippet}</Text>
            </View>
            <View style={styles.convRight}>
              <Text style={styles.convTime}>{chat.time}</Text>
              {chat.unread > 0 ? (
                <View style={styles.unreadBadge}><Text style={styles.unreadText}>{chat.unread}</Text></View>
              ) : null}
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, gap: spacing.xl3 },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: spacing.md },
  title: { fontFamily: fonts.bold, fontSize: fontSize.xl6, letterSpacing: -0.5, color: colors.textPrimary },
  sub: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  newBtn: { width: 44, height: 44, borderRadius: radii.md, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center", ...shadow.button },
  search: { flexDirection: "row", alignItems: "center", gap: spacing.lg, backgroundColor: colors.surface, borderRadius: radii.lg, paddingVertical: spacing.lg, paddingHorizontal: spacing.xl2 },
  searchText: { fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textMuted },
  list: { gap: spacing.sm },
  conv: { flexDirection: "row", alignItems: "center", gap: spacing.xl, backgroundColor: colors.white, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg },
  avatar: { width: 46, height: 46, borderRadius: radii.pill, backgroundColor: colors.accentSoft, alignItems: "center", justifyContent: "center" },
  avatarText: { fontFamily: fonts.bold, fontSize: fontSize.xl2, color: colors.primary },
  convMid: { flex: 1, gap: 3 },
  convName: { fontFamily: fonts.semibold, fontSize: fontSize.xl, color: colors.textPrimary },
  convSnippet: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textMuted },
  convRight: { alignItems: "flex-end", gap: spacing.sm },
  convTime: { fontFamily: fonts.regular, fontSize: fontSize.sm, color: colors.textMuted },
  unreadBadge: { minWidth: 18, height: 18, borderRadius: 9, backgroundColor: colors.accent, alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.xs },
  unreadText: { fontFamily: fonts.bold, fontSize: fontSize.xs, color: colors.white },
});