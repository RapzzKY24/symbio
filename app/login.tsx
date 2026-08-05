import { View, StyleSheet } from "react-native";
import StatusBar from "../src/components/StatusBar";
import { colors } from "../src/theme";

export default function Login() {
  return (
    <View style={styles.screen}>
      <StatusBar />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});