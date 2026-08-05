import { Tabs, useRouter } from "expo-router";
import TabBar, { TabKey } from "../../src/components/TabBar";

export default function TabsLayout() {
  const router = useRouter();
  const map: Record<string, TabKey> = {
    index: "home",
    discover: "discover",
    publish: "publish",
    inbox: "inbox",
    profile: "profile",
  };

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => {
        const key = map[props.state.routes[props.state.index].name] ?? "home";
        const onPress = (k: TabKey) => {
          if (k === "publish") {
            router.push("/publish" as Parameters<typeof router.push>[0]);
            return;
          }
          const name = Object.keys(map).find((n) => map[n] === k);
          if (name) router.push(`/(tabs)/${name === "index" ? "" : name}` as Parameters<typeof router.push>[0]);
        };
        return <TabBar active={key} onPress={onPress} />;
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="discover" />
      <Tabs.Screen name="publish" />
      <Tabs.Screen name="inbox" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
