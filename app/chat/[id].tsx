import { useState } from "react";
import { View, Text, ScrollView, Pressable, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../../src/components/StatusBar";
import { messagesForChat } from "../../src/data/mock";
import { colors, fonts, fontSize, radii, spacing } from "../../src/theme";

export default function ChatDetail() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const messages = messagesForChat;

  return (
    <View style={styles.screen}>
      <StatusBar />
      <View style={styles.chatHead}>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={19} color={colors.textPrimary} />
        </Pressable>
        <View style={styles.avatar}>
          <Ionicons name="business" size={18} color={colors.primary} />
        </View>
        <View style={styles.cInfo}>
          <Text style={styles.cName}>PT. Mitra Recyclindo</Text>
          <Text style={styles.cStatus}>Online</Text>
        </View>
      </View>
      <ScrollView style={styles.thread} contentContainerStyle={styles.threadContent}>
        <View style={styles.datePill}>
          <Text style={styles.dateText}>Hari Ini</Text>
        </View>
        {messages.map((msg) => (
          <View key={msg.id} style={[styles.msgRow, msg.mine && styles.msgRowMine]}>
            {msg.kind === "offer" ? (
              <View style={[styles.bubble, styles.bubbleMine, styles.offerCard]}>
                <Text style={styles.offerTitle}>Penawaran</Text>
                <Text style={styles.offerPrice}>Rp 4.300 / kg</Text>
                <Text style={styles.offerSub}>Kontrak 3 bulan • 25 ton/bln</Text>
              </View>
            ) : msg.kind === "location" ? (
              <View style={[styles.bubble, styles.locCard]}>
                <Ionicons name="location" size={16} color={colors.primary} />
                <Text style={styles.locText}>Gudang Semarang, Jl. Raya Semarang–Demak Km 12</Text>
              </View>
            ) : (
              <View style={[styles.bubble, msg.mine ? styles.bubbleMine : styles.bubbleThem]}>
                <Text style={[styles.msgText, msg.mine && { color: colors.textPrimary }]}>{msg.text}</Text>
              </View>
            )}
            <Text style={styles.msgTime}>{msg.time}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.inputBar}>
        <Pressable style={styles.plusBtn}>
          <Ionicons name="add" size={20} color={colors.textSecondary} />
        </Pressable>
        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            placeholder="Ketik pesan..."
            placeholderTextColor={colors.textMuted}
            value={input}
            onChangeText={setInput}
          />
          <Ionicons name="happy" size={20} color={colors.textMuted} />
        </View>
        <Pressable style={styles.sendBtn}>
          <Ionicons name="send" size={18} color={colors.white} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  chatHead: { flexDirection: "row", alignItems: "center", gap: spacing.xl, backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.border, paddingHorizontal: spacing.xl2, paddingVertical: spacing.lg },
  backBtn: { width: 40, height: 40, borderRadius: radii.pill, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  avatar: { width: 40, height: 40, borderRadius: radii.pill, backgroundColor: colors.accentSoft, alignItems: "center", justifyContent: "center" },
  cInfo: { flex: 1 },
  cName: { fontFamily: fonts.semibold, fontSize: fontSize.xl2, color: colors.textPrimary },
  cStatus: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.accent },
  thread: { flex: 1, backgroundColor: colors.chatThread },
  threadContent: { paddingHorizontal: spacing.xl2, paddingVertical: spacing.lg, gap: spacing.xl },
  datePill: { alignItems: "center" },
  dateText: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary, backgroundColor: colors.chatDatePill, borderRadius: radii.pill, paddingHorizontal: spacing.xl, paddingVertical: spacing.md },
  msgRow: { alignItems: "flex-start", gap: 3 },
  msgRowMine: { alignItems: "flex-end" },
  bubble: { maxWidth: 300, padding: spacing.md, borderRadius: 16 },
  bubbleThem: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderTopLeftRadius: 4 },
  bubbleMine: { backgroundColor: colors.chatBubbleOut, borderTopRightRadius: 4 },
  msgText: { fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textPrimary, lineHeight: 20 },
  msgTime: { fontFamily: fonts.regular, fontSize: fontSize.sm, color: colors.textMuted },
  offerCard: { gap: spacing.xs, padding: spacing.lg },
  offerTitle: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.textPrimary },
  offerPrice: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.primary },
  offerSub: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textSecondary },
  locCard: { flexDirection: "row", alignItems: "center", gap: spacing.sm, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderTopLeftRadius: 4, padding: spacing.lg },
  locText: { flex: 1, fontFamily: fonts.regular, fontSize: fontSize.lg, color: colors.textPrimary },
  inputBar: { flexDirection: "row", alignItems: "center", gap: spacing.lg, backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: spacing.xl3, paddingVertical: spacing.lg },
  plusBtn: { width: 40, height: 40, borderRadius: radii.pill, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  inputBox: { flex: 1, flexDirection: "row", alignItems: "center", gap: spacing.md, backgroundColor: colors.surface, borderRadius: radii.pill, paddingHorizontal: spacing.xl2 },
  input: { flex: 1, fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textPrimary, paddingVertical: spacing.lg },
  sendBtn: { width: 44, height: 44, borderRadius: radii.pill, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
});