import { useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import StatusBar from "../../src/components/StatusBar";
import DotRow from "../../src/components/DotRow";
import Button from "../../src/components/Button";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../../src/theme";

const STEPS = [
  {
    title: "Transform Industrial\nWaste",
    desc: "Hubungkan produsen limbah dengan bisnis yang membutuhkan, secara langsung dan transparan.",
    illustration: "refresh-circle",
  },
  {
    title: "Temukan Material\nTerdekat",
    desc: "Jelajahi peta limbah & material daur ulang di sekitar kawasan industri Anda.",
    illustration: "map",
  },
  {
    title: "Ukur Dampak Anda",
    desc: "Pantau pengurangan karbon, pendapatan, dan analitik daur ulang dalam satu dasbor.",
    illustration: "analytics",
  },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const router = useRouter();
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <ScrollView style={styles.screen}>
      <StatusBar />
      <View style={styles.wrapper}>
        <View style={styles.illustration}>
          <View style={styles.ringOuter} />
          <View style={styles.ringInner} />
          <View style={styles.badge}>
            <Ionicons name={current.illustration as any} size={32} color={colors.white} />
          </View>
          <View style={[styles.chip, { top: 66, right: 24 }]}>
            <Ionicons name="leaf" size={15} color={colors.primary} />
            <Text style={styles.chipText}>Ekonomi Sirkular</Text>
          </View>
          <View style={[styles.chip, { bottom: 24, left: 20 }]}>
            <Ionicons name="business" size={18} color={colors.accent} />
            <Text style={styles.chipText}>Pabrik & Bisnis</Text>
          </View>
        </View>
        <Text style={styles.title}>{current.title}</Text>
        <Text style={styles.desc}>{current.desc}</Text>
        <View style={styles.footer}>
          <Pressable onPress={() => router.push("/login")}>
            <Text style={styles.skip}>Lewati</Text>
          </Pressable>
          <DotRow active={step} />
          <Button
            label={isLast ? "Mulai Sekarang" : "Lanjut"}
            icon="arrow-forward"
            onPress={() => (isLast ? router.push("/login") : setStep(step + 1))}
          />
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
  wrapper: {
    paddingTop: spacing.xl8,
    paddingHorizontal: spacing.xl7,
    paddingBottom: spacing.xl5,
    gap: spacing.xl8,
    alignItems: "center",
  },
  illustration: {
    width: "100%",
    height: 320,
    borderRadius: radii.xl4,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  ringOuter: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.33)",
  },
  ringInner: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 999,
    backgroundColor: colors.white,
  },
  badge: {
    width: 64,
    height: 64,
    borderRadius: radii.xl5,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  chip: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: radii.pill,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    ...shadow.card,
  },
  chipText: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.md,
    color: colors.primaryDark,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fontSize.xl7,
    letterSpacing: -0.5,
    lineHeight: 32,
    color: colors.textPrimary,
    textAlign: "center",
  },
  desc: {
    fontFamily: fonts.regular,
    fontSize: fontSize.xl2,
    lineHeight: 22,
    color: colors.textSecondary,
    textAlign: "center",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingTop: spacing.lg,
  },
  skip: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.xl,
    color: colors.textMuted,
  },
});