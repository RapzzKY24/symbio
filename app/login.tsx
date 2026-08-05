import { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../src/components/StatusBar";
import Logo from "../src/components/Logo";
import Button from "../src/components/Button";
import FormInput from "../src/components/FormInput";
import { colors, fonts, fontSize, radii, spacing } from "../src/theme";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  return (
    <ScrollView style={styles.screen}>
      <StatusBar />
      <View style={styles.hero}>
        <View style={[styles.deco, { width: 130, height: 130, right: -40, top: -40 }]} />
        <View style={[styles.deco, { width: 80, height: 80, left: -20, bottom: -30 }]} />
        <Ionicons name="leaf" size={30} color="rgba(255,255,255,0.7)" style={{ position: "absolute", left: 47, top: 51 }} />
        <Ionicons name="refresh-circle" size={60} color="rgba(255,255,255,0.13)" style={{ position: "absolute", right: 40, top: 110 }} />
        <View style={styles.tag}>
          <Text style={styles.tagText}>Pasar limbah industri Indonesia 🌱</Text>
        </View>
      </View>
      <View style={styles.form}>
        <View style={styles.logoRow}>
          <Logo />
        </View>
        <Text style={styles.welcome}>Selamat Datang</Text>
        <Text style={styles.subWelcome}>Masuk untuk terhubung dengan pasar sirkular</Text>
        <FormInput
          label="Email"
          placeholder="nama@perusahaan.com"
          icon="mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <FormInput
          label="Kata Sandi"
          placeholder="••••••••"
          icon="lock-closed"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPass}
          trailing={
            <Ionicons
              name={showPass ? "eye-off" : "eye"}
              size={18}
              color={colors.textMuted}
              onPress={() => setShowPass((v) => !v)}
            />
          }
        />
        <View style={styles.forgotRow}>
          <Text style={styles.forgot}>Lupa kata sandi?</Text>
        </View>
        <Button label="Masuk" icon="arrow-forward" onPress={() => router.push("/(tabs)" as Parameters<typeof router.push>[0])} />
        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>atau lanjutkan dengan</Text>
          <View style={styles.line} />
        </View>
        <Button
          label="Lanjut dengan Google"
          variant="outline"
          icon="logo-google"
          onPress={() => router.push("/(tabs)" as Parameters<typeof router.push>[0])}
        />
        <View style={styles.registerRow}>
          <Text style={styles.regQ}>Belum punya akun?</Text>
          <Text style={styles.regLink} onPress={() => router.push("/register" as Parameters<typeof router.push>[0])}>Daftar</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  hero: {
    height: 200,
    backgroundColor: colors.primary,
    overflow: "hidden",
    justifyContent: "flex-end",
    paddingBottom: spacing.xl7,
  },
  deco: {
    position: "absolute",
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  tag: {
    paddingHorizontal: spacing.xl7,
  },
  tagText: {
    fontFamily: fonts.semibold,
    fontSize: spacing.xl,
    color: colors.heroTag,
  },
  form: {
    paddingHorizontal: spacing.xl7,
    paddingBottom: spacing.xl7,
    gap: spacing.xl5,
  },
  logoRow: {
    alignItems: "center",
    paddingTop: spacing.xl8,
  },
  welcome: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl6,
    letterSpacing: -0.4,
    color: colors.textPrimary,
    textAlign: "center",
  },
  subWelcome: {
    fontFamily: fonts.regular,
    fontSize: fontSize.xl,
    color: colors.textSecondary,
    textAlign: "center",
  },
  forgotRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  forgot: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.lg,
    color: colors.primary,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xl,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontFamily: fonts.regular,
    fontSize: spacing.xl,
    color: colors.textMuted,
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: spacing.sm,
    paddingTop: spacing.sm,
  },
  regQ: {
    fontFamily: fonts.regular,
    fontSize: fontSize.xl,
    color: colors.textSecondary,
  },
  regLink: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl,
    color: colors.primary,
  },
});
