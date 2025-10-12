import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Magic Wand",
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="auto-fix-high" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="spellbook"
        options={{
          title: "Spellbook",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="book" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
