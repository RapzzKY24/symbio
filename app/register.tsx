import { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../src/components/StatusBar";
import Button from "../src/components/Button";
import FormInput from "../src/components/FormInput";
import { colors, fonts, fontSize, radii, spacing } from "../src/theme";

export default function Register() {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);

  return (
    <ScrollView style={styles.screen}>
      <StatusBar />
      <View style={styles.hero}>
        <Ionicons name="arrow-back" size={22} color={colors.white}
          style={styles.back}
          onPress={() => router.back()} />
        <Ionicons name="leaf" size={30} color="rgba(255,255,255,0.5)" style={styles.deco} />
        <Ionicons name="refresh-circle" size={60} color="rgba(255,255,255,0.13)" style={styles.deco2} />
        <Text style={styles.heroTitle}>Daftar Bisnis</Text>
        <Text style={styles.heroTag}>Bergabung dengan pasar sirkular Indonesia 🌱</Text>
      </View>
      <View style={styles.wrapper}>
        <View style={styles.intro}>
          <Text style={styles.welcome}>Daftar Bisnis</Text>
          <Text style={styles.sub}>Lengkapi data bisnis untuk bergabung dengan pasar sirkular</Text>
        </View>
        <FormInput label="Nama Bisnis" placeholder="PT. Santoso Karya" icon="business" />
        <FormInput label="Nama Pemilik" placeholder="Budi Santoso" icon="person" />
        <FormInput label="Kategori Bisnis" placeholder="Manufaktur" icon="layers" trailing={<Ionicons name="chevron-down" size={18} color={colors.textMuted} />} />
        <View style={styles.pair}>
          <View style={{ flex: 1 }}>
            <FormInput label="No. Telepon" placeholder="+62 812 3456 7890" icon="call" keyboardType="phone-pad" />
          </View>
          <View style={{ flex: 1 }}>
            <FormInput label="Email" placeholder="budi@sandika" icon="mail" keyboardType="email-address" />
          </View>
        </View>
        <FormInput label="Kata Sandi" placeholder="••••••••" icon="lock-closed" secureTextEntry={!showPass}
          trailing={<Ionicons name={showPass ? "eye-off" : "eye"} size={18} color={colors.textMuted} onPress={() => setShowPass((v) => !v)} />} />
        <FormInput label="Alamat Bisnis" placeholder="Jl. Raya Semarang–Demak Km 12, Semarang" icon="location" multiline />
        <View style={styles.uploadBox}>
          <View style={styles.uploadIcon}>
            <Ionicons name="cloud-upload" size={22} color={colors.primary} />
          </View>
          <Text style={styles.uploadTitle}>Unggah Izin Usaha</Text>
          <Text style={styles.uploadSub}>NIB, SIUP, atau Surat-diri • PDF/PNG/JPG, maks 10 MB</Text>
          <View style={styles.uploadChip}>
            <Text style={styles.uploadChipText}>Pilih File</Text>
          </View>
        </View>
        <Button label="Daftar Sekarang" icon="arrow-forward" onPress={() => router.push("/login")} />
        <Text style={styles.note}>Dengan mendaftar, Anda menyetujui Ketentuan-Layanan & Kebijakan Privasi Symbio.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  hero: {
    height: 220,
    backgroundColor: colors.primary,
    justifyContent: "flex-end",
    paddingHorizontal: spacing.xl7,
    paddingBottom: spacing.xl7,
  },
  back: { position: "absolute", top: 16, left: spacing.xl5 },
  deco: { position: "absolute", top: 20, right: 60 },
  deco2: { position: "absolute", top: 40, left: 30, opacity: 0.5 },
  heroTitle: { fontFamily: fonts.bold, fontSize: fontSize.xl4, color: colors.white },
  heroTag: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.heroTag, marginTop: spacing.sm },
  wrapper: { paddingTop: spacing.md, paddingHorizontal: spacing.xl7, paddingBottom: spacing.xl7, gap: spacing.xl4 },
  intro: { gap: spacing.sm, paddingTop: spacing.xl5 },
  welcome: { fontFamily: fonts.bold, fontSize: fontSize.xl6, color: colors.textPrimary },
  sub: { fontFamily: fonts.regular, fontSize: fontSize.xl, color: colors.textSecondary },
  pair: { flexDirection: "row", gap: spacing.xl },
  uploadBox: {
    gap: spacing.lg,
    alignItems: "center",
    paddingVertical: spacing.xl7,
    paddingHorizontal: spacing.xl4,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  uploadIcon: { width: 44, height: 44, borderRadius: radii.pill, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center" },
  uploadTitle: { fontFamily: fonts.semibold, fontSize: fontSize.xl2, color: colors.textPrimary },
  uploadSub: { fontFamily: fonts.regular, fontSize: fontSize.md, color: colors.textMuted, textAlign: "center" },
  uploadChip: { backgroundColor: colors.white, borderRadius: radii.pill, paddingHorizontal: spacing.xl, paddingVertical: spacing.sm },
  uploadChipText: { fontFamily: fonts.semibold, fontSize: fontSize.md, color: colors.primary },
  note: { fontFamily: fonts.regular, fontSize: fontSize.sm, color: colors.textMuted, textAlign: "center" },
});