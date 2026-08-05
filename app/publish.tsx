import { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../src/components/StatusBar";
import Button from "../src/components/Button";
import FormInput from "../src/components/FormInput";
import { categories } from "../src/data/mock";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../src/theme";

export default function Publish() {
  const router = useRouter();
  const [selected, setSelected] = useState("Plastik");
  return (
    <View style={styles.screen}>
      <StatusBar />
      <ScrollView contentContainerStyle={styles.wrapper}>
        <View style={styles.head}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={19} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.title}>Terbitkan Limbah</Text>
          <Text style={styles.step}>Langkah 1/2</Text>
        </View>
        <View style={styles.progress}>
          <View style={[styles.prog, styles.progActive]} />
          <View style={styles.prog} />
          <View style={styles.prog} />
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Foto Limbah</Text>
          <View style={styles.photoRow}>
            <View style={styles.uploadBox}>
              <Ionicons name="camera" size={26} color={colors.textMuted} />
            </View>
            <View style={styles.thumb} />
            <View style={styles.thumb} />
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kategori</Text>
          <View style={styles.catRow}>
            {categories.map((cat) => (
              <Pressable key={cat.id} style={[styles.catChip, selected === cat.name && styles.catChipActive]} onPress={() => setSelected(cat.name)}>
                <Text style={[styles.catText, selected === cat.name && styles.catTextActive]}>{cat.name}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <FormInput label="Nama Limbah" placeholder="cth: Balingan PET Cacah" />
        <FormInput label="Deskripsi" placeholder="Jelaskan kondisi, kemurnian, dan ketersediaan" multiline />
        <View style={styles.priceRow}>
          <View style={{ flex: 1 }}>
            <FormInput label="Harga" placeholder="Rp 4.800" keyboardType="numeric" />
          </View>
          <View style={{ flex: 1 }}>
            <FormInput label="Kuantitas" placeholder="25 ton" keyboardType="numeric" />
          </View>
        </View>
        <FormInput label="Lokasi penjemputan" placeholder="Pilih lokasi" icon="location" />
      </ScrollView>
      <View style={styles.cta}>
        <Button label="Simpan Draft" variant="ghost" onPress={() => router.back()} style={styles.draft} />
        <Button label="Lanjut" icon="arrow-forward" onPress={() => router.back()} style={styles.next} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  wrapper: { paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, gap: spacing.xl4 },
  head: { flexDirection: "row", alignItems: "center", gap: spacing.xl, paddingTop: spacing.xl2 },
  backBtn: { width: 42, height: 42, borderRadius: radii.md, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  title: { flex: 1, fontFamily: fonts.semibold, fontSize: fontSize.xl4, color: colors.textPrimary },
  step: { fontFamily: fonts.semibold, fontSize: fontSize.lg, color: colors.primary },
  progress: { flexDirection: "row", gap: spacing.sm },
  prog: { flex: 1, height: 6, borderRadius: radii.pill, backgroundColor: colors.surface },
  progActive: { backgroundColor: colors.primary },
  section: { gap: spacing.xl },
  sectionTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl3, color: colors.textPrimary },
  photoRow: { flexDirection: "row", gap: spacing.lg },
  uploadBox: { width: 110, height: 110, borderRadius: radii.lg, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  thumb: { width: 110, height: 110, borderRadius: radii.lg, backgroundColor: "#DCE6DF" },
  catRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  catChip: { paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, borderRadius: radii.pill, backgroundColor: colors.surface },
  catChipActive: { backgroundColor: colors.primary },
  catText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.textSecondary },
  catTextActive: { color: colors.white },
  priceRow: { flexDirection: "row", gap: spacing.xl },
  cta: { flexDirection: "row", gap: spacing.xl, paddingHorizontal: spacing.xl5, paddingBottom: spacing.xl6, paddingTop: spacing.xs, backgroundColor: colors.bg },
  draft: { flex: 1 },
  next: { flex: 1 },
});