import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, fonts, fontSize, radii, spacing, shadow } from "../theme";

interface Props {
  label: string;
  onPress: () => void;
  variant?: "primary" | "outline" | "ghost";
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export default function Button({ label, onPress, variant = "primary", icon, style, textStyle }: Props) {
  const isPrimary = variant === "primary";
  const isOutline = variant === "outline";
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.base,
        isPrimary && { backgroundColor: colors.primary, ...shadow.button },
        isOutline && { borderWidth: 1.5, borderColor: colors.primary },
        variant === "ghost" && { backgroundColor: colors.surface },
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          isPrimary && { color: colors.white },
          isOutline && { color: colors.primary },
          variant === "ghost" && { color: colors.textSecondary },
          textStyle,
        ]}
      >
        {label}
      </Text>
      {icon ? (
        <Ionicons
          name={icon}
          size={18}
          color={isPrimary ? colors.white : isOutline ? colors.primary : colors.textSecondary}
        />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    paddingVertical: spacing.xl3,
    paddingHorizontal: spacing.xl5,
    borderRadius: radii.lg,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: fontSize.xl3,
  },
});