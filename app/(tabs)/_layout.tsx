import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,

        // 🌙 DARK EMERALD THEME
        tabBarStyle: {
          backgroundColor: "#0a0f0d",
          borderTopWidth: 1,
          borderTopColor: "#1f2923",
          height: 70,
          paddingBottom: 10,
          paddingTop: 8,
        },

        tabBarActiveTintColor: "#10b981",
        tabBarInactiveTintColor: "#6b7280",

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol
              size={focused ? 28 : 26}
              name="house.fill"
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol
              size={focused ? 28 : 26}
              name="paperplane.fill"
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
