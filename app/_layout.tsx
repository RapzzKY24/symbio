import { Stack } from "expo-router";
import { View, ActivityIndicator } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useAppFonts } from "../src/hooks/useAppFonts";
import { colors } from "../src/theme";

export default function RootLayout() {
  const { fontsLoaded } = useAppFonts();

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding/index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="listing/[id]" />
        <Stack.Screen name="chat/[id]" />
        <Stack.Screen name="search" />
        <Stack.Screen name="publish" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="my-listings" />
        <Stack.Screen name="transaction-request" />
        <Stack.Screen name="request-detail" />
        <Stack.Screen name="ai-matching" />
        <Stack.Screen name="impact" />
        <Stack.Screen name="analytics" />
        <Stack.Screen name="map" />
      </Stack>
    </SafeAreaProvider>
  );
}